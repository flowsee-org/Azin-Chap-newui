import { NextRequest, NextResponse } from 'next/server';
import { isSameOrigin, requireAdmin } from '@/lib/admin-auth';
import { prisma } from '@/lib/prisma';
import { BASE_PATH } from '@/lib/assets';

export const runtime = 'nodejs';

const slugify = (value: string) =>
  value.normalize('NFKD').trim().toLowerCase()
    .replace(/[^a-z0-9\u0600-\u06ff]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 90) || `item-${Date.now()}`;

const text = (value: unknown, max = 10000) => String(value ?? '').trim().slice(0, max);
const optionalId = (value: unknown) => text(value, 100) || null;

function parseImageIds(value: unknown): string[] | null {
  if (value === undefined) return [];
  if (!Array.isArray(value) || value.length > 100) return null;
  if (value.some((id) => typeof id !== 'string' || !id.trim())) return null;
  return Array.from(new Set((value as string[]).map((id) => id.trim())));
}

async function allImageMediaExist(ids: string[]) {
  if (!ids.length) return true;
  const count = await prisma.media.count({ where: { id: { in: ids }, type: 'IMAGE' } });
  return count === ids.length;
}

/** Recursively convert BigInt values to Numbers so JSON.stringify works. */
const jsonSafe = (value: unknown): unknown => {
  if (typeof value === 'bigint') return Number(value);
  if (Array.isArray(value)) return value.map(jsonSafe);
  if (value && typeof value === 'object') {
    const result: Record<string, unknown> = {};
    for (const [key, val] of Object.entries(value as Record<string, unknown>)) {
      result[key] = jsonSafe(val);
    }
    return result;
  }
  return value;
};

async function ensureProductCategory(nameFa: string, nameEn: string) {
  const labelFa = nameFa || nameEn;
  if (!labelFa) throw new Error('CATEGORY_REQUIRED');
  const slug = slugify(nameEn || nameFa);
  const category = await prisma.productCategory.upsert({
    where: { slug },
    update: {},
    create: { slug, texts: { create: [
      { locale: 'fa', name: labelFa },
      { locale: 'en', name: nameEn || labelFa },
    ] } },
  });
  await Promise.all([
    prisma.productCategoryText.upsert({
      where: { categoryId_locale: { categoryId: category.id, locale: 'fa' } },
      create: { categoryId: category.id, locale: 'fa', name: labelFa },
      update: { name: labelFa },
    }),
    prisma.productCategoryText.upsert({
      where: { categoryId_locale: { categoryId: category.id, locale: 'en' } },
      create: { categoryId: category.id, locale: 'en', name: nameEn || labelFa },
      update: { name: nameEn || labelFa },
    }),
  ]);
  return category;
}

function legacyGalleryUrls(value: unknown): string[] {
  const urls: string[] = [];
  const visit = (entry: unknown, depth = 0) => {
    if (depth > 3 || entry == null) return;
    if (typeof entry === 'string') {
      const url = entry.trim();
      if (url.startsWith('/') || /^https?:\/\//i.test(url)) urls.push(url);
      return;
    }
    if (Array.isArray(entry)) {
      entry.forEach((child) => visit(child, depth + 1));
      return;
    }
    if (typeof entry === 'object') {
      const record = entry as Record<string, unknown>;
      for (const key of ['publicUrl', 'url', 'src', 'path', 'image', 'media']) {
        if (record[key] !== undefined) visit(record[key], depth + 1);
      }
    }
  };
  visit(value);
  return Array.from(new Set(urls));
}

/**
 * One-time bridge for galleries saved by the retired JSON-based editor.
 * Their Media rows are linked to ProductImage so the relational gallery becomes
 * the only source used by the public product pages.
 */
async function migrateLegacyProductGalleries() {
  const content = await prisma.siteContent.findUnique({
    where: { key: 'site-overrides' },
    select: { data: true },
  });
  const root = content?.data as Record<string, unknown> | undefined;
  if (!root) return;

  const records = (['fa', 'en'] as const).flatMap((locale) => {
    const localized = root[locale] as Record<string, unknown> | undefined;
    const products = localized?.products as Record<string, unknown> | undefined;
    const items = products?.items;
    return Array.isArray(items) ? items.filter((item): item is Record<string, unknown> => Boolean(item) && typeof item === 'object') : [];
  });

  for (const record of records) {
    const slug = typeof record.slug === 'string' ? record.slug.trim() : '';
    if (!slug) continue;
    const product = await prisma.product.findUnique({
      where: { slug },
      select: { id: true },
    });
    if (!product) continue;

    const urls = [
      ...legacyGalleryUrls(record.gallery),
      ...legacyGalleryUrls(record.images),
    ];
    if (!urls.length) continue;

    const normalized = urls.map((url) => {
      if (/^https?:\/\//i.test(url)) {
        try { return new URL(url).pathname; } catch { return url; }
      }
      if (url.startsWith('/api/media/')) return `${BASE_PATH}${url}`;
      return url;
    });
    const filenames = normalized.map((url) => url.split('/').pop() || '').filter(Boolean);
    const media = await prisma.media.findMany({
      where: {
        type: 'IMAGE',
        OR: [
          { publicUrl: { in: [...urls, ...normalized] } },
          { storageKey: { in: filenames } },
        ],
      },
      select: { id: true, publicUrl: true, storageKey: true },
    });
    if (!media.length) continue;

    const existing = await prisma.productImage.findMany({
      where: { productId: product.id },
      select: { mediaId: true, sortOrder: true },
    });
    const linked = new Set(existing.map((item) => item.mediaId));
    const orderedMedia = media.sort((a, b) => {
      const ai = normalized.findIndex((url) => url === a.publicUrl || url.endsWith(`/${a.storageKey}`));
      const bi = normalized.findIndex((url) => url === b.publicUrl || url.endsWith(`/${b.storageKey}`));
      return ai - bi;
    });
    const additions = orderedMedia.filter((item) => !linked.has(item.id));
    if (additions.length) {
      const nextOrder = existing.reduce((max, item) => Math.max(max, item.sortOrder), -1) + 1;
      await prisma.productImage.createMany({
        data: additions.map((item, index) => ({
          productId: product.id,
          mediaId: item.id,
          sortOrder: nextOrder + index,
        })),
        skipDuplicates: true,
      });
    }
  }
}


function normalizeArticleHtml(input: string): string {
  let html = String(input || '').trim()
    .replace(/&lt;/gi, '<').replace(/&gt;/gi, '>').replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'").replace(/&nbsp;/gi, ' ').replace(/&amp;/gi, '&');
  html = html.replace(/<(script|style|iframe|object|embed)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, '');
  // The article form is plain-text based: discard pasted visual styling and hyperlinks,
  // but retain paragraph, heading, quotation and list structure.
  html = html.replace(/<\/?(span|a|b|strong|i|em|u)\b[^>]*>/gi, '');
  html = html.replace(/<ul>\s*<li>([\s\S]*?)<\/li>\s*<\/ul>/gi, '$1');
  const allowed = new Set(['p', 'br', 'h2', 'h3', 'ul', 'ol', 'li', 'blockquote']);
  html = html.replace(/<\/?([a-z0-9]+)\b[^>]*>/gi, (tag, rawName: string) => {
    const name = rawName.toLowerCase();
    if (!allowed.has(name)) return '';
    return tag.startsWith('</') ? '</' + name + '>' : name === 'br' ? '<br />' : '<' + name + '>';
  });
  return html;
}

const PRODUCT_CATEGORY_MIGRATION: Record<string, { fa: string; en: string }> = {
  'stand-up-zipper-pouch': { fa: 'لفاف ۳ لایه با آلومینیوم', en: '3-Layer Aluminum Laminate' },
  'three-side-seal-vacuum-pouch': { fa: 'لفاف ۲ لایه با محصول داخلی', en: '2-Layer Laminate with Product' },
  'shrink-sleeve-pvc-360': { fa: 'لیبل شرینک PVC (اسلیو)', en: 'PVC Shrink Sleeve Label' },
  'shrink-sleeve-petg-high-contour': { fa: 'لیبل شرینک PET (اسلیو)', en: 'PET Shrink Sleeve Label' },
  'ffs-snack-metallized-roll': { fa: 'لیبل BOPP - CPP', en: 'BOPP - CPP Label' },
  'ffs-pearlized-cold-seal-roll': { fa: 'لیبل BOPP - BOPP', en: 'BOPP - BOPP Label' },
  'high-barrier-alu-laminate': { fa: 'لفاف ۳ لایه با آلومینیوم', en: '3-Layer Aluminum Laminate' },
  'high-barrier-detergent-laminate': { fa: 'لفاف ۲ لایه با محصول داخلی', en: '2-Layer Laminate with Product' },
};

/** Idempotently move the existing catalog products onto the new approved taxonomy. */
async function migrateProductCategories() {
  for (const [slug, names] of Object.entries(PRODUCT_CATEGORY_MIGRATION)) {
    const product = await prisma.product.findUnique({ where: { slug }, select: { id: true, categoryId: true } });
    if (!product) continue;
    const category = await ensureProductCategory(names.fa, names.en);
    if (product.categoryId !== category.id) {
      await prisma.product.update({ where: { id: product.id }, data: { categoryId: category.id } });
    }
  }
}

async function ensureArticleCategory(nameFa: string, nameEn: string) {
  const labelFa = nameFa || nameEn;
  if (!labelFa) return null;
  const slug = slugify(nameEn || nameFa);
  const category = await prisma.articleCategory.upsert({
    where: { slug },
    update: {},
    create: { slug, texts: { create: [
      { locale: 'fa', name: labelFa },
      { locale: 'en', name: nameEn || labelFa },
    ] } },
  });
  await Promise.all([
    prisma.articleCategoryText.upsert({
      where: { categoryId_locale: { categoryId: category.id, locale: 'fa' } },
      create: { categoryId: category.id, locale: 'fa', name: labelFa },
      update: { name: labelFa },
    }),
    prisma.articleCategoryText.upsert({
      where: { categoryId_locale: { categoryId: category.id, locale: 'en' } },
      create: { categoryId: category.id, locale: 'en', name: nameEn || labelFa },
      update: { name: nameEn || labelFa },
    }),
  ]);
  return category;
}
export async function GET(request: NextRequest) {
  try {
    await requireAdmin();
    const type = request.nextUrl.searchParams.get('type');
    if (type === 'products') {
      await migrateLegacyProductGalleries();
      await migrateProductCategories();
      const [items, categories] = await Promise.all([
        prisma.product.findMany({
          orderBy: [{ sortOrder: 'asc' }, { updatedAt: 'desc' }],
          include: { category: { include: { texts: true } }, texts: true, cover: true, images: { orderBy: { sortOrder: 'asc' }, include: { media: true } } },
        }),
        prisma.productCategory.findMany({ orderBy: { sortOrder: 'asc' }, include: { texts: true } }),
      ]);
      return NextResponse.json(jsonSafe({ items, categories }));
    }
    if (type === 'articles') {
      const [items, categories] = await Promise.all([
        prisma.article.findMany({
          orderBy: [{ updatedAt: 'desc' }],
          include: { texts: true, category: { include: { texts: true } }, cover: true, tags: true, seo: true },
        }),
        prisma.articleCategory.findMany({ orderBy: { sortOrder: 'asc' }, include: { texts: true } }),
      ]);
      return NextResponse.json(jsonSafe({ items, categories }));
    }
    if (type === 'clients') {
      const items = await prisma.client.findMany({ orderBy: [{ sortOrder: 'asc' }, { updatedAt: 'desc' }], include: { logo: true } });
      return NextResponse.json(jsonSafe({ items }));
    }
    return NextResponse.json({ error: 'نوع محتوا نامعتبر است.' }, { status: 400 });
  } catch (error) {
    if (error instanceof Error && error.message === 'UNAUTHORIZED') return NextResponse.json({ error: 'برای ادامه وارد شوید.' }, { status: 401 });
    return NextResponse.json({ error: 'دریافت اطلاعات انجام نشد.' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const admin = await requireAdmin();
    if (!isSameOrigin(request)) return NextResponse.json({ error: 'درخواست نامعتبر است.' }, { status: 403 });
    const body = await request.json();
    const type = text(body.type, 20);

    if (type === 'product') {
      const titleFa = text(body.titleFa, 180);
      if (!titleFa) return NextResponse.json({ error: 'عنوان فارسی محصول الزامی است.' }, { status: 400 });
      const imageIds = parseImageIds(body.imageIds);
      if (!imageIds) return NextResponse.json({ error: 'فهرست تصاویر گالری نامعتبر است یا بیش از ۱۰۰ تصویر دارد.' }, { status: 400 });
      if (!(await allImageMediaExist(imageIds))) return NextResponse.json({ error: 'یکی از تصاویر گالری در فضای رسانه‌ای وجود ندارد.' }, { status: 400 });
      const category = await ensureProductCategory(text(body.categoryFa, 100), text(body.categoryEn, 100));
      const slug = slugify(text(body.slug, 120) || text(body.titleEn, 180) || titleFa);
      const product = await prisma.product.create({
        data: {
          slug, categoryId: category.id, status: body.status === 'PUBLISHED' ? 'PUBLISHED' : 'DRAFT',
          featured: Boolean(body.featured), coverId: optionalId(body.coverId),
          texts: { create: [
            { locale: 'fa', title: titleFa, summary: text(body.summaryFa, 500), description: text(body.descriptionFa, 12000) },
            ...(text(body.titleEn, 180) ? [{ locale: 'en' as const, title: text(body.titleEn, 180), summary: text(body.summaryEn, 500), description: text(body.descriptionEn, 12000) }] : []),
          ] },
          images: { create: imageIds.map((mediaId, index) => ({ mediaId, sortOrder: index })) },
          publishedAt: body.status === 'PUBLISHED' ? new Date() : null,
        },
        include: { category: { include: { texts: true } }, texts: true, cover: true, images: { include: { media: true } } },
      });
      await prisma.auditLog.create({ data: { userId: admin.id, action: 'CREATE', entityType: 'Product', entityId: product.id, summary: `Created product: ${titleFa}` } });
      return NextResponse.json({ item: jsonSafe(product) }, { status: 201 });
    }

    if (type === 'article') {
      const titleFa = text(body.titleFa, 180);
      const contentFa = normalizeArticleHtml(text(body.contentFa, 50000));
      if (!titleFa || !contentFa) return NextResponse.json({ error: 'عنوان و متن مقاله فارسی الزامی است.' }, { status: 400 });
      const category = await ensureArticleCategory(text(body.categoryFa, 100), text(body.categoryEn, 100));
      const slug = slugify(text(body.slug, 120) || text(body.titleEn, 180) || titleFa);
      const status = body.status === 'PUBLISHED' ? 'PUBLISHED' : 'DRAFT';
      const article = await prisma.article.create({
        data: {
          slug, categoryId: category?.id, authorId: admin.id, coverId: optionalId(body.coverId),
          status, readingMinutes: Math.max(1, Math.min(180, Number(body.readingMinutes) || 3)),
          publishedAt: status === 'PUBLISHED' ? new Date() : null,
          texts: { create: [
            { locale: 'fa', title: titleFa, excerpt: text(body.excerptFa, 500), content: contentFa, authorName: text(body.authorName, 100) || admin.name },
            ...(text(body.titleEn, 180) && text(body.contentEn, 50000) ? [{ locale: 'en' as const, title: text(body.titleEn, 180), excerpt: text(body.excerptEn, 500), content: normalizeArticleHtml(text(body.contentEn, 50000)), authorName: text(body.authorName, 100) || admin.name }] : []),
          ] },
          tags: { create: Array.isArray(body.tags) ? Array.from(new Set((body.tags as unknown[]).map((tag) => text(tag, 40)).filter((tag) => tag.length > 0))).slice(0, 12).map((name) => ({ name })) : [] },
          seo: { create: { metaTitleFa: text(body.metaTitleFa, 180), metaTitleEn: text(body.metaTitleEn, 180), metaDescriptionFa: text(body.metaDescriptionFa, 320), metaDescriptionEn: text(body.metaDescriptionEn, 320) } },
        },
        include: { texts: true, category: { include: { texts: true } }, cover: true, tags: true, seo: true },
      });
      await prisma.auditLog.create({ data: { userId: admin.id, action: 'CREATE', entityType: 'Article', entityId: article.id, summary: `Created article: ${titleFa}` } });
      return NextResponse.json({ item: jsonSafe(article) }, { status: 201 });
    }

    if (type === 'client') {
      const name = text(body.name, 180);
      if (!name) return NextResponse.json({ error: 'نام مشتری الزامی است.' }, { status: 400 });
      const client = await prisma.client.create({
        data: {
          name, websiteUrl: text(body.websiteUrl, 500) || null, logoId: optionalId(body.logoId),
          industryFa: text(body.industryFa, 120), industryEn: text(body.industryEn, 120),
          descriptionFa: text(body.descriptionFa, 1000), descriptionEn: text(body.descriptionEn, 1000),
          featured: Boolean(body.featured), active: body.active !== false, sortOrder: Math.max(0, Number(body.sortOrder) || 0),
        },
        include: { logo: true },
      });
      await prisma.auditLog.create({ data: { userId: admin.id, action: 'CREATE', entityType: 'Client', entityId: client.id, summary: `Created client: ${name}` } });
      return NextResponse.json({ item: jsonSafe(client) }, { status: 201 });
    }

    return NextResponse.json({ error: 'نوع محتوا نامعتبر است.' }, { status: 400 });
  } catch (error) {
    if (error instanceof Error && error.message === 'UNAUTHORIZED') return NextResponse.json({ error: 'برای ادامه وارد شوید.' }, { status: 401 });
    if (error instanceof Error && error.message === 'CATEGORY_REQUIRED') return NextResponse.json({ error: 'دسته‌بندی محصول را وارد کنید.' }, { status: 400 });
    return NextResponse.json({ error: 'ذخیره اطلاعات انجام نشد. لطفاً مقادیر را بررسی کنید.' }, { status: 500 });
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const admin = await requireAdmin();
    if (!isSameOrigin(request)) return NextResponse.json({ error: 'درخواست نامعتبر است.' }, { status: 403 });
    const body = await request.json();
    const id = text(body.id, 100);
    const type = text(body.type, 20);
    if (!id) return NextResponse.json({ error: 'شناسه محتوا الزامی است.' }, { status: 400 });

    if (type === 'product') {
      const titleFa = text(body.titleFa, 180);
      if (!titleFa) return NextResponse.json({ error: 'عنوان فارسی الزامی است.' }, { status: 400 });
      const imageIds = parseImageIds(body.imageIds);
      if (!imageIds) return NextResponse.json({ error: 'فهرست تصاویر گالری نامعتبر است یا بیش از ۱۰۰ تصویر دارد.' }, { status: 400 });
      if (!(await allImageMediaExist(imageIds))) return NextResponse.json({ error: 'یکی از تصاویر گالری در فضای رسانه‌ای وجود ندارد.' }, { status: 400 });
      const category = await ensureProductCategory(text(body.categoryFa, 100), text(body.categoryEn, 100));
      const status = body.status === 'PUBLISHED' ? 'PUBLISHED' : 'DRAFT';
      const item = await prisma.$transaction(async (tx) => {
        await tx.product.update({
          where: { id },
          data: {
            slug: slugify(text(body.slug, 120) || text(body.titleEn, 180) || titleFa),
            categoryId: category.id, status, featured: Boolean(body.featured), coverId: optionalId(body.coverId),
            publishedAt: status === 'PUBLISHED' ? new Date() : null,
            texts: { upsert: [
              { where: { productId_locale: { productId: id, locale: 'fa' } }, create: { locale: 'fa', title: titleFa, summary: text(body.summaryFa, 500), description: text(body.descriptionFa, 12000) }, update: { title: titleFa, summary: text(body.summaryFa, 500), description: text(body.descriptionFa, 12000) } },
              ...(text(body.titleEn, 180) ? [{ where: { productId_locale: { productId: id, locale: 'en' as const } }, create: { locale: 'en' as const, title: text(body.titleEn, 180), summary: text(body.summaryEn, 500), description: text(body.descriptionEn, 12000) }, update: { title: text(body.titleEn, 180), summary: text(body.summaryEn, 500), description: text(body.descriptionEn, 12000) } }] : []),
            ] },
          },
        });
        await tx.productImage.deleteMany({ where: { productId: id } });
        if (imageIds.length) {
          await tx.productImage.createMany({ data: imageIds.map((mediaId, index) => ({ productId: id, mediaId, sortOrder: index })) });
        }
        return tx.product.findUnique({ where: { id }, include: { category: { include: { texts: true } }, texts: true, cover: true, images: { include: { media: true } } } });
      });
      await prisma.auditLog.create({ data: { userId: admin.id, action: 'UPDATE', entityType: 'Product', entityId: id, summary: `Updated product: ${titleFa}` } });
      return NextResponse.json({ item: jsonSafe(item) });
    }

    if (type === 'article') {
      const titleFa = text(body.titleFa, 180);
      const contentFa = normalizeArticleHtml(text(body.contentFa, 50000));
      if (!titleFa || !contentFa) return NextResponse.json({ error: 'عنوان و متن مقاله الزامی است.' }, { status: 400 });
      const category = await ensureArticleCategory(text(body.categoryFa, 100), text(body.categoryEn, 100));
      const status = body.status === 'PUBLISHED' ? 'PUBLISHED' : 'DRAFT';
      const item = await prisma.$transaction(async (tx) => {
        await tx.article.update({
          where: { id },
          data: {
            slug: slugify(text(body.slug, 120) || text(body.titleEn, 180) || titleFa),
            categoryId: category?.id ?? null, status, coverId: optionalId(body.coverId),
            readingMinutes: Math.max(1, Math.min(180, Number(body.readingMinutes) || 3)),
            publishedAt: status === 'PUBLISHED' ? new Date() : null,
            texts: { upsert: [
              { where: { articleId_locale: { articleId: id, locale: 'fa' } }, create: { locale: 'fa', title: titleFa, excerpt: text(body.excerptFa, 500), content: contentFa, authorName: text(body.authorName, 100) || admin.name }, update: { title: titleFa, excerpt: text(body.excerptFa, 500), content: contentFa, authorName: text(body.authorName, 100) || admin.name } },
              ...(text(body.titleEn, 180) && text(body.contentEn, 50000) ? [{ where: { articleId_locale: { articleId: id, locale: 'en' as const } }, create: { locale: 'en' as const, title: text(body.titleEn, 180), excerpt: text(body.excerptEn, 500), content: normalizeArticleHtml(text(body.contentEn, 50000)), authorName: text(body.authorName, 100) || admin.name }, update: { title: text(body.titleEn, 180), excerpt: text(body.excerptEn, 500), content: normalizeArticleHtml(text(body.contentEn, 50000)), authorName: text(body.authorName, 100) || admin.name } }] : []),
            ] },
            tags: { deleteMany: {}, create: Array.isArray(body.tags) ? Array.from(new Set((body.tags as unknown[]).map((tag) => text(tag, 40)).filter((tag) => tag.length > 0))).slice(0, 12).map((name) => ({ name })) : [] },
            seo: { upsert: { create: { metaTitleFa: text(body.metaTitleFa, 180), metaTitleEn: text(body.metaTitleEn, 180), metaDescriptionFa: text(body.metaDescriptionFa, 320), metaDescriptionEn: text(body.metaDescriptionEn, 320) }, update: { metaTitleFa: text(body.metaTitleFa, 180), metaTitleEn: text(body.metaTitleEn, 180), metaDescriptionFa: text(body.metaDescriptionFa, 320), metaDescriptionEn: text(body.metaDescriptionEn, 320) } } },
          },
        });
        return tx.article.findUnique({ where: { id }, include: { texts: true, category: { include: { texts: true } }, cover: true, tags: true, seo: true } });
      });
      await prisma.auditLog.create({ data: { userId: admin.id, action: 'UPDATE', entityType: 'Article', entityId: id, summary: `Updated article: ${titleFa}` } });
      return NextResponse.json({ item: jsonSafe(item) });
    }

    if (type === 'client') {
      const name = text(body.name, 180);
      if (!name) return NextResponse.json({ error: 'نام مشتری الزامی است.' }, { status: 400 });
      const item = await prisma.client.update({
        where: { id },
        data: { name, websiteUrl: text(body.websiteUrl, 500) || null, logoId: optionalId(body.logoId), industryFa: text(body.industryFa, 120), industryEn: text(body.industryEn, 120), descriptionFa: text(body.descriptionFa, 1000), descriptionEn: text(body.descriptionEn, 1000), featured: Boolean(body.featured), active: body.active !== false, sortOrder: Math.max(0, Number(body.sortOrder) || 0) },
        include: { logo: true },
      });
      await prisma.auditLog.create({ data: { userId: admin.id, action: 'UPDATE', entityType: 'Client', entityId: id, summary: `Updated client: ${name}` } });
      return NextResponse.json({ item: jsonSafe(item) });
    }
    return NextResponse.json({ error: 'نوع محتوا نامعتبر است.' }, { status: 400 });
  } catch (error) {
    if (error instanceof Error && error.message === 'UNAUTHORIZED') return NextResponse.json({ error: 'برای ادامه وارد شوید.' }, { status: 401 });
    return NextResponse.json({ error: 'ویرایش اطلاعات انجام نشد.' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const admin = await requireAdmin();
    if (!isSameOrigin(request)) return NextResponse.json({ error: 'درخواست نامعتبر است.' }, { status: 403 });
    const { id, type } = await request.json();
    const entityId = text(id, 100);
    if (!entityId) return NextResponse.json({ error: 'شناسه نامعتبر است.' }, { status: 400 });
    if (type === 'product') await prisma.product.delete({ where: { id: entityId } });
    else if (type === 'article') await prisma.article.delete({ where: { id: entityId } });
    else if (type === 'client') await prisma.client.delete({ where: { id: entityId } });
    else return NextResponse.json({ error: 'نوع محتوا نامعتبر است.' }, { status: 400 });
    await prisma.auditLog.create({ data: { userId: admin.id, action: 'DELETE', entityType: String(type), entityId, summary: `Deleted ${type}: ${entityId}` } });
    return NextResponse.json({ ok: true });
  } catch (error) {
    if (error instanceof Error && error.message === 'UNAUTHORIZED') return NextResponse.json({ error: 'برای ادامه وارد شوید.' }, { status: 401 });
    return NextResponse.json({ error: 'حذف محتوا انجام نشد.' }, { status: 500 });
  }
}
