import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { fetchCms, passThrough } from '@/lib/cms-proxy';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET(request: NextRequest) {
  const cms = await fetchCms(`/api/public/v1/articles${request.nextUrl.search}`);
  if (cms?.ok) return passThrough(cms);
  try {
    const params = request.nextUrl.searchParams;
    const requestedLocale = params.get('locale');
    const locale = requestedLocale === 'en' ? 'en' : 'fa';
    const featuredOnly = params.get('featured') === '1' || params.get('featured') === 'true';
    const rawLimit = Number.parseInt(params.get('limit') ?? '', 10);
    const limit = Number.isFinite(rawLimit) && rawLimit > 0 ? Math.min(rawLimit, 50) : undefined;
    const rawOffset = Number.parseInt(params.get('offset') ?? '', 10);
    const offset = Number.isFinite(rawOffset) && rawOffset > 0 ? rawOffset : undefined;

    const items = await prisma.article.findMany({
      where: {
        status: 'PUBLISHED',
        publishedAt: { not: null },
        ...(featuredOnly ? { featured: true } : {}),
      },
      orderBy: [
        { featured: 'desc' },
        { priority: 'desc' },
        { publishedAt: 'desc' },
        { createdAt: 'desc' },
      ],
      ...(limit ? { take: limit } : {}),
      ...(offset ? { skip: offset } : {}),
      include: {
        texts: { where: { locale: { in: locale === 'fa' ? ['fa'] : ['en', 'fa'] } } },
        category: { include: { texts: { where: { locale: { in: locale === 'fa' ? ['fa'] : ['en', 'fa'] } } } } },
        cover: true,
        tags: true,
      },
    });

    const localized = items.map((item) => {
      const copy = item.texts.find((entry) => entry.locale === locale) || item.texts.find((entry) => entry.locale === 'fa');
      const category =
        item.category?.texts.find((entry) => entry.locale === locale)?.name ||
        item.category?.texts.find((entry) => entry.locale === 'fa')?.name ||
        '';
      return {
        id: item.id,
        slug: item.slug,
        title: copy?.title || '',
        excerpt: copy?.excerpt || '',
        content: copy?.content || '',
        author: copy?.authorName || '',
        category,
        publishedAt: item.publishedAt?.toISOString() || item.createdAt.toISOString(),
        readTimeMinutes: item.readingMinutes || 3,
        tags: item.tags.map((tag) => tag.name),
        coverImage: item.cover?.publicUrl || '',
        featured: item.featured,
        priority: item.priority,
      };
    }).filter((item) => item.title);

    return NextResponse.json({ items: localized }, { headers: { 'Cache-Control': 'no-store, max-age=0' } });
  } catch {
    return NextResponse.json({ error: 'دریافت مقالات انجام نشد.' }, { status: 500 });
  }
}
