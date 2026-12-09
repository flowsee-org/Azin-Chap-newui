import { randomUUID } from 'node:crypto';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const normalizeDigits = (value: string) =>
  value
    .replace(/[۰-۹]/g, (digit) => String(digit.charCodeAt(0) - 0x06f0))
    .replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 0x0660));

const text = (value: unknown, max = 5000) => String(value ?? '').trim().slice(0, max);
const MAX_FILE_BYTES = 20 * 1024 * 1024;
const MAX_TOTAL_BYTES = 50 * 1024 * 1024;
const MAX_FILES = 5;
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

export async function POST(request: NextRequest) {
  try {
    let body: Record<string, unknown>;
    let files: File[] = [];
    const contentType = request.headers.get('content-type') || '';

    if (contentType.includes('multipart/form-data')) {
      const form = await request.formData();
      const payload = form.get('payload');
      if (typeof payload !== 'string') {
        return NextResponse.json({ error: 'اطلاعات درخواست نامعتبر است.' }, { status: 400 });
      }
      body = JSON.parse(payload) as Record<string, unknown>;
      files = form.getAll('attachments').filter((entry): entry is File => entry instanceof File);
    } else {
      const parsed = await request.json();
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        return NextResponse.json({ error: 'درخواست نامعتبر است.' }, { status: 400 });
      }
      body = parsed as Record<string, unknown>;
    }

    if (isLikelySpam(body)) {
      return NextResponse.json({ ok: true, trackingCode: null });
    }

    if (files.length > MAX_FILES) {
      return NextResponse.json({ error: 'حداکثر ۵ فایل می‌توانید ضمیمه کنید.' }, { status: 413 });
    }

    const totalBytes = files.reduce((sum, file) => sum + file.size, 0);
    if (totalBytes > MAX_TOTAL_BYTES || files.some((file) => file.size <= 0 || file.size > MAX_FILE_BYTES)) {
      return NextResponse.json({ error: 'حجم هر فایل حداکثر ۲۰ مگابایت و مجموع فایل‌ها حداکثر ۵۰ مگابایت است.' }, { status: 413 });
    }

    const fullName = text(body.name, 160);
    const companyName = text(body.company, 160);
    const rawPhone = normalizeDigits(text(body.phone, 40));
    const email = text(body.email, 160).toLowerCase();
    const product = text(body.product ?? body.serviceSlug, 240);
    const quantity = text(body.quantity, 120);
    const message = text(body.message, 5000);
    const source = text(body.source, 40) || 'CONTACT_PAGE';
    const locale = body.locale === 'en' ? 'en' : 'fa';

    if (fullName.length < 2) {
      return NextResponse.json({ error: 'نام و نام خانوادگی را وارد کنید.' }, { status: 400 });
    }
    const digits = (rawPhone.match(/\\d/g) ?? []).length;
    if (digits < 7) {
      return NextResponse.json({ error: 'شماره تماس معتبر وارد کنید.' }, { status: 400 });
    }
    if (email && !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'فرمت پست الکترونیک صحیح نیست.' }, { status: 400 });
    }

    const uploadDirectory = path.resolve(process.env.UPLOAD_DIR || path.join(process.cwd(), 'public', 'uploads'));
    await mkdir(uploadDirectory, { recursive: true });
    const mediaRecords = [];
    for (const file of files) {
      const extension = FILE_TYPES[file.type];
      if (!extension) {
        return NextResponse.json({ error: 'فرمت مجاز فایل‌ها PDF، JPG، PNG، WebP و AVIF است.' }, { status: 415 });
      }
      const bytes = Buffer.from(await file.arrayBuffer());
      if (!validFile(file.type, bytes)) {
        return NextResponse.json({ error: 'محتوای یکی از فایل‌ها با فرمت اعلام‌شده مطابقت ندارد.' }, { status: 415 });
      }
      const filename = `${randomUUID()}.${extension}`;
      await writeFile(path.join(uploadDirectory, filename), bytes, { flag: 'wx' });
      const media = await prisma.media.create({
        data: {
          type: file.type.startsWith('image/') ? 'IMAGE' : 'DOCUMENT',
          storageProvider: 'local',
          storageKey: filename,
          publicUrl: `/azinchapui/api/media/${filename}`,
          originalName: file.name.slice(0, 255),
          mimeType: file.type,
          fileSize: BigInt(file.size),
        },
        select: { id: true },
      });
      mediaRecords.push(media);
    }

    const trackingCode = `AC-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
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
        attachments: {
          create: mediaRecords.map((media) => ({ mediaId: media.id })),
        },
      },
      select: { trackingCode: true },
    });

    return NextResponse.json({ ok: true, trackingCode: inquiry.trackingCode }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'ثبت درخواست انجام نشد. لطفاً دوباره تلاش کنید.' }, { status: 500 });
  }
}
