import { randomUUID } from 'node:crypto';
import { mkdir, unlink, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { CMS_URL } from '@/lib/cms-proxy';
import { BASE_PATH } from '@/lib/assets';
import {
  INQUIRY_MAX_FILE_BYTES,
  INQUIRY_MAX_FILES,
  INQUIRY_MAX_TOTAL_BYTES,
  INQUIRY_SUBJECT_CODES,
} from '@/lib/inquiry';
import { sendInquiryNotification, type InquiryMailAttachment } from '@/lib/inquiry-mail';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const normalizeDigits = (value: string) =>
  value
    .replace(/[۰-۹]/g, (digit) => String(digit.charCodeAt(0) - 0x06f0))
    .replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 0x0660));

const text = (value: unknown, max = 5000) => String(value ?? '').trim().slice(0, max);
const FILE_TYPES: Record<string, string> = {
  'application/pdf': 'pdf',
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/avif': 'avif',
};

function validFile(type: string, bytes: Buffer) {
  if (type === 'application/pdf') return bytes.length > 5 && bytes.subarray(0, 5).toString('ascii') === '%PDF-';
  if (type === 'image/jpeg') return bytes.length > 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  if (type === 'image/png') return bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
  if (type === 'image/webp') return bytes.length > 12 && bytes.toString('ascii', 0, 4) === 'RIFF' && bytes.toString('ascii', 8, 12) === 'WEBP';
  if (type === 'image/avif') return bytes.length > 12 && bytes.toString('ascii', 4, 12).includes('ftypavif');
  return false;
}

/** Bots tend to fill every field, including this one. */
const isLikelySpam = (body: Record<string, unknown>) => Boolean(text(body.website ?? body.honeypot, 200));

/**
 * Best-effort company-inbox notification for CMS-forwarded inquiries.
 * The CMS record is the receipt (its response is proxied untouched); this
 * only adds the email copy when INQUIRY_DESTINATION_EMAIL/SMTP_* are set.
 */
async function notifyForwardedInquiry(body: FormData | ArrayBuffer, trackingCode: string) {
  try {
    let payload: Record<string, unknown> = {};
    const attachments: InquiryMailAttachment[] = [];

    if (body instanceof FormData) {
      const raw = body.get('payload');
      if (typeof raw === 'string') payload = JSON.parse(raw) as Record<string, unknown>;
      for (const entry of body.getAll('attachments')) {
        if (entry instanceof File) {
          attachments.push({
            filename: entry.name.slice(0, 255),
            content: Buffer.from(await entry.arrayBuffer()),
            contentType: entry.type,
          });
        }
      }
    } else {
      payload = JSON.parse(new TextDecoder().decode(body)) as Record<string, unknown>;
    }

    const firstName = text(payload.firstName ?? payload.name, 80);
    const lastName = text(payload.lastName, 80);
    await sendInquiryNotification({
      trackingCode: trackingCode || '—',
      firstName,
      lastName,
      phone: normalizeDigits(text(payload.phone, 40)),
      email: text(payload.email, 160).toLowerCase(),
      subject: text(payload.subject, 120),
      product: text(payload.product ?? payload.serviceSlug, 240),
      message: text(payload.message, 5000),
      source: text(payload.source, 40) || 'CONTACT_PAGE',
      locale: payload.locale === 'en' ? 'en' : 'fa',
      attachments,
    });
  } catch (error) {
    console.warn('[public/inquiries] CMS-forwarded email notification skipped:', error instanceof Error ? error.message : error);
  }
}

export async function POST(request: NextRequest) {
  // Forward to the headless CMS when configured so the CMS panel owns intake,
  // attachment storage and validation. Network failures fall back locally.
  if (CMS_URL) {
    try {
      const contentType = request.headers.get('content-type') || '';
      const body = contentType.includes('multipart/form-data')
        ? await request.formData()
        : await request.arrayBuffer();
      const headers: Record<string, string> = {};
      if (!contentType.includes('multipart/form-data')) {
        headers['content-type'] = contentType || 'application/json';
      }
      const upstream = await fetch(`${CMS_URL}/api/public/v1/inquiries`, {
        method: 'POST',
        body: body as BodyInit,
        headers,
        cache: 'no-store',
      });
      if (upstream.ok) {
        let forwardedTrackingCode = '';
        try {
          const parsed = JSON.parse(await upstream.clone().text()) as Record<string, unknown>;
          if (typeof parsed.trackingCode === 'string') forwardedTrackingCode = parsed.trackingCode;
        } catch {
          // Non-JSON CMS response — notification still uses the form data.
        }
        await notifyForwardedInquiry(body, forwardedTrackingCode);
      }
      const responseHeaders = new Headers();
      const upstreamType = upstream.headers.get('content-type');
      if (upstreamType) responseHeaders.set('content-type', upstreamType);
      responseHeaders.set('cache-control', 'no-store, max-age=0');
      return new Response(upstream.body, { status: upstream.status, headers: responseHeaders });
    } catch {
      // CMS unreachable → continue with local handling below
    }
  }

  const writtenFiles: string[] = [];
  // Vercel serverless filesystem is read-only except /tmp. Store uploads there.
  const uploadDirectory = path.resolve(process.env.UPLOAD_DIR || '/tmp/uploads');

  try {
    let body: Record<string, unknown>;
    let files: File[] = [];
    const contentType = request.headers.get('content-type') || '';

    if (contentType.includes('multipart/form-data')) {
      let form: FormData;
      try {
        form = await request.formData();
      } catch (error) {
        console.error('[public/inquiries] multipart parsing failed:', error);
        return NextResponse.json({ error: 'دریافت فایل ناموفق بود. حجم فایل‌ها را بررسی کنید و دوباره تلاش کنید.' }, { status: 400 });
      }
      const payload = form.get('payload');
      if (typeof payload !== 'string') {
        return NextResponse.json({ error: 'اطلاعات درخواست نامعتبر است.' }, { status: 400 });
      }
      try {
        body = JSON.parse(payload) as Record<string, unknown>;
      } catch {
        return NextResponse.json({ error: 'اطلاعات فرم قابل خواندن نیست.' }, { status: 400 });
      }
      files = form.getAll('attachments').filter((entry): entry is File => entry instanceof File);
    } else {
      let parsed: unknown;
      try {
        parsed = await request.json();
      } catch {
        return NextResponse.json({ error: 'اطلاعات فرم قابل خواندن نیست.' }, { status: 400 });
      }
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        return NextResponse.json({ error: 'درخواست نامعتبر است.' }, { status: 400 });
      }
      body = parsed as Record<string, unknown>;
    }

    if (isLikelySpam(body)) {
      console.warn('[public/inquiries] rejected submission: honeypot field was populated');
      return NextResponse.json({ ok: false, error: 'ارسال درخواست تأیید نشد. صفحه را تازه‌سازی کنید و دوباره تلاش کنید.' }, { status: 400 });
    }

    if (files.length > INQUIRY_MAX_FILES) {
      return NextResponse.json({ error: 'حداکثر ۵ فایل می‌توانید ضمیمه کنید.' }, { status: 413 });
    }

    const totalBytes = files.reduce((sum, file) => sum + file.size, 0);
    if (totalBytes > INQUIRY_MAX_TOTAL_BYTES || files.some((file) => file.size <= 0 || file.size > INQUIRY_MAX_FILE_BYTES)) {
      return NextResponse.json({ error: 'حجم هر فایل حداکثر ۵ مگابایت و مجموع فایل‌ها حداکثر ۲۵ مگابایت است.' }, { status: 413 });
    }

    const firstName = text(body.firstName ?? body.name, 80);
    const lastName = text(body.lastName, 80);
    const fullName = text([firstName, lastName].filter(Boolean).join(' '), 160);
    const subject = text(body.subject, 120);
    const subjectCode = text(body.subjectCode, 24);
    const companyName = text(body.company, 160);
    const rawPhone = normalizeDigits(text(body.phone, 40));
    const email = text(body.email, 160).toLowerCase();
    const product = text(body.product ?? body.serviceSlug, 240);
    const quantity = text(body.quantity, 120);
    const message = text(body.message, 5000);
    const source = text(body.source, 40) || 'CONTACT_PAGE';
    const locale = body.locale === 'en' ? 'en' : 'fa';

    if (firstName.length < 2 || fullName.length < 2) {
      return NextResponse.json({ error: 'نام و نام خانوادگی را وارد کنید.' }, { status: 400 });
    }
    if (body.name === undefined && lastName.length < 2) {
      return NextResponse.json({ error: 'نام خانوادگی را وارد کنید.' }, { status: 400 });
    }
    const digits = (rawPhone.match(/\d/g) ?? []).length;
    // Same rule as the client form (ContactInquiryForm.validate).
    if (!/^[0-9+\-\s()]{7,20}$/.test(rawPhone) || digits < 7) {
      return NextResponse.json({ error: 'شماره تماس معتبر وارد کنید.' }, { status: 400 });
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'فرمت پست الکترونیک صحیح نیست.' }, { status: 400 });
    }
    if (!INQUIRY_SUBJECT_CODES.has(subjectCode)) {
      return NextResponse.json({ error: 'موضوع درخواست را انتخاب کنید.' }, { status: 400 });
    }
    if (!subject) {
      return NextResponse.json({ error: 'موضوع درخواست را انتخاب کنید.' }, { status: 400 });
    }



    // Validate every attachment before writing any file or creating database rows.
    const preparedFiles: Array<{ file: File; extension: string; bytes: Buffer; filename: string }> = [];
    for (const file of files) {
      const extension = FILE_TYPES[file.type];
      if (!extension) return NextResponse.json({ error: 'فرمت مجاز فایل‌ها PDF، JPG، PNG، WebP و AVIF است.' }, { status: 415 });
      const bytes = Buffer.from(await file.arrayBuffer());
      if (!validFile(file.type, bytes)) {
        return NextResponse.json({ error: 'محتوای یکی از فایل‌ها با فرمت اعلام‌شده مطابقت ندارد.' }, { status: 415 });
      }
      preparedFiles.push({ file, extension, bytes, filename: `${randomUUID()}.${extension}` });
    }

    await mkdir(uploadDirectory, { recursive: true });
    for (const entry of preparedFiles) {
      await writeFile(path.join(uploadDirectory, entry.filename), entry.bytes, { flag: 'wx' });
      writtenFiles.push(path.join(uploadDirectory, entry.filename));
    }

    const trackingCode = `AC-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
    const inquiry = await prisma.$transaction(async (tx) => {
      const mediaRecords: Array<{ id: string }> = [];
      for (const { file, filename } of preparedFiles) {
        const media = await tx.media.create({
          data: {
            type: file.type.startsWith('image/') ? 'IMAGE' : 'DOCUMENT',
            storageProvider: 'local',
            storageKey: filename,
            publicUrl: `${BASE_PATH}/api/media/${filename}`,
            originalName: file.name.slice(0, 255),
            mimeType: file.type,
            fileSize: BigInt(file.size),
          },
          select: { id: true },
        });
        mediaRecords.push(media);
      }

      return tx.contactInquiry.create({
        data: {
          trackingCode,
          status: 'NEW',
          source,
          fullName,
          lastName: lastName || null,
          subject: subject || null,
          companyName: companyName || null,
          phoneNumber: rawPhone,
          email: email || null,
          serviceSlug: product || null,
          requestedQuantity: quantity || null,
          message:
            message ||
            [subject ? `موضوع: ${subject}` : '', `درخواست استعلام${product ? ` برای ${product}` : ''}`]
              .filter(Boolean)
              .join(' — '),
          locale,
          attachments: { create: mediaRecords.map((media) => ({ mediaId: media.id })) },
        },
        select: { id: true, trackingCode: true },
      });
    });

    // The database record above is already the real receipt. Emailing the
    // company inbox is a notification step driven by environment config
    // (INQUIRY_DESTINATION_EMAIL + SMTP_*); when it is not configured no
    // email is claimed as sent — the status is only logged server-side.
    const mailAttachments: InquiryMailAttachment[] = preparedFiles.map(({ file, bytes }) => ({
      filename: file.name.slice(0, 255),
      content: bytes,
      contentType: file.type,
    }));
    const mailStatus = await sendInquiryNotification({
      trackingCode: inquiry.trackingCode,
      firstName,
      lastName,
      phone: rawPhone,
      email,
      subject,
      product,
      message,
      source,
      locale,
      attachments: mailAttachments,
    });

    console.info('[public/inquiries] saved', { id: inquiry.id, trackingCode: inquiry.trackingCode, source, mailStatus });
    return NextResponse.json({ ok: true, trackingCode: inquiry.trackingCode }, { status: 201 });
  } catch (error) {
    console.error('[public/inquiries] submission failed:', error);
    await Promise.all(writtenFiles.map((filePath) => unlink(filePath).catch(() => undefined)));

    const failure = error as NodeJS.ErrnoException & { code?: string };
    let message = 'خطای غیرمنتظره هنگام ثبت درخواست رخ داد. چند دقیقه بعد دوباره تلاش کنید.';
    if (failure.code === 'ENOSPC' || failure.code === 'EACCES' || failure.code === 'EROFS') {
      message = 'فضای ذخیره‌سازی فایل‌ها در دسترس نیست. بدون فایل تلاش کنید یا با پشتیبانی تماس بگیرید.';
    } else if (failure.code?.startsWith('P')) {
      message = `پایگاه داده نتوانست درخواست را ذخیره کند (کد ${failure.code}). اطلاعات فرم ثبت نشده است.`;
    } else if (error instanceof Error && /formdata|multipart|body/i.test(error.message)) {
      message = 'دریافت فایل‌ها ناموفق بود؛ احتمالاً حجم مجموع فایل‌ها از محدودیت سرور بیشتر است.';
    }

    return NextResponse.json({ error: message }, { status: 500 });
  }
}
