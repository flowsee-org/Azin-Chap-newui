'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  ArrowLeft2 as ArrowUpLeft,
  ArrowRight2 as ArrowUpRight,
  TickCircle as CheckCircle2,
  Layer as Layers,
} from 'iconsax-react';
import { useSite } from '@/context/SiteContext';
import { PageHero } from '@/components/layout/PageHero';
import { BASE_PATH, withBasePath } from '@/lib/assets';
import type { ProductDetailItem } from '@/data/siteData';

export function ProductDetailClient({ slug }: { slug: string }) {
  const { lang, dir, t, buttonUrl } = useSite();
  const isRtl = dir === 'rtl';
  const isFa = lang === 'fa';

  const staticProduct = t.products.items.find((item) => item.slug === slug);
  type LocalizedText = string | { fa?: string; en?: string };
  type PublicProductRecord = {
    slug: string;
    category?: string;
    categoryName?: LocalizedText;
    title?: LocalizedText;
    shortDescription?: LocalizedText;
    fullDescription?: LocalizedText;
    coverImage?: string;
    gallery?: string[];
    features?: { fa?: string[]; en?: string[] };
    specifications?: Array<{ label: LocalizedText; value: LocalizedText }>;
    minOrderQuantity?: number;
  };
  const [publicProducts, setPublicProducts] = useState<PublicProductRecord[] | null>(null);

  useEffect(() => {
    let cancelled = false;
    setPublicProducts(null);
    fetch(`${BASE_PATH}/api/public/content?type=products&slug=${encodeURIComponent(slug)}`, { cache: 'no-store', headers: { 'Cache-Control': 'no-cache' } })
      .then(async (response) => {
        if (!response.ok) throw new Error('Could not load published products');
        return response.json();
      })
      .then(async (payload) => {
        let items = Array.isArray(payload?.items) ? payload.items : [];
        // Older products may not be returned by the slug-filtered endpoint after
        // earlier CMS saves. Retry against the complete published catalog before
        // treating the product as missing.
        if (items.length === 0) {
          const fallbackResponse = await fetch(`${BASE_PATH}/api/public/content?type=products`, {
            cache: 'no-store',
            headers: { 'Cache-Control': 'no-cache' },
          });
          if (fallbackResponse.ok) {
            const fallbackPayload = await fallbackResponse.json();
            items = Array.isArray(fallbackPayload?.items) ? fallbackPayload.items : [];
          }
        }
        if (!cancelled) setPublicProducts(items);
      })
      .catch(() => { if (!cancelled) setPublicProducts([]); });
    return () => { cancelled = true; };
  }, [slug]);

  const localize = (value?: LocalizedText) =>
    typeof value === 'string' ? value : value?.[lang] || value?.fa || '';

  const publicProduct = publicProducts?.find((item) => item.slug === slug);
  const publicSpecs = (publicProduct?.specifications || []).map((spec) => ({
    label: localize(spec.label),
    value: localize(spec.value),
  }));
  const findSpec = (pattern: RegExp) => publicSpecs.find((spec) => pattern.test(spec.label))?.value || '';
  const fallbackProduct: ProductDetailItem = staticProduct || {
    slug,
    category: 'laminate',
    categoryLabel: '',
    specCode: '',
    title: '',
    subtitle: '',
    summary: '',
    image: '',
    layerStructure: '',
    thickness: '',
    barrierSpec: '',
    minOrder: '',
    applications: [],
    specs: [],
  };
  const product: ProductDetailItem = publicProduct ? {
    ...fallbackProduct,
    slug,
    categoryLabel: localize(publicProduct.categoryName) || fallbackProduct.categoryLabel,
    specCode: fallbackProduct.specCode || (publicProduct.category || '').toUpperCase(),
    title: localize(publicProduct.title) || fallbackProduct.title,
    subtitle: localize(publicProduct.shortDescription) || fallbackProduct.subtitle,
    summary: localize(publicProduct.fullDescription) || localize(publicProduct.shortDescription) || fallbackProduct.summary,
    image: publicProduct.coverImage || fallbackProduct.image,
    gallery: (publicProduct.gallery || []).filter(Boolean).length
      ? (publicProduct.gallery || []).filter(Boolean)
      : fallbackProduct.gallery,
    layerStructure: findSpec(/structure|ساختار/i) || fallbackProduct.layerStructure,
    thickness: findSpec(/thickness|ضخامت/i) || fallbackProduct.thickness,
    barrierSpec: findSpec(/barrier|مانع|سدکنندگی/i) || fallbackProduct.barrierSpec,
    minOrder: publicProduct.minOrderQuantity ? String(publicProduct.minOrderQuantity) : fallbackProduct.minOrder,
    applications: (publicProduct.features?.[lang]?.length
      ? publicProduct.features[lang]
      : publicProduct.features?.fa?.length
        ? publicProduct.features.fa
        : publicProduct.features?.en) || fallbackProduct.applications,
    specs: publicSpecs.length ? publicSpecs : fallbackProduct.specs,
  } : fallbackProduct;

  const galleryImages = useMemo(() => {
    const cover = publicProduct?.coverImage || product.image;
    const gallery = (product.gallery || []).filter(Boolean);
    return Array.from(new Set([cover, ...gallery].filter(
      (src): src is string => typeof src === 'string' && src.trim().length > 0,
    ))).map(withBasePath);
  }, [publicProduct?.coverImage, product.image, product.gallery]);

  const related = publicProducts
    ? publicProducts.filter((item) => item.slug !== slug).slice(0, 3).map((item) => ({
      slug: item.slug,
      specCode: (item.category || '').toUpperCase(),
      title: localize(item.title),
      categoryLabel: localize(item.categoryName),
      thickness: (item.specifications || []).map((spec) => ({ label: localize(spec.label), value: localize(spec.value) })).find((spec) => /thickness|ضخامت/i.test(spec.label))?.value || '',
    }))
    : t.products.items.filter((item) => item.slug !== slug).slice(0, 3);

  return (
    <>
      <PageHero
        image={t.products.heroImage}
        eyebrow={`${product.specCode} // ${product.categoryLabel}`}
        title={product.title}
        subtitle={product.subtitle}
        breadcrumbs={[
          { label: isFa ? 'صفحه اصلی' : 'Home', href: '/' },
          { label: isFa ? 'کاتالوگ محصولات' : 'Products', href: '/products/' },
          { label: product.title },
        ]}
        action={
          <div className="flex flex-wrap gap-3">
            <Link
              href={`${buttonUrl('productQuote', '/contact/')}?product=${encodeURIComponent(product.slug)}`}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-[var(--accent)] px-6 py-3 text-sm font-bold text-[var(--accent-ink)] transition hover:bg-[var(--accent-hover)]"
            >
              <span>{t.products.requestQuoteLabel}</span>
              {isRtl ? <ArrowUpLeft className="h-4 w-4" aria-hidden="true" /> : <ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
            </Link>
            <Link
              href={buttonUrl('productBack', '/products/')}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-lg border border-white/70 bg-white/10 px-6 py-3 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white hover:text-[var(--text-primary)]"
            >
              {isRtl ? <ArrowRight className="h-4 w-4" aria-hidden="true" /> : <ArrowLeft className="h-4 w-4" aria-hidden="true" />}
              <span>{t.products.backToCatalogLabel}</span>
            </Link>
          </div>
        }
      />

      <section className="section-space bg-[var(--bg-main)]">
        <div className="shell space-y-12">
          <div className="grid items-start gap-8 lg:grid-cols-12">
            <div className="min-w-0 space-y-4 lg:col-span-5">
              <div className="flex items-center justify-between gap-3">
                <h2 className="section-title section-title--sm">{isFa ? 'گالری تصاویر' : 'Product Gallery'}</h2>
                <span className="text-xs font-bold text-[var(--text-muted)]" dir="ltr">
                  {galleryImages.length} {isFa ? 'تصویر' : 'images'}
                </span>
              </div>
              <div
                aria-label={isFa ? 'گالری تصاویر محصول؛ برای دیدن تصاویر بیشتر پیمایش کنید' : 'Product image gallery; scroll to view more images'}
                className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2"
              >
                {galleryImages.length > 0 ? galleryImages.map((src, index) => (
                  <figure
                    key={`${src}-${index}`}
                    className="w-[88%] shrink-0 snap-center overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-white shadow-[var(--shadow-card)] sm:w-[92%]"
                  >
                    <div className="flex aspect-[4/3] items-center justify-center p-4">
                      <img
                        src={src}
                        alt={`${product.title} — ${index + 1}`}
                        className="h-full w-full object-contain"
                        loading="eager"
                      />
                    </div>
                    <figcaption className="border-t border-[var(--border-subtle)] px-4 py-2 text-center text-xs text-[var(--text-muted)]" dir="ltr">
                      {index + 1} / {galleryImages.length}
                    </figcaption>
                  </figure>
                )) : (
                  <div className="flex min-h-64 w-full items-center justify-center rounded-lg border border-dashed border-[var(--border-subtle)] bg-[var(--bg-ash)] px-6 text-center text-sm text-[var(--text-muted)]">
                    {isFa ? 'تصویری برای این محصول ثبت نشده است.' : 'No product images have been added yet.'}
                  </div>
                )}
              </div>
              <p className="text-xs leading-6 text-[var(--text-muted)]">
                {isFa ? 'برای مشاهده تصاویر دیگر، گالری را به چپ یا راست بکشید.' : 'Scroll horizontally to view every product image.'}
              </p>
            </div>

            <div className="min-w-0 space-y-6 lg:col-span-7">
              <div className="space-y-6 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-card)] sm:p-9">
                {product.specCode && (
                  <div className="inline-flex items-center gap-2 rounded-md bg-[var(--accent-soft)] px-3.5 py-1.5 text-xs font-bold text-[var(--accent)]">
                    <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{product.specCode}</span>
                  </div>
                )}

                {product.summary && (
                  <p className="whitespace-pre-line text-sm leading-8 text-[var(--text-muted)] sm:text-base">{product.summary}</p>
                )}

                {(product.layerStructure || product.thickness || product.barrierSpec || product.minOrder) && (
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-ash)] p-5">
                      <div className="text-xs text-[var(--text-muted)]">{t.products.structureLabel}</div>
                      <div className="text-sm font-bold" dir="ltr">{product.layerStructure}</div>
                    </div>
                    <div className="space-y-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-ash)] p-5">
                      <div className="text-xs text-[var(--text-muted)]">{t.products.thicknessLabel}</div>
                      <div className="text-sm font-bold">{product.thickness}</div>
                    </div>
                    <div className="space-y-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-ash)] p-5">
                      <div className="text-xs text-[var(--text-muted)]">{t.products.barrierLabel}</div>
                      <div className="text-sm font-bold">{product.barrierSpec}</div>
                    </div>
                    <div className="space-y-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-ash)] p-5">
                      <div className="text-xs text-[var(--text-muted)]">{t.products.minOrderLabel}</div>
                      <div className="text-sm font-bold">{product.minOrder}</div>
                    </div>
                  </div>
                )}

                {product.applications.length > 0 && (
                  <div className="space-y-3 pt-2">
                    <h2 className="text-base font-extrabold">{t.products.applicationsLabel}</h2>
                    <div className="grid gap-2.5 sm:grid-cols-2">
                      {product.applications.map((app, i) => (
                        <div key={i} className="flex items-center gap-2 text-sm text-[var(--text-primary)]">
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                          <span>{app}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {product.specs.length > 0 && (
                  <div className="grid gap-4 border-t border-[var(--border-subtle)] pt-5 sm:grid-cols-2">
                    {product.specs.map((sp, i) => (
                      <div key={i} className="space-y-1">
                        <div className="text-xs text-[var(--text-muted)]">{sp.label}</div>
                        <div className="text-sm font-bold">{sp.value}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {related.length > 0 && (
            <div className="space-y-7 pt-4">
              <h2 className="section-title section-title--sm">{isFa ? 'سایر محصولات مرتبط' : 'Related Packaging Products'}</h2>
              <div className="grid gap-5 md:grid-cols-3">
                {related.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/products/${item.slug}/`}
                    className="group space-y-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-card)] transition hover:-translate-y-1 hover:border-[var(--accent)]/50 hover:shadow-[var(--shadow-card-hover)]"
                  >
                    <div className="text-xs font-bold text-[var(--accent)]">{item.specCode} · {item.categoryLabel}</div>
                    <div className="text-base font-extrabold leading-relaxed transition-colors group-hover:text-[var(--accent)]">{item.title}</div>
                    <div className="text-xs leading-6 text-[var(--text-muted)]">{item.thickness}</div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
