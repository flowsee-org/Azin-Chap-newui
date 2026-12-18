import { NextRequest, NextResponse } from 'next/server';
import { isSameOrigin, requireAdmin } from '@/lib/admin-auth';
import { prisma } from '@/lib/prisma';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const SITE_CONTENT_KEY = 'site-overrides';

function normalizePhoneNumbers(value: unknown): unknown {
  if (typeof value === 'string') {
    return value
      .replace(/۰۲۱[-–\s]?۶۶۰۱۶۹۴۴/g, '۰۲۱۶۶۰۱۶۹۴۴')
      .replace(/021[-–\s]?66016944/g, '02166016944');
  }
  if (Array.isArray(value)) return value.map(normalizePhoneNumbers);
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value as Record<string, unknown>).map(([key, child]) => [key, normalizePhoneNumbers(child)]));
  }
  return value;
}

export async function GET() {
  try {
    await requireAdmin();
    const row = await prisma.siteContent.findUnique({ where: { key: SITE_CONTENT_KEY } });
    const content = normalizePhoneNumbers(row?.data ?? {}) as any;
    const normalizedRow = row && JSON.stringify(content) !== JSON.stringify(row.data)
      ? await prisma.siteContent.update({ where: { key: SITE_CONTENT_KEY }, data: { data: content } })
      : row;
    return NextResponse.json({ content, updatedAt: normalizedRow?.updatedAt ?? null });
  } catch (error) {
    if (error instanceof Error && error.message === 'UNAUTHORIZED') {
      return NextResponse.json({ error: 'برای ادامه وارد شوید.' }, { status: 401 });
    }
    return NextResponse.json({ error: 'دریافت محتوای سایت انجام نشد.' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const admin = await requireAdmin();
    if (!isSameOrigin(request)) {
      return NextResponse.json({ error: 'درخواست نامعتبر است.' }, { status: 403 });
    }

    const body = await request.json();
    const content = normalizePhoneNumbers(body?.content) as any;
    if (!content || typeof content !== 'object' || Array.isArray(content)) {
      return NextResponse.json({ error: 'ساختار محتوا نامعتبر است.' }, { status: 400 });
    }

    const row = await prisma.siteContent.upsert({
      where: { key: SITE_CONTENT_KEY },
      create: { key: SITE_CONTENT_KEY, data: content },
      update: { data: content },
    });

    await prisma.auditLog.create({
      data: {
        userId: admin.id,
        action: 'UPDATE',
        entityType: 'SiteContent',
        entityId: row.id,
        summary: 'Updated site-wide editable content',
      },
    });

    return NextResponse.json({ ok: true, content: row.data, updatedAt: row.updatedAt });
  } catch (error) {
    if (error instanceof Error && error.message === 'UNAUTHORIZED') {
      return NextResponse.json({ error: 'برای ادامه وارد شوید.' }, { status: 401 });
    }
    return NextResponse.json({ error: 'ذخیره محتوای سایت انجام نشد.' }, { status: 500 });
  }
}
