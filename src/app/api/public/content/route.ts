import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { fetchCms, passThrough } from '@/lib/cms-proxy';
import { APPROVED_PRODUCT_CATEGORY_SLUGS, PRODUCT_CATEGORY_MIGRATION, slugifyProductCategory } from '@/lib/productCategories';

export const runtime = 'nodejs';
export const revalidate = 0;
export const dynamic = 'force-dynamic';

const localized = <T extends { locale: 'fa' | 'en' }>(rows: T[], field: keyof T, fallback = '') => ({
  fa: String(rows.find((row) => row.locale === 'fa')?.[field] ?? fallback),
  en: String(rows.find((row) => row.locale === 'en')?.[field] ?? rows.find((row) => row.locale === 'fa')?.[field] ?? fallback),
});

export async function GET(request: NextRequest) {
  const cms = await fetchCms(`/api/public/v1/content${request.nextUrl.search}`);
  if (cms?.ok) return passThrough(cms);
  return GETLocal(request);
}

async function GETLocal(request: NextRequest) {
  const type = request.nextUrl.searchParams.get('type');
  const slug = request.nextUrl.searchParams.get('slug');

  try {
    if (type === 'articles') {
      const rows = await prisma.article.findMany({
        where: { status: 'PUBLISHED', publishedAt: { not: null }, ...(slug ? { slug } : {}) },
        orderBy: [{ featured: 'desc' }, { priority: 'desc' }, { publishedAt: 'desc' }, { createdAt: 'desc' }],
        include: { texts: true, category: { include: { texts: true } }, cover: true, tags: true },
      });
      return NextResponse.json({ items: rows.map((item) => {
        const categoryTexts = item.category?.texts ?? [];
        const title = localized(item.texts, 'title');
        return {
          id: item.id, slug: item.slug, title,
          excerpt: localized(item.texts, 'excerpt'),
          content: localized(item.texts, 'content'),
          author: localized(item.texts, 'authorName', 'آذین چاپ'),
          publishedAt: item.publishedAt?.toISOString() ?? item.createdAt.toISOString(),
          readTimeMinutes: item.readingMinutes ?? 3,
          category: localized(categoryTexts, 'name', 'مقالات'),
          tags: item.tags.map((tag) => tag.name),
          coverImage: item.cover?.publicUrl ?? '',
          featured: item.featured,
          priority: item.priority,
        };
      }) });
    }

    if (type === 'products') {
      const rows = await prisma.product.findMany({
        where: { status: 'PUBLISHED', publishedAt: { not: null }, ...(slug ? { slug } : {}) },
        orderBy: [{ featured: 'desc' }, { sortOrder: 'asc' }, { publishedAt: 'desc' }],
        include: {
          texts: true, category: { include: { texts: true } }, cover: true,
          images: { orderBy: { sortOrder: 'asc' }, include: { media: true } },
          specs: { orderBy: { sortOrder: 'asc' }, include: { texts: true } },
          features: { orderBy: { sortOrder: 'asc' }, include: { texts: true } },
          finishing: { orderBy: { sortOrder: 'asc' }, include: { option: { include: { texts: true } } } },
        },
      });
      return NextResponse.json({ items: rows.map((item) => {
        const mappedCategory = APPROVED_PRODUCT_CATEGORY_SLUGS.has(item.category.slug) ? undefined : PRODUCT_CATEGORY_MIGRATION[item.slug];
        return {
          id: item.id, slug: item.slug, specCode: item.specCode ?? '',
          category: mappedCategory ? slugifyProductCategory(mappedCategory.en) : item.category.slug,
          categoryName: mappedCategory ?? localized(item.category.texts, 'name'),
          title: localized(item.texts, 'title'),
          shortDescription: localized(item.texts, 'summary'),
          fullDescription: localized(item.texts, 'description'),
          features: {
            fa: item.features.map((feature) => feature.texts.find((entry) => entry.locale === 'fa')?.text ?? ''),
            en: item.features.map((feature) => feature.texts.find((entry) => entry.locale === 'en')?.text ?? feature.texts.find((entry) => entry.locale === 'fa')?.text ?? ''),
          },
          specifications: item.specs.map((spec) => ({
            label: localized(spec.texts, 'label'), value: localized(spec.texts, 'value'),
          })),
          finishingOptions: item.finishing.map((entry) => localized(entry.option.texts, 'name')),
          minOrderQuantity: item.minimumOrderQty ?? 0,
          featured: item.featured,
          coverImage: item.cover?.publicUrl ?? '',
          gallery: item.images.map((image) => image.media.publicUrl ?? '').filter(Boolean),
        };
      }) });
    }

    if (type === 'clients') {
      const rows = await prisma.client.findMany({
        where: { active: true },
        orderBy: [{ featured: 'desc' }, { sortOrder: 'asc' }, { name: 'asc' }],
        include: { logo: true },
      });
      return NextResponse.json({ items: rows.map((item) => ({
        id: item.id, name: item.name,
        industry: { fa: item.industryFa ?? '', en: item.industryEn ?? item.industryFa ?? '' },
        description: { fa: item.descriptionFa ?? '', en: item.descriptionEn ?? item.descriptionFa ?? '' },
        logoUrl: item.logo?.publicUrl ?? '',
        websiteUrl: item.websiteUrl ?? '',
      })) });
    }

    if (type === 'sections') {
      const page = request.nextUrl.searchParams.get('page') ?? 'home';
      const rows = await prisma.contentSection.findMany({
        where: { page, active: true },
        orderBy: [{ sortOrder: 'asc' }, { key: 'asc' }],
      });
      return NextResponse.json({ items: rows });
    }

    return NextResponse.json({ error: 'نوع محتوا نامعتبر است.' }, { status: 400 });
  } catch {
    return NextResponse.json({ error: 'دریافت محتوای منتشرشده انجام نشد.' }, { status: 500 });
  }
}
