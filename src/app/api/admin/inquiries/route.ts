import { NextRequest, NextResponse } from 'next/server';
import { isSameOrigin, requireAdmin } from '@/lib/admin-auth';
import { prisma } from '@/lib/prisma';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const STATUSES = ['NEW', 'REVIEWED', 'CONTACTED', 'CLOSED', 'SPAM'] as const;
type InquiryStatusValue = (typeof STATUSES)[number];

const text = (value: unknown, max = 5000) => String(value ?? '').trim().slice(0, max);

export async function GET(request: NextRequest) {
  try {
    await requireAdmin();
    const status = request.nextUrl.searchParams.get('status');
    const where = status && STATUSES.includes(status as InquiryStatusValue)
      ? { status: status as InquiryStatusValue }
      : {};

    const [items, counts, totalCount] = await Promise.all([
      prisma.contactInquiry.findMany({
        where,
        orderBy: { submittedAt: 'desc' },
        take: 500,
        include: {
          assignedTo: { select: { id: true, name: true, email: true } },
          attachments: { include: { media: true } },
        },
      }),
      prisma.contactInquiry.groupBy({ by: ['status'], _count: { _all: true } }),
      prisma.contactInquiry.count(),
    ]);

    // Prisma BigInt fields (e.g. attachment file sizes) must be converted before JSON serialization.
    const serializedItems = JSON.parse(JSON.stringify(items, (_key, value) =>
      typeof value === 'bigint' ? value.toString() : value,
    ));

    return NextResponse.json({
      items: serializedItems,
      totalCount,
      counts: counts.reduce<Record<string, number>>((acc, row) => {
        acc[row.status] = row._count._all;
        return acc;
      }, {}),
    });
  } catch (error) {
    console.error('[admin/inquiries] list failed:', error);
    if (error instanceof Error && error.message === 'UNAUTHORIZED') {
      return NextResponse.json({ error: 'برای ادامه وارد شوید.' }, { status: 401 });
    }
    return NextResponse.json({ error: 'دریافت درخواست‌ها انجام نشد.' }, { status: 500 });
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const admin = await requireAdmin();
    if (!isSameOrigin(request)) {
      return NextResponse.json({ error: 'درخواست نامعتبر است.' }, { status: 403 });
    }
    const body = await request.json();
    const id = text(body.id, 100);
    if (!id) return NextResponse.json({ error: 'شناسه درخواست الزامی است.' }, { status: 400 });

    const data: Record<string, unknown> = {};
    if (typeof body.status === 'string' && STATUSES.includes(body.status as InquiryStatusValue)) {
      data.status = body.status as InquiryStatusValue;
    }
    if (typeof body.internalNotes === 'string') {
      data.internalNotes = text(body.internalNotes, 5000) || null;
    }
    if (body.assignedToId !== undefined) {
      data.assignedToId = text(body.assignedToId, 100) || null;
    }

    const previous = await prisma.contactInquiry.findUnique({ where: { id }, select: { status: true } });
    const item = await prisma.contactInquiry.update({
      where: { id },
      data,
      include: {
        assignedTo: { select: { id: true, name: true, email: true } },
        attachments: { include: { media: true } },
      },
    });

    // Logging is secondary to saving the inquiry. A logging failure must not
    // return a false 500 after the status has already been updated.
    const loggingTasks: Promise<unknown>[] = [];
    if (data.status && previous && previous.status !== data.status) {
      loggingTasks.push(prisma.inquiryStatusHistory.create({
        data: {
          inquiryId: id,
          fromStatus: previous.status,
          toStatus: data.status as InquiryStatusValue,
          changedById: admin.id,
          note: 'به‌روزرسانی از پنل مدیریت',
        },
      }));
    }
    loggingTasks.push(prisma.auditLog.create({
      data: { userId: admin.id, action: 'UPDATE', entityType: 'ContactInquiry', entityId: id, summary: `Updated inquiry ${item.trackingCode}` },
    }));
    const logResults = await Promise.allSettled(loggingTasks);
    for (const result of logResults) {
      if (result.status === 'rejected') console.error('[admin/inquiries] update logging failed:', result.reason);
    }

    // Attachment metadata may contain BigInt file sizes. Serialize before JSON.
    const serializedItem = JSON.parse(JSON.stringify(item, (_key, value) =>
      typeof value === 'bigint' ? value.toString() : value,
    ));
    return NextResponse.json({ item: serializedItem });
  } catch (error) {
    if (error instanceof Error && error.message === 'UNAUTHORIZED') {
      return NextResponse.json({ error: 'برای ادامه وارد شوید.' }, { status: 401 });
    }
    return NextResponse.json({ error: 'به‌روزرسانی درخواست انجام نشد.' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const admin = await requireAdmin();
    if (!isSameOrigin(request)) {
      return NextResponse.json({ error: 'درخواست نامعتبر است.' }, { status: 403 });
    }
    const { id } = await request.json();
    const inquiryId = text(id, 100);
    if (!inquiryId) return NextResponse.json({ error: 'شناسه نامعتبر است.' }, { status: 400 });

    // Inquiries are business records: never physically delete them from the admin inbox.
    const previous = await prisma.contactInquiry.findUnique({
      where: { id: inquiryId },
      select: { status: true, trackingCode: true },
    });
    if (!previous) return NextResponse.json({ error: 'درخواست موردنظر پیدا نشد.' }, { status: 404 });

    const item = await prisma.contactInquiry.update({
      where: { id: inquiryId },
      data: { status: 'CLOSED' },
    });

    if (previous.status !== 'CLOSED') {
      await prisma.inquiryStatusHistory.create({
        data: {
          inquiryId,
          fromStatus: previous.status,
          toStatus: 'CLOSED',
          changedById: admin.id,
          note: 'بایگانی از پنل مدیریت؛ رکورد حذف نشده است.',
        },
      });
    }

    await prisma.auditLog.create({
      data: {
        userId: admin.id,
        action: 'ARCHIVE',
        entityType: 'ContactInquiry',
        entityId: inquiryId,
        summary: `Archived inquiry ${previous.trackingCode}; record retained`,
      },
    });
    return NextResponse.json({ ok: true, item });
  } catch (error) {
    if (error instanceof Error && error.message === 'UNAUTHORIZED') {
      return NextResponse.json({ error: 'برای ادامه وارد شوید.' }, { status: 401 });
    }
    console.error('[admin/inquiries] archive failed:', error);
    return NextResponse.json({ error: 'بایگانی درخواست انجام نشد.' }, { status: 500 });
  }
}
