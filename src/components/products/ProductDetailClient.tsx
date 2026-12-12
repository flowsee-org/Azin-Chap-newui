'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ArrowUpLeft, ArrowUpRight, CheckCircle2, Layers } from 'lucide-react';
import { useSite } from '@/context/SiteContext';
import { PageHero } from '@/components/layout/PageHero';
import { PackagingArtwork } from '@/components/shared/PackagingArtwork';

export function ProductDetailClient({ slug }: { slug: string }) {
  const { lang, dir, t, siteContent, buttonUrl } = useSite();
  const isRtl = dir === 'rtl';

  const productIndex = t.products.items.findIndex((item) => item.slug === slug);
  const product = t.products.items[productIndex] ?? t.products.items[0];

  // Resolve the CMS record by stable product identity, not by array position.
  // The admin editor stores overrides separately for fa/en; collect both so a
  // language-specific edit can never silently hide uploaded gallery images.
  const cmsProducts = (['fa', 'en'] as const).flatMap((locale) => {
    const content = siteContent[locale] as {
      products?: { items?: Array<Record<string, unknown>> };
    } | undefined;
    return content?.products?.items ?? [];
  });
  const exactCmsProducts = cmsProducts.filter((item) => item.slug === slug);
  const codeCmsProducts = cmsProducts.filter((item) =>
    item.specCode === product.specCode && item.slug !== slug
  );
  const titleCmsProducts = cmsProducts.filter((item) =>
    item.title === product.title && item.slug !== slug && item.specCode !== product.specCode
  );
  const matchingCmsProducts = [...exactCmsProducts, ...codeCmsProducts, ...titleCmsProducts];

  const extractGalleryUrls = (value: unknown): string[] => {
    if (!Array.isArray(value)) return [];
    const urls: string[] = [];
    const visit = (entry: unknown, depth = 0) => {
      if (depth > 3 || entry == null) return;
      if (typeof entry === 'string') {
        const candidate = entry.trim();
        if (candidate.startsWith('/') || /^https?:\\/\\//i.test(candidate)) urls.push(candidate);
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
    return urls;
  };

  const normalizeGalleryUrl = (value: string): string => {
    const src = value.trim();
    if (/^https?:\\/\\//i.test(src)) return src;
    if (src.startsWith('/azinchapui/')) return src;
    if (src.startsWith('/api/')) return `/azinchapui${src}`;
    if (src.startsWith('api/')) return `/azinchapui/${src}`;
    return src;
  };

  const galleryImages = Array.from(new Set([
    product.image,
    ...matchingCmsProducts.flatMap((item) => [
      ...extractGalleryUrls(item.gallery),
      ...extractGalleryUrls(item.images),
    ]),
    ...extractGalleryUrls(product.gallery),
  ].filter((src): src is string => typeof src === 'string' && src.trim().length > 0)
    .map(normalizeGalleryUrl)));
  const related = t.products.items.filter((p) => p.slug !== product.slug).slice(0, 3);

  return (
    <>
      <PageHero
        image={t.products.heroImage}
        eyebrow={`${product.specCode} // ${product.categoryLabel}`}
        title={product.title}
        subtitle={product.subtitle}
        breadcrumbs={[
          { label: lang === 'fa' ? 'صفحه اصلی' : 'Home', href: '/' },
          { label: lang === 'fa' ? 'کاتالوگ محصولات' : 'Products', href: '/products/' },
          { label: product.title },
        ]}
        action={
          <div className="flex flex-wrap gap-3">
            <Link
              href={`${buttonUrl("productQuote", "/contact/")}?product=${encodeURIComponent(product.slug)}`}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold bg-[var(--accent)] text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] transition min-h-[44px]"
            >
              <span>{t.products.requestQuoteLabel}</span>
              {isRtl ? <ArrowUpLeft className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
            </Link>
            <Link
              href={buttonUrl("productBack", "/products/")}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-subtle)] hover:opacity-85 transition min-h-[44px]"
            >
              {isRtl ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
              <span>{t.products.backToCatalogLabel}</span>
            </Link>
          </div>
        }
      />

      {/* Technical Specification & Visuals */}
      <section className="section-space bg-[var(--bg-main)]">
        <div className="shell space-y-12">
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-4 min-w-0">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-lg font-black">{lang === 'fa' ? 'گالری تصاویر' : 'Product Gallery'}</h2>
                <span className="text-xs font-mono text-[var(--text-muted)]" dir="ltr">
                  {galleryImages.length} {lang === 'fa' ? 'تصویر' : 'images'}
                </span>
              </div>
              <div
                aria-label={lang === 'fa' ? 'گالری تصاویر محصول؛ برای دیدن تصاویر بیشتر پیمایش کنید' : 'Product image gallery; scroll to view more images'}
                className="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4"
              >
                {galleryImages.map((src, index) => (
                  <figure
                    key={`${src}-${index}`}
                    className="shrink-0 w-[88%] sm:w-[92%] snap-center rounded-3xl overflow-hidden border border-[var(--border-subtle)] bg-white shadow-sm"
                  >
                    <div className="aspect-[4/3] flex items-center justify-center p-4">
                      <img
                        src={src}
                        alt={`${product.title} — ${index + 1}`}
                        className="w-full h-full object-contain"
                        loading="eager"
                      />
                    </div>
                    <figcaption className="border-t border-[var(--border-subtle)] px-4 py-2 text-xs text-[var(--text-muted)] text-center" dir="ltr">
                      {index + 1} / {galleryImages.length}
                    </figcaption>
                  </figure>
                ))}
              </div>
              <p className="text-xs text-[var(--text-muted)]">
                {lang === 'fa' ? 'برای مشاهده تصاویر دیگر، گالری را به چپ یا راست بکشید.' : 'Scroll horizontally to view every product image.'}
              </p>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-7 sm:p-9 space-y-6">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--bg-ash)] text-xs font-mono text-[var(--text-muted)]">
                  <Layers className="w-3.5 h-3.5 text-[var(--accent)]" />
                  <span>{product.specCode}</span>
                </div>

                <p className="text-sm sm:text-base text-[var(--text-muted)] leading-8">{product.summary}</p>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-[var(--bg-ash)] p-5 space-y-1">
                    <div className="text-xs text-[var(--text-muted)]">{t.products.structureLabel}</div>
                    <div className="text-sm font-bold font-mono" dir="ltr">{product.layerStructure}</div>
                  </div>
                  <div className="rounded-2xl bg-[var(--bg-ash)] p-5 space-y-1">
                    <div className="text-xs text-[var(--text-muted)]">{t.products.thicknessLabel}</div>
                    <div className="text-sm font-bold">{product.thickness}</div>
                  </div>
                  <div className="rounded-2xl bg-[var(--bg-ash)] p-5 space-y-1">
                    <div className="text-xs text-[var(--text-muted)]">{t.products.barrierLabel}</div>
                    <div className="text-sm font-bold">{product.barrierSpec}</div>
                  </div>
                  <div className="rounded-2xl bg-[var(--bg-ash)] p-5 space-y-1">
                    <div className="text-xs text-[var(--text-muted)]">{t.products.minOrderLabel}</div>
                    <div className="text-sm font-bold">{product.minOrder}</div>
                  </div>
                </div>

                <div className="space-y-3 pt-2">
                  <h2 className="text-base font-extrabold">{t.products.applicationsLabel}</h2>
                  <div className="grid sm:grid-cols-2 gap-2.5">
                    {product.applications.map((app, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm text-[var(--text-primary)]">
                        <CheckCircle2 className="w-4 h-4 text-[var(--accent)] shrink-0" />
                        <span>{app}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4 pt-2 border-t border-[var(--border-subtle)]">
                  {product.specs.map((sp, i) => (
                    <div key={i} className="space-y-1">
                      <div className="text-xs text-[var(--text-muted)]">{sp.label}</div>
                      <div className="text-sm font-bold">{sp.value}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Related Products */}
          <div className="pt-6 space-y-6">
            <h2 className="text-2xl font-black">{lang === 'fa' ? 'سایر محصولات مرتبط' : 'Related Packaging Products'}</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/products/${item.slug}/`}
                  className="rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-6 space-y-2 hover:border-[var(--accent)]/40 hover:shadow-md transition"
                >
                  <div className="text-xs font-mono text-[var(--accent)] font-bold">{item.specCode} · {item.categoryLabel}</div>
                  <div className="text-base font-extrabold">{item.title}</div>
                  <div className="text-xs text-[var(--text-muted)] leading-6">{item.thickness}</div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
