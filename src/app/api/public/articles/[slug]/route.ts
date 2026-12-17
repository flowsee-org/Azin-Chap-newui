import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET(request: NextRequest, { params }: { params: { slug: string } }) {
  try {
    const requestedLocale = request.nextUrl.searchParams.get('locale');
    const locale = requestedLocale === 'en' ? 'en' : 'fa';
    const item = await prisma.article.findFirst({
      where: { slug: params.slug, status: 'PUBLISHED', publishedAt: { not: null } },
      include: {
        texts: { where: { locale } },
        category: { include: { texts: { where: { locale } } } },
        cover: true,
        tags: true,
      },
    });
    const copy = item?.texts[0];
    if (!item || !copy) return NextResponse.json({ error: 'مقاله پیدا نشد.' }, { status: 404 });

    return NextResponse.json({
      item: {
        id: item.id,
        slug: item.slug,
        title: copy.title,
        excerpt: copy.excerpt || '',
        content: copy.content || '',
        author: copy.authorName || '',
        publishedAt: item.publishedAt?.toISOString() || item.createdAt.toISOString(),
        readTimeMinutes: item.readingMinutes || 3,
        readTime: `${item.readingMinutes || 3} دقیقه`,
        category: item.category?.texts[0]?.name || '',
        tags: item.tags.map((tag) => tag.name),
        image: item.cover?.publicUrl || '',
      },
    }, { headers: { 'Cache-Control': 'no-store, max-age=0' } });
  } catch {
    return NextResponse.json({ error: 'دریافت مقاله انجام نشد.' }, { status: 500 });
  }
}
