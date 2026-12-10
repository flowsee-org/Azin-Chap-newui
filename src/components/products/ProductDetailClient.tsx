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

  const product = t.products.items.find((p) => p.slug === slug) ?? t.products.items[0];

  // Admin content has existed in more than one shape over time. Match the CMS
  // record by stable product identity, not slug alone: older records may have
  // a missing/edited slug while retaining the product title or technical code.
  const normalizeIdentity = (value: unknown) =>
    typeof value === 'string'
      ? value.normalize('NFKC').trim().toLocaleLowerCase().replace(/\\s+/g, ' ')
      : '';
  const matchesProduct = (item: Record<string, unknown>) => {
    const itemSlug = normalizeIdentity(item.slug);
    const itemCode = normalizeIdentity(item.specCode);
    const itemTitle = normalizeIdentity(item.title);
    return itemSlug === normalizeIdentity(slug)
      || (!!product.specCode && itemCode === normalizeIdentity(product.specCode))
      || (!!product.title && itemTitle === normalizeIdentity(product.title));
  };
  const collectImageUrls = (value: unknown): string[] => {
    if (!Array.isArray(value)) return [];
    return value.flatMap((entry) => {
      if (typeof entry === 'string') return [entry];
      if (!entry || typeof entry !== 'object') return [];
      const image = entry as Record<string, unknown>;
      return ['url', 'publicUrl', 'src', 'path', 'image'].flatMap((key) =>
        typeof image[key] === 'string' ? [image[key] as string] : [],
      );
    });
  };
  const cmsProducts = (['fa', 'en'] as const).flatMap((locale) => {
    const localeContent = siteContent[locale] as {
      products?: { items?: Array<Record<string, unknown>> };
    } | undefined;
    return (localeContent?.products?.items ?? []).filter(matchesProduct);
  });
  const mergedProducts = t.products.items.filter((item) =>
    item.slug === slug || item.specCode === product.specCode || item.title === product.title,
  );
  const galleryImages = Array.from(new Set([
    product.image,
    ...collectImageUrls(product.gallery),
    ...mergedProducts.flatMap((item) => collectImageUrls(item.gallery)),
    ...cmsProducts.flatMap((item) => [
      ...collectImageUrls(item.gallery),
      ...collectImageUrls(item.images),
    ]),
  ].filter((src): src is string => typeof src === 'string' && src.trim().length > 0).map((src) => src.trim())));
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
                        loading={index === 0 ? 'eager' : 'lazy'}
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
