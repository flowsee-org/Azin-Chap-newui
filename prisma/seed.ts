import { PrismaClient } from '@prisma/client';
import { isArchivedProductSlug, siteData } from '../src/data/siteData';
import { PARTNER_LOGOS } from '../src/data/partnerLogos';
import {
  APPROVED_PRODUCT_CATEGORY_SLUGS,
  DEFAULT_PRODUCT_CATEGORY,
  PRODUCT_CATEGORY_MIGRATION,
} from '../src/lib/productCategories';

const prisma = new PrismaClient();

const slugify = (value: string) =>
  value
    .normalize('NFKD')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\u0600-\u06ff]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 90) || `item-${Date.now()}`;

const MIME_BY_EXT: Record<string, string> = {
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  png: 'image/png',
  webp: 'image/webp',
  avif: 'image/avif',
  svg: 'image/svg+xml',
  gif: 'image/gif',
};

const mediaCache = new Map<string, { id: string; publicUrl: string | null }>();

/** Register a bundled /public image as a Media row so CMS/API payloads carry real imagery. */
async function ensureMedia(imagePath: string, altFa?: string, altEn?: string) {
  const cached = mediaCache.get(imagePath);
  if (cached) return cached;

  const cleanPath = imagePath.replace(/^\/+/, '');
  const storageKey = `seed/${cleanPath}`;
  const filename = cleanPath.split('/').pop() || cleanPath;
  const extension = filename.split('.').pop()?.toLowerCase() || '';
  const mimeType = MIME_BY_EXT[extension] || 'image/jpeg';

  const media = await prisma.media.upsert({
    where: { storageProvider_storageKey: { storageProvider: 'local', storageKey } },
    update: {
      type: 'IMAGE',
      publicUrl: imagePath,
      originalName: filename,
      mimeType,
      ...(altFa ? { altFa } : {}),
      ...(altEn ? { altEn } : {}),
    },
    create: {
      type: 'IMAGE',
      storageProvider: 'local',
      storageKey,
      publicUrl: imagePath,
      originalName: filename,
      mimeType,
      altFa,
      altEn,
    },
    select: { id: true, publicUrl: true },
  });

  mediaCache.set(imagePath, media);
  return media;
}

async function ensureProductCategory(nameFa: string, nameEn: string, sortOrder: number) {
  const slug = slugify(nameEn || nameFa);
  const category = await prisma.productCategory.upsert({
    where: { slug },
    update: { sortOrder },
    create: {
      slug,
      sortOrder,
      texts: {
        create: [
          { locale: 'fa', name: nameFa || nameEn },
          { locale: 'en', name: nameEn || nameFa },
        ],
      },
    },
  });

  await Promise.all([
    prisma.productCategoryText.upsert({
      where: { categoryId_locale: { categoryId: category.id, locale: 'fa' } },
      create: { categoryId: category.id, locale: 'fa', name: nameFa || nameEn },
      update: { name: nameFa || nameEn },
    }),
    prisma.productCategoryText.upsert({
      where: { categoryId_locale: { categoryId: category.id, locale: 'en' } },
      create: { categoryId: category.id, locale: 'en', name: nameEn || nameFa },
      update: { name: nameEn || nameFa },
    }),
  ]);

  return category;
}

async function seedProducts() {
  const faProducts = siteData.fa.products.items;
  const enProducts = siteData.en.products.items;
  const categoryIds = new Map<string, string>();

  for (let i = 0; i < faProducts.length; i++) {
    const fa = faProducts[i];
    const en = enProducts.find((item) => item.slug === fa.slug) || enProducts[i] || fa;
    const slug = fa.slug;

    const categoryNames = PRODUCT_CATEGORY_MIGRATION[slug] || DEFAULT_PRODUCT_CATEGORY;
    const categorySlug = slugify(categoryNames.en || categoryNames.fa);
    let categoryId = categoryIds.get(categorySlug);
    if (!categoryId) {
      const category = await ensureProductCategory(categoryNames.fa, categoryNames.en, categoryIds.size);
      categoryId = category.id;
      categoryIds.set(categorySlug, category.id);
    }

    const cover = await ensureMedia(fa.image, fa.title, en.title);
    const galleryPaths = Array.from(new Set([fa.image, ...(fa.gallery || [])].filter(Boolean)));
    const galleryMedia = [];
    for (const imagePath of galleryPaths) {
      galleryMedia.push(await ensureMedia(imagePath, fa.title, en.title));
    }

    const faSpecs = fa.specs || [];
    const enSpecs = en.specs || [];
    const specCount = Math.max(faSpecs.length, enSpecs.length);

    const faApps = fa.applications || [];
    const enApps = en.applications || [];
    const appCount = Math.max(faApps.length, enApps.length);

    const existing = await prisma.product.findUnique({ where: { slug } });
    let productId: string;

    if (!existing) {
      const created = await prisma.product.create({
        data: {
          slug,
          categoryId,
          // Archived products keep their full record but stay out of the
          // public catalog (the public API only serves PUBLISHED rows).
          status: isArchivedProductSlug(slug) ? 'ARCHIVED' : 'PUBLISHED',
          featured: i < 4,
          sortOrder: i,
          coverId: cover.id,
          publishedAt: new Date(),
        },
        select: { id: true },
      });
      productId = created.id;
    } else {
      await prisma.product.update({
        where: { id: existing.id },
        data: {
          categoryId,
          status: isArchivedProductSlug(slug) ? 'ARCHIVED' : 'PUBLISHED',
          featured: i < 4,
          sortOrder: i,
          coverId: cover.id,
          publishedAt: existing.publishedAt ?? new Date(),
        },
      });
      productId = existing.id;
    }

    await prisma.productText.deleteMany({ where: { productId } });
    await prisma.productSpec.deleteMany({ where: { productId } });
    await prisma.productFeature.deleteMany({ where: { productId } });
    await prisma.productImage.deleteMany({ where: { productId } });

    await prisma.productText.createMany({
      data: [
        {
          productId,
          locale: 'fa',
          title: fa.title,
          summary: (fa.subtitle || '').slice(0, 500),
          description: (fa.summary || '').slice(0, 12000),
        },
        {
          productId,
          locale: 'en',
          title: en.title,
          summary: (en.subtitle || '').slice(0, 500),
          description: (en.summary || '').slice(0, 12000),
        },
      ],
    });

    for (let index = 0; index < specCount; index++) {
      const faSpec = faSpecs[index];
      const enSpec = enSpecs[index] || faSpec;
      await prisma.productSpec.create({
        data: {
          productId,
          sortOrder: index,
          texts: {
            create: [
              {
                locale: 'fa',
                label: faSpec?.label ?? enSpec?.label ?? '',
                value: faSpec?.value ?? enSpec?.value ?? '',
              },
              {
                locale: 'en',
                label: enSpec?.label ?? faSpec?.label ?? '',
                value: enSpec?.value ?? faSpec?.value ?? '',
              },
            ],
          },
        },
      });
    }

    for (let index = 0; index < appCount; index++) {
      const faApp = faApps[index];
      const enApp = enApps[index] || faApp;
      await prisma.productFeature.create({
        data: {
          productId,
          sortOrder: index,
          texts: {
            create: [
              { locale: 'fa', text: faApp ?? enApp ?? '' },
              { locale: 'en', text: enApp ?? faApp ?? '' },
            ],
          },
        },
      });
    }

    if (galleryMedia.length) {
      await prisma.productImage.createMany({
        data: galleryMedia.map((media, index) => ({
          productId,
          mediaId: media.id,
          altFa: fa.title,
          altEn: en.title,
          sortOrder: index,
        })),
        skipDuplicates: true,
      });
    }
  }

  // Retire legacy/migrated categories once every product points at approved taxonomy.
  const defaultCategory = await ensureProductCategory(
    DEFAULT_PRODUCT_CATEGORY.fa,
    DEFAULT_PRODUCT_CATEGORY.en,
    categoryIds.size,
  );
  await prisma.product.updateMany({
    where: { category: { slug: { notIn: Array.from(APPROVED_PRODUCT_CATEGORY_SLUGS) } } },
    data: { categoryId: defaultCategory.id },
  });
  await prisma.productCategory.deleteMany({
    where: { slug: { notIn: Array.from(APPROVED_PRODUCT_CATEGORY_SLUGS) } },
  });

  console.log(`Seeded ${faProducts.length} products with covers, galleries, specs and applications.`);
}

async function seedArticles() {
  const faPosts = siteData.fa.blog?.items || [];
  const enPosts = siteData.en.blog?.items || [];
  const baseTime = Date.now();

  for (let i = 0; i < faPosts.length; i++) {
    const fa = faPosts[i];
    const en = enPosts[i] || fa;
    const slug = slugify(en.title || fa.id || fa.title);
    const cover = await ensureMedia(fa.image, fa.title, en.title);
    const seoData = {
      metaTitleFa: fa.title.slice(0, 180),
      metaTitleEn: en.title.slice(0, 180),
      metaDescriptionFa: (fa.excerpt || '').slice(0, 320),
      metaDescriptionEn: (en.excerpt || '').slice(0, 320),
    };

    const existing = await prisma.article.findUnique({ where: { slug } });
    let articleId: string;

    if (!existing) {
      const created = await prisma.article.create({
        data: {
          slug,
          categoryId: null,
          status: 'PUBLISHED',
          readingMinutes: 5,
          coverId: cover.id,
          publishedAt: new Date(baseTime - i * 24 * 60 * 60 * 1000),
        },
        select: { id: true },
      });
      articleId = created.id;
    } else {
      await prisma.article.update({
        where: { id: existing.id },
        data: {
          status: 'PUBLISHED',
          readingMinutes: existing.readingMinutes ?? 5,
          coverId: cover.id,
          publishedAt: existing.publishedAt ?? new Date(baseTime - i * 24 * 60 * 60 * 1000),
        },
      });
      articleId = existing.id;
    }

    await prisma.articleText.deleteMany({ where: { articleId } });
    await prisma.articleText.createMany({
      data: [
        {
          articleId,
          locale: 'fa',
          title: fa.title,
          excerpt: (fa.excerpt || '').slice(0, 500),
          content: (fa.content || fa.excerpt || '').slice(0, 50000),
          authorName: 'آذین چاپ البرز',
        },
        {
          articleId,
          locale: 'en',
          title: en.title,
          excerpt: (en.excerpt || '').slice(0, 500),
          content: (en.content || en.excerpt || '').slice(0, 50000),
          authorName: 'Azin Chap Alborz',
        },
      ],
    });

    await prisma.contentSeo.upsert({
      where: { articleId },
      update: seoData,
      create: { articleId, ...seoData },
    });
  }

  console.log(`Seeded ${faPosts.length} articles with covers and bilingual content.`);
}

const normalizeClientName = (value: string) =>
  value.toLowerCase().replace(/[\u200c\u200e\u200f\s\-_.,/]+/g, '');

async function seedClients() {
  const existingClients = await prisma.client.findMany({ orderBy: { createdAt: 'asc' } });
  const existingByKey = new Map<string, (typeof existingClients)[number]>();
  for (const client of existingClients) {
    const key = normalizeClientName(client.name);
    if (!existingByKey.has(key)) existingByKey.set(key, client);
  }

  for (let i = 0; i < PARTNER_LOGOS.length; i++) {
    const logo = PARTNER_LOGOS[i];
    const media = await ensureMedia(logo.file, logo.nameFa, logo.nameEn);
    const existing = existingByKey.get(normalizeClientName(logo.nameFa));
    const data = {
      name: logo.nameFa,
      logoId: media.id,
      industryFa: 'صنایع غذایی و بسته‌بندی',
      industryEn: 'Food & Packaging',
      featured: i < 8,
      active: true,
      sortOrder: i,
    };

    if (existing) {
      await prisma.client.update({ where: { id: existing.id }, data });
    } else {
      await prisma.client.create({ data });
    }
  }

  console.log(`Seeded ${PARTNER_LOGOS.length} clients with logo media.`);
}

async function main() {
  console.log('Seeding products, articles, and clients from static siteData...');
  await seedProducts();
  await seedArticles();
  await seedClients();
  console.log('Seed completed successfully.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
