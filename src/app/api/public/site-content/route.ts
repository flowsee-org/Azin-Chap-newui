import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const revalidate = 0;

const SITE_CONTENT_KEY = 'site-overrides';

export async function GET() {
  try {
    const row = await prisma.siteContent.findUnique({ where: { key: SITE_CONTENT_KEY } });
    return NextResponse.json(
      {
        content: row?.data ?? {},
        updatedAt: row?.updatedAt ?? null,
      },
      { headers: { 'Cache-Control': 'no-store, max-age=0' } },
    );
  } catch {
    // If the table has not been provisioned yet, fall back to static defaults.
    return NextResponse.json(
      { content: {}, updatedAt: null },
      { headers: { 'Cache-Control': 'no-store, max-age=0' } },
    );
  }
}
