import { PrismaClient } from '@prisma/client';
import { siteData } from '../src/data/siteData';
import { PARTNER_LOGOS } from '../src/data/partnerLogos';

const prisma = new PrismaClient();

const slugify = (value: string) =>
  value
    .normalize('NFKD')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\u0600-\u06ff]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 90) || `item-${Date.now()}`;

async function main() {
  console.log('Seeding products, articles, and clients from static siteData...');

  const faProducts = siteData.fa.products.items;
  const enProducts = siteData.en.products.items;

  for (let i = 0; i < faProducts.length; i++) {
    const fa = faProducts[i];
    const en = enProducts[i] || fa;
    const catSlug = slugify(en.category || fa.category || 'general');

    const category = await prisma.productCategory.upsert({
      where: { slug: catSlug },
      update: {},
      create: {
        slug: catSlug,
        sortOrder: i,
        texts: {
          create: [
            { locale: 'fa', name: fa.category || 'محصولات' },
            { locale: 'en', name: en.category || 'Products' },
          ],
        },
      },
    });

    const slug = slugify(fa.slug || en.slug || fa.title);
    const existing = await prisma.product.findUnique({ where: { slug } });
    if (!existing) {
      await prisma.product.create({
        data: {
          slug,
          categoryId: category.id,
          status: 'PUBLISHED',
          featured: i < 4,
          sortOrder: i,
          publishedAt: new Date(),
          texts: {
            create: [
              {
                locale: 'fa',
                title: fa.title,
                summary: (fa.summary || '').slice(0, 500),
                description: (fa.description || fa.summary || '').slice(0, 12000),
              },
              {
                locale: 'en',
                title: en.title,
                summary: (en.summary || '').slice(0, 500),
                description: (en.description || en.summary || '').slice(0, 12000),
              },
            ],
          },
        },
      });
    }
  }

  const faPosts = siteData.fa.blog.posts;
  const enPosts = siteData.en.blog.posts;

  for (let i = 0; i < faPosts.length; i++) {
    const fa = faPosts[i];
    const en = enPosts[i] || fa;
    const catSlug = slugify(en.category || fa.category || 'articles');

    const category = await prisma.articleCategory.upsert({
      where: { slug: catSlug },
      update: {},
      create: {
        slug: catSlug,
        sortOrder: i,
        texts: {
          create: [
            { locale: 'fa', name: fa.category || 'مقالات' },
            { locale: 'en', name: en.category || 'Articles' },
          ],
        },
      },
    });

    const slug = slugify(en.title || fa.id || fa.title);
    const existing = await prisma.article.findUnique({ where: { slug } });
    if (!existing) {
      await prisma.article.create({
        data: {
          slug,
          categoryId: category.id,
          status: 'PUBLISHED',
          readingMinutes: 5,
          publishedAt: new Date(),
          texts: {
            create: [
              {
                locale: 'fa',
                title: fa.title,
                excerpt: (fa.excerpt || '').slice(0, 500),
                content: (fa.content || fa.excerpt || '').slice(0, 50000),
                authorName: 'آذین چاپ البرز',
              },
              {
                locale: 'en',
                title: en.title,
                excerpt: (en.excerpt || '').slice(0, 500),
                content: (en.content || en.excerpt || '').slice(0, 50000),
                authorName: 'Azin Chap Alborz',
              },
            ],
          },
          seo: {
            create: {
              metaTitleFa: fa.title.slice(0, 180),
              metaTitleEn: en.title.slice(0, 180),
              metaDescriptionFa: (fa.excerpt || '').slice(0, 320),
              metaDescriptionEn: (en.excerpt || '').slice(0, 320),
            },
          },
        },
      });
    }
  }

  for (let i = 0; i < PARTNER_LOGOS.length; i++) {
    const logo = PARTNER_LOGOS[i];
    const existing = await prisma.client.findFirst({ where: { name: logo.nameFa } });
    if (!existing) {
      await prisma.client.create({
        data: {
          name: logo.nameFa,
          industryFa: 'صنایع غذایی و بسته‌بندی',
          industryEn: 'Food & Packaging',
          featured: i < 8,
          active: true,
          sortOrder: i,
        },
      });
    }
  }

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
