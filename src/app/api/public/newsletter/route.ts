import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const text = (value: unknown, max = 160) => String(value ?? '').trim().slice(0, max);

/** Single-field footer newsletter signup; stored as a NEWSLETTER inquiry. */
export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { error: 'اطلاعات ارسال‌شده خوانا نیست. دوباره تلاش کنید.' },
      { status: 400 },
    );
  }

  // Bots tend to fill every field, including this honeypot.
  if (text(body.website, 200)) {
    return NextResponse.json(
      { error: 'ثبت عضویت تأیید نشد. صفحه را تازه‌سازی کنید و دوباره تلاش کنید.' },
      { status: 400 },
    );
  }

  const email = text(body.email).toLowerCase();
  if (!email) {
    return NextResponse.json({ error: 'پست الکترونیک خود را وارد کنید.' }, { status: 400 });
  }
  if (!EMAIL_PATTERN.test(email)) {
    return NextResponse.json(
      { error: 'پست الکترونیک باید به‌صورت name@company.com باشد.' },
      { status: 400 },
    );
  }

  const locale = body.locale === 'en' ? 'en' : 'fa';

  try {
    const existing = await prisma.contactInquiry.findFirst({
      where: { source: 'NEWSLETTER', email },
      select: { id: true },
    });
    if (!existing) {
      const trackingCode = `NL-${Date.now().toString(36).toUpperCase()}-${Math.random()
        .toString(36)
        .slice(2, 6)
        .toUpperCase()}`;
      await prisma.contactInquiry.create({
        data: {
          trackingCode,
          status: 'NEW',
          source: 'NEWSLETTER',
          fullName: locale === 'en' ? 'Newsletter signup' : 'عضویت در خبرنامه',
          phoneNumber: '',
          email,
          message:
            locale === 'en'
              ? 'Newsletter subscription request from the site footer.'
              : 'درخواست عضویت در خبرنامه از فوتر سایت.',
          locale,
        },
        select: { id: true },
      });
    }
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (error) {
    console.error('[public/newsletter] failed:', error instanceof Error ? error.message : error);
    return NextResponse.json(
      { error: 'ثبت عضویت انجام نشد. چند دقیقه بعد دوباره تلاش کنید.' },
      { status: 500 },
    );
  }
}
