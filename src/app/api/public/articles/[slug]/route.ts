import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { fetchCms, passThrough } from '@/lib/cms-proxy';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET(request: NextRequest, { params }: { params: { slug: string } }) {
  const cms = await fetchCms(`/api/public/v1/articles/${encodeURIComponent(params.slug)}${request.nextUrl.search}`);
  if (cms) return passThrough(cms);
  try {
    const requestedLocale = request.nextUrl.searchParams.get('locale');
    const locale = requestedLocale === 'en' ? 'en' : 'fa';
    const item = await prisma.article.findFirst({
      where: { slug: params.slug, status: 'PUBLISHED', publishedAt: { not: null } },
      include: {
        texts: { where: { locale: { in: locale === 'fa' ? ['fa'] : ['en', 'fa'] } } },
        category: { include: { texts: { where: { locale } } } },
        cover: true,
        tags: true,
        seo: true,
      },
    });
    const copy = item?.texts.find((entry) => entry.locale === locale) || item?.texts.find((entry) => entry.locale === 'fa');
    if (!item || !copy) return NextResponse.json({ error: 'مقاله پیدا نشد.' }, { status: 404 });

    return NextResponse.json({
      item: {
        id: item.id,
        slug: item.slug,
        title: copy.title,
        excerpt: copy.excerpt || '',
        content: copy.content || '',
        author: copy.authorName || '',
        metaTitle: (locale === 'fa' ? item.seo?.metaTitleFa : item.seo?.metaTitleEn) || '',
        metaDescription: (locale === 'fa' ? item.seo?.metaDescriptionFa : item.seo?.metaDescriptionEn) || '',
        publishedAt: item.publishedAt?.toISOString() || item.createdAt.toISOString(),
        readTimeMinutes: item.readingMinutes || 3,
        readTime: `${item.readingMinutes || 3} دقیقه`,
        category: item.category?.texts.find((entry) => entry.locale === locale)?.name || item.category?.texts.find((entry) => entry.locale === 'fa')?.name || '',
        tags: item.tags.map((tag) => tag.name),
        image: item.cover?.publicUrl || '',
      },
    }, { headers: { 'Cache-Control': 'no-store, max-age=0' } });
  } catch {
    return NextResponse.json({ error: 'دریافت مقاله انجام نشد.' }, { status: 500 });
  }
}
