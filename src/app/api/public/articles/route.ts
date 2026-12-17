import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET(request: NextRequest) {
  try {
    const requestedLocale = request.nextUrl.searchParams.get('locale');
    const locale = requestedLocale === 'en' ? 'en' : 'fa';
    const items = await prisma.article.findMany({
      where: { status: 'PUBLISHED', publishedAt: { not: null } },
      orderBy: [{ publishedAt: 'desc' }, { createdAt: 'desc' }],
      include: {
        texts: { where: { locale: { in: locale === 'fa' ? ['fa'] : ['en', 'fa'] } } },
        category: { include: { texts: { where: { locale } } } },
        cover: true,
        tags: true,
      },
    });

    const localized = items.map((item) => {
      const copy = item.texts.find((entry) => entry.locale === locale) || item.texts.find((entry) => entry.locale === 'fa');
      const category = item.category?.texts.find((entry) => entry.locale === locale)?.name || item.category?.texts.find((entry) => entry.locale === 'fa')?.name || '';
      return {
        id: item.id,
        slug: item.slug,
        title: copy?.title || '',
        excerpt: copy?.excerpt || '',
        content: copy?.content || '',
        author: copy?.authorName || '',
        publishedAt: item.publishedAt?.toISOString() || item.createdAt.toISOString(),
        readTimeMinutes: item.readingMinutes || 3,
        category,
        tags: item.tags.map((tag) => tag.name),
        coverImage: item.cover?.publicUrl || '',
      };
    }).filter((item) => item.title);

    return NextResponse.json({ items: localized }, { headers: { 'Cache-Control': 'no-store, max-age=0' } });
  } catch {
    return NextResponse.json({ error: 'دریافت مقالات انجام نشد.' }, { status: 500 });
  }
}
