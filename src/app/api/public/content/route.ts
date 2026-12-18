import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export const runtime = 'nodejs';
export const revalidate = 0;

const slugify = (value: string) => value.normalize('NFKD').trim().toLowerCase()
  .replace(/[^a-z0-9\u0600-\u06ff]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 90);

const PRODUCT_CATEGORY_LABELS: Record<string, { fa: string; en: string }> = {
  'stand-up-zipper-pouch': { fa: 'لفاف ۳ لایه با آلومینیوم', en: '3-Layer Aluminum Laminate' },
  'three-side-seal-vacuum-pouch': { fa: 'لفاف ۲ لایه با محصول داخلی', en: '2-Layer Laminate with Product' },
  'shrink-sleeve-pvc-360': { fa: 'لیبل شرینک PVC (اسلیو)', en: 'PVC Shrink Sleeve Label' },
  'shrink-sleeve-petg-high-contour': { fa: 'لیبل شرینک PET (اسلیو)', en: 'PET Shrink Sleeve Label' },
  'ffs-snack-metallized-roll': { fa: 'لیبل BOPP - CPP', en: 'BOPP - CPP Label' },
  'ffs-pearlized-cold-seal-roll': { fa: 'لیبل BOPP - BOPP', en: 'BOPP - BOPP Label' },
  'high-barrier-alu-laminate': { fa: 'لفاف ۳ لایه با آلومینیوم', en: '3-Layer Aluminum Laminate' },
  'high-barrier-detergent-laminate': { fa: 'لفاف ۲ لایه با محصول داخلی', en: '2-Layer Laminate with Product' },
};

const localized = <T extends { locale: 'fa' | 'en' }>(rows: T[], field: keyof T, fallback = '') => ({
  fa: String(rows.find((row) => row.locale === 'fa')?.[field] ?? fallback),
  en: String(rows.find((row) => row.locale === 'en')?.[field] ?? rows.find((row) => row.locale === 'fa')?.[field] ?? fallback),
});

export async function GET(request: NextRequest) {
  const type = request.nextUrl.searchParams.get('type');
  const slug = request.nextUrl.searchParams.get('slug');

  try {
    if (type === 'articles') {
      const rows = await prisma.article.findMany({
        where: { status: 'PUBLISHED', publishedAt: { not: null }, ...(slug ? { slug } : {}) },
        orderBy: [{ publishedAt: 'desc' }, { createdAt: 'desc' }],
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
        };
      }) });
    }

    if (type === 'products') {
      const rows = await prisma.product.findMany({
        where: { status: 'PUBLISHED', publishedAt: { not: null } },
        orderBy: [{ featured: 'desc' }, { sortOrder: 'asc' }, { publishedAt: 'desc' }],
        include: {
          texts: true, category: { include: { texts: true } }, cover: true,
          images: { orderBy: { sortOrder: 'asc' }, include: { media: true } },
          specs: { orderBy: { sortOrder: 'asc' }, include: { texts: true } },
          features: { orderBy: { sortOrder: 'asc' }, include: { texts: true } },
          finishing: { orderBy: { sortOrder: 'asc' }, include: { option: { include: { texts: true } } } },
        },
      });
      return NextResponse.json({ items: rows.map((item) => ({
        id: item.id, slug: item.slug,
        category: PRODUCT_CATEGORY_LABELS[item.slug] ? slugify(PRODUCT_CATEGORY_LABELS[item.slug].en) : item.category.slug,
        categoryName: PRODUCT_CATEGORY_LABELS[item.slug] ?? localized(item.category.texts, 'name'),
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
      })) });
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

    return NextResponse.json({ error: 'نوع محتوا نامعتبر است.' }, { status: 400 });
  } catch {
    return NextResponse.json({ error: 'دریافت محتوای منتشرشده انجام نشد.' }, { status: 500 });
  }
}
