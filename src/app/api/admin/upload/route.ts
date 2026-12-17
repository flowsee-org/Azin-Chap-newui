import { randomUUID } from 'node:crypto';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { NextRequest, NextResponse } from 'next/server';
import { isSameOrigin, requireAdmin } from '@/lib/admin-auth';
import { prisma } from '@/lib/prisma';
import { BASE_PATH } from '@/lib/assets';

export const runtime = 'nodejs';

const MAX_BYTES = 100 * 1024 * 1024;
const MIME_EXTENSIONS: Record<string, string> = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/avif': 'avif',
  'video/mp4': 'mp4',
  'video/webm': 'webm',
};

function hasValidSignature(type: string, bytes: Buffer) {
  if (type === 'image/jpeg') return bytes.length > 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  if (type === 'image/png') return bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
  if (type === 'image/webp') return bytes.length > 12 && bytes.toString('ascii', 0, 4) === 'RIFF' && bytes.toString('ascii', 8, 12) === 'WEBP';
  if (type === 'image/avif') return bytes.length > 12 && bytes.toString('ascii', 4, 12).includes('ftypavif');
  if (type === 'video/mp4') return bytes.length > 12 && bytes.toString('ascii', 4, 8) === 'ftyp';
  if (type === 'video/webm') return bytes.length > 4 && bytes.subarray(0, 4).equals(Buffer.from([0x1a, 0x45, 0xdf, 0xa3]));
  return false;
}

export async function POST(request: NextRequest) {
  try {
    const admin = await requireAdmin();
    if (!isSameOrigin(request)) {
      return NextResponse.json({ error: 'درخواست نامعتبر است.' }, { status: 403 });
    }

    const form = await request.formData();
    const file = form.get('file');
    if (!(file instanceof File)) return NextResponse.json({ error: 'فایلی انتخاب نشده است.' }, { status: 400 });
    if (file.size <= 0 || file.size > MAX_BYTES) return NextResponse.json({ error: 'حداکثر حجم فایل ۱۰۰ مگابایت است.' }, { status: 413 });

    const extension = MIME_EXTENSIONS[file.type];
    if (!extension) return NextResponse.json({ error: 'فرمت مجاز: JPG، PNG، WebP، AVIF، MP4 یا WebM.' }, { status: 415 });

    const bytes = Buffer.from(await file.arrayBuffer());
    if (!hasValidSignature(file.type, bytes)) return NextResponse.json({ error: 'محتوای فایل با فرمت اعلام‌شده مطابقت ندارد.' }, { status: 415 });

    const filename = `${randomUUID()}.${extension}`;
    const uploadDirectory = path.resolve(/*turbopackIgnore: true*/ process.env.UPLOAD_DIR || path.join(process.cwd(), 'public', 'uploads'));
    await mkdir(uploadDirectory, { recursive: true });
    await writeFile(path.join(/*turbopackIgnore: true*/ uploadDirectory, filename), bytes, { flag: 'wx' });

    const media = await prisma.media.create({
      data: {
        type: file.type.startsWith('video/') ? 'VIDEO' : 'IMAGE',
        storageProvider: 'local',
        storageKey: filename,
        publicUrl: `${BASE_PATH}/api/media/${filename}`,
        originalName: file.name.slice(0, 255),
        mimeType: file.type,
        fileSize: BigInt(file.size),
        uploadedById: admin.id,
      },
      select: { id: true, publicUrl: true, originalName: true, mimeType: true, fileSize: true },
    });

    return NextResponse.json({ media: { ...media, fileSize: String(media.fileSize ?? file.size) } }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : '';
    if (message === 'UNAUTHORIZED') return NextResponse.json({ error: 'برای ادامه وارد شوید.' }, { status: 401 });
    return NextResponse.json({ error: 'بارگذاری تصویر انجام نشد.' }, { status: 500 });
  }
}
