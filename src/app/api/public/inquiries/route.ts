import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const normalizeDigits = (value: string) =>
  value
    .replace(/[۰-۹]/g, (digit) => String(digit.charCodeAt(0) - 0x06f0))
    .replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 0x0660));

const text = (value: unknown, max = 5000) => String(value ?? '').trim().slice(0, max);

/** Bots tend to fill every field, including this one. */
const isLikelySpam = (body: Record<string, unknown>) => Boolean(text(body.website ?? body.honeypot, 200));

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    if (!body || typeof body !== 'object') {
      return NextResponse.json({ error: 'درخواست نامعتبر است.' }, { status: 400 });
    }
    if (isLikelySpam(body as Record<string, unknown>)) {
      return NextResponse.json({ ok: true, trackingCode: null });
    }

    const fullName = text((body as Record<string, unknown>).name, 160);
    const companyName = text((body as Record<string, unknown>).company, 160);
    const rawPhone = normalizeDigits(text((body as Record<string, unknown>).phone, 40));
    const email = text((body as Record<string, unknown>).email, 160).toLowerCase();
    const product = text((body as Record<string, unknown>).product ?? (body as Record<string, unknown>).serviceSlug, 240);
    const quantity = text((body as Record<string, unknown>).quantity, 120);
    const message = text((body as Record<string, unknown>).message, 5000);
    const source = text((body as Record<string, unknown>).source, 40) || 'CONTACT_PAGE';
    const locale = (body as Record<string, unknown>).locale === 'en' ? 'en' : 'fa';

    if (fullName.length < 2) {
      return NextResponse.json({ error: 'نام و نام خانوادگی را وارد کنید.' }, { status: 400 });
    }
    const digits = (rawPhone.match(/\d/g) ?? []).length;
    if (digits < 7) {
      return NextResponse.json({ error: 'شماره تماس معتبر وارد کنید.' }, { status: 400 });
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'فرمت پست الکترونیک صحیح نیست.' }, { status: 400 });
    }

    const trackingCode = `AC-${Date.now().toString(36).toUpperCase()}-${Math.random()
      .toString(36)
      .slice(2, 6)
      .toUpperCase()}`;

    const inquiry = await prisma.contactInquiry.create({
      data: {
        trackingCode,
        status: 'NEW',
        source,
        fullName,
        companyName: companyName || null,
        phoneNumber: rawPhone,
        email: email || null,
        serviceSlug: product || null,
        requestedQuantity: quantity || null,
        message: message || `درخواست استعلام${product ? ` برای ${product}` : ''}`,
        locale,
      },
      select: { trackingCode: true },
    });

    return NextResponse.json({ ok: true, trackingCode: inquiry.trackingCode }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'ثبت درخواست انجام نشد. لطفاً دوباره تلاش کنید.' }, { status: 500 });
  }
}
