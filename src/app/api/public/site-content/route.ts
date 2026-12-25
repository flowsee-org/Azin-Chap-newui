import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { fetchCms } from '@/lib/cms-proxy';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const revalidate = 0;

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
  // Prefer the headless CMS when configured; fall back to the legacy local table.
  const cms = await fetchCms('/api/public/v1/site-content');
  if (cms?.ok) {
    try {
      const payload = await cms.json();
      return NextResponse.json(
        { content: payload?.content ?? {}, updatedAt: payload?.updatedAt ?? null },
        { headers: { 'Cache-Control': 'no-store, max-age=0' } },
      );
    } catch {
      // fall through to local database
    }
  }
  try {
    const row = await prisma.siteContent.findUnique({ where: { key: SITE_CONTENT_KEY } });
    return NextResponse.json(
      {
        content: normalizePhoneNumbers(row?.data ?? {}),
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
