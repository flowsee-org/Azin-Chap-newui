import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export const runtime = 'nodejs';

const allowed = new Set(['application/pdf', 'image/jpeg', 'image/png', 'image/webp', 'image/avif', 'video/mp4', 'video/webm']);

export async function GET(_request: NextRequest, context: { params: Promise<{ filename: string }> }) {
  const { filename } = await context.params;
  if (!/^[0-9a-f-]{36}\.(pdf|jpg|png|webp|avif|mp4|webm)$/.test(filename)) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }

  const media = await prisma.media.findUnique({
    where: { storageProvider_storageKey: { storageProvider: 'local', storageKey: filename } },
    select: { mimeType: true },
  });
  if (!media?.mimeType || !allowed.has(media.mimeType)) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }

  try {
    const directory = path.resolve(/*turbopackIgnore: true*/ process.env.UPLOAD_DIR || path.join(process.cwd(), 'public', 'uploads'));
    const bytes = await readFile(path.join(/*turbopackIgnore: true*/ directory, filename));
    return new NextResponse(new Uint8Array(bytes), {
      headers: {
        'Content-Type': media.mimeType,
        'Content-Length': String(bytes.byteLength),
        'Cache-Control': 'public, max-age=31536000, immutable',
        'X-Content-Type-Options': 'nosniff',
      },
    });
  } catch {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }
}
