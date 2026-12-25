'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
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
import { SectionHead } from '@/components/shared/SectionHead';
import { PackagingArtwork } from '@/components/shared/PackagingArtwork';
import { BASE_PATH, withBasePath } from '@/lib/assets';
import { sanitizeArticleHtml } from '@/lib/article-html';
import { isArchivedProductSlug, type ProductDetailItem } from '@/data/siteData';

const PRODUCT_PORTFOLIO_MAP: Record<string, string[]> = {
  'stand-up-zipper-pouch': ['coffee-pouch'],
  'three-side-seal-vacuum-pouch': ['frozen-dairy-wrap'],
  'shrink-sleeve-pvc-360': ['shrink-beverage-sleeve'],
  'shrink-sleeve-petg-high-contour': ['shrink-beverage-sleeve'],
  'ffs-snack-metallized-roll': ['metallized-snack-film'],
  'ffs-pearlized-cold-seal-roll': ['frozen-dairy-wrap'],
  'high-barrier-alu-laminate': ['coffee-pouch'],
  'high-barrier-detergent-laminate': ['detergent-laminate'],
};

export function ProductDetailClient({ slug }: { slug: string }) {
  const { lang, dir, t, buttonUrl } = useSite();
  const isRtl = dir === 'rtl';
  const isFa = lang === 'fa';

  const staticProduct = t.products.items.find((item) => item.slug === slug);
  type LocalizedText = string | { fa?: string; en?: string };
  type PublicProductRecord = {
    slug: string;
    specCode?: string;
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
  const [activeGalleryIndex, setActiveGalleryIndex] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setPublicProducts(null);
    fetch(`${BASE_PATH}/api/public/content?type=products&slug=${encodeURIComponent(slug)}`, {
      cache: 'no-store',
      headers: { 'Cache-Control': 'no-cache' },
    })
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
      .catch(() => {
        if (!cancelled) setPublicProducts([]);
      });
    return () => {
      cancelled = true;
    };
  }, [slug]);

  useEffect(() => {
    setActiveGalleryIndex(0);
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
    specCode: publicProduct.specCode || fallbackProduct.specCode || (publicProduct.category || '').toUpperCase(),
    title: localize(publicProduct.title) || fallbackProduct.title,
    subtitle: localize(publicProduct.shortDescription) || fallbackProduct.subtitle,
    summary: localize(publicProduct.fullDescription) || localize(publicProduct.shortDescription) || fallbackProduct.summary,
    image: publicProduct.coverImage || fallbackProduct.image,
    gallery: (publicProduct.gallery || []).filter(Boolean).length
      ? (publicProduct.gallery || []).filter(Boolean)
      : fallbackProduct.gallery,
    layerStructure: findSpec(/structure|ساختار/i) || fallbackProduct.layerStructure,
    // Total thickness only — a foil-layer gauge spec (ضخامت فویل / Foil Gauge)
    // must never be shown as the whole-laminate thickness.
    thickness:
      publicSpecs.find(
        (spec) => /thickness|ضخامت/i.test(spec.label) && !/foil|فویل/i.test(spec.label),
      )?.value || fallbackProduct.thickness,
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

  const activeGalleryImage = galleryImages[Math.min(activeGalleryIndex, Math.max(galleryImages.length - 1, 0))];

  const related = publicProducts
    ? publicProducts
        .filter((item) => item.slug !== slug && !isArchivedProductSlug(item.slug))
        .slice(0, 6)
        .map((item) => ({
          slug: item.slug,
          category: item.category || '',
          specCode: (item.category || '').toUpperCase(),
          title: localize(item.title),
          categoryLabel: localize(item.categoryName),
          coverImage: item.coverImage || '',
          shortDescription: localize(item.shortDescription) || '',
          minOrderQuantity: item.minOrderQuantity ?? 0,
          thickness: (item.specifications || []).map((spec) => ({ label: localize(spec.label), value: localize(spec.value) })).find((spec) => /thickness|ضخامت/i.test(spec.label))?.value || '',
        }))
    : t.products.items
        .filter((item) => item.slug !== slug && !isArchivedProductSlug(item.slug))
        .slice(0, 6)
        .map((item) => ({
          slug: item.slug,
          category: item.category || '',
          specCode: item.specCode || (item.category || '').toUpperCase(),
          title: item.title,
          categoryLabel: item.categoryLabel,
          coverImage: item.image || '',
          shortDescription: item.subtitle || item.summary || '',
          minOrderQuantity: Number(item.minOrder) || 0,
          thickness: item.thickness || '',
        }));

  const relatedProjects = useMemo(() => {
    // Primary source: samples connected to this product (CMS productSlug via
    // site content, mirrored in the curated siteData items).
    const connected = t.projects.items.filter((project) => project.productSlug === slug);
    if (connected.length > 0) return connected;
    const mappedSlugs = PRODUCT_PORTFOLIO_MAP[slug] || [];
    const bySlug = mappedSlugs
      .map((projectSlug) => t.projects.items.find((project) => project.slug === projectSlug))
      .filter((project): project is (typeof t.projects.items)[number] => Boolean(project));
    if (bySlug.length > 0) return bySlug;
    const categoryHints: Record<string, string[]> = {
      sleeve: ['shrink-beverage-sleeve'],
      pouch: ['coffee-pouch', 'metallized-snack-film'],
      roll: ['metallized-snack-film', 'frozen-dairy-wrap'],
      laminate: ['detergent-laminate', 'coffee-pouch'],
    };
    const hintSlugs = categoryHints[product.category] || [];
    return hintSlugs
      .map((projectSlug) => t.projects.items.find((project) => project.slug === projectSlug))
      .filter((project): project is (typeof t.projects.items)[number] => Boolean(project));
  }, [slug, product.category, t]);

  const relatedTrackRef = useRef<HTMLDivElement>(null);

  const scrollRelated = (direction: 1 | -1) => {
    const track = relatedTrackRef.current;
    if (!track) return;
    const amount = Math.max(260, Math.round(track.clientWidth * 0.8));
    track.scrollBy({ left: isRtl ? -direction * amount : direction * amount, behavior: 'smooth' });
  };

  return (
    <>
      <PageHero
        image={t.products.heroImage}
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
              className="ds-btn ds-btn--lg ds-btn--primary"
            >
              <span>{t.products.requestQuoteLabel}</span>
              {isRtl ? <ArrowUpLeft className="h-4 w-4" aria-hidden="true" /> : <ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
            </Link>
            <Link
              href={buttonUrl('productBack', '/products/')}
              className="ds-btn ds-btn--lg ds-btn--on-dark"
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
                <span className="text-xs font-bold text-[var(--text-muted)]">
                  {isFa
                    ? `${galleryImages.length.toLocaleString('fa-IR')} تصویر`
                    : `${galleryImages.length} images`}
                </span>
              </div>

              {galleryImages.length > 0 ? (
                <>
                  <figure className="ds-media-frame bg-white shadow-[var(--shadow-card)]">
                    <div className="flex aspect-[4/3] items-center justify-center p-4 sm:p-6">
                      <img
                        src={activeGalleryImage}
                        alt={`${product.title} — ${activeGalleryIndex + 1}`}
                        className="h-full w-full object-contain"
                        loading="eager"
                      />
                    </div>
                    <figcaption className="border-t border-[var(--border-subtle)] px-4 py-2 text-center text-xs text-[var(--text-muted)]" dir="ltr">
                      {activeGalleryIndex + 1} / {galleryImages.length}
                    </figcaption>
                  </figure>

                  {galleryImages.length > 1 && (
                    <div
                      role="group"
                      aria-label={isFa ? 'تصاویر کوچک گالری محصول' : 'Product gallery thumbnails'}
                      className="grid grid-cols-4 gap-2.5 sm:gap-3"
                    >
                      {galleryImages.map((src, index) => (
                        <button
                          key={`${src}-${index}`}
                          type="button"
                          onClick={() => setActiveGalleryIndex(index)}
                          aria-label={isFa ? `نمایش تصویر ${index + 1}` : `Show image ${index + 1}`}
                          aria-pressed={activeGalleryIndex === index}
                          className={`aspect-square overflow-hidden rounded-[var(--radius-control)] border-2 bg-white p-1.5 transition ${
                            activeGalleryIndex === index
                              ? 'border-[var(--accent)] shadow-md'
                              : 'border-[var(--border-subtle)] opacity-75 hover:border-[var(--accent)]/50 hover:opacity-100'
                          }`}
                        >
                          <img
                            src={src}
                            alt={`${product.title} — ${isFa ? 'تصویر' : 'image'} ${index + 1}`}
                            className="h-full w-full object-contain"
                            loading="lazy"
                            decoding="async"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <div className="ds-empty flex min-h-64 w-full items-center justify-center border-dashed px-6">
                  {isFa ? 'تصویری برای این محصول ثبت نشده است.' : 'No product images have been added yet.'}
                </div>
              )}
            </div>

            <div className="min-w-0 space-y-6 lg:col-span-7">
              <div className="ds-card ds-card--panel space-y-6 p-6 sm:p-9">
                {product.specCode && (
                  <div className="ds-badge ds-badge--accent">
                    <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{product.specCode}</span>
                  </div>
                )}

                {product.summary && (
                  /<\/?[a-z][\w-]*(\s[^>]*)?>/i.test(product.summary) ? (
                    <div
                      dir={dir}
                      className="rich-content break-words text-sm leading-8 sm:text-base"
                      dangerouslySetInnerHTML={{ __html: sanitizeArticleHtml(product.summary) }}
                    />
                  ) : (
                    <p className="whitespace-pre-line text-sm leading-8 text-[var(--text-muted)] sm:text-base">{product.summary}</p>
                  )
                )}

                {(product.layerStructure || product.thickness || product.barrierSpec || product.minOrder) && (
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="ds-spec space-y-1 !p-5">
                      <div className="ds-spec-label">{t.products.structureLabel}</div>
                      <div className="text-sm font-bold" dir="ltr">{product.layerStructure}</div>
                    </div>
                    <div className="ds-spec space-y-1 !p-5">
                      <div className="ds-spec-label">{t.products.thicknessLabel}</div>
                      <div className="text-sm font-bold">{product.thickness}</div>
                    </div>
                    <div className="ds-spec space-y-1 !p-5">
                      <div className="ds-spec-label">{t.products.barrierLabel}</div>
                      <div className="text-sm font-bold">{product.barrierSpec}</div>
                    </div>
                    <div className="ds-spec space-y-1 !p-5">
                      <div className="ds-spec-label">{t.products.minOrderLabel}</div>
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

          {relatedProjects.length > 0 && (
            <section aria-labelledby="product-portfolio-title" className="space-y-7 pt-2">
              <SectionHead
                id="product-portfolio-title"
                title={isFa ? 'نمونه‌کارهای مرتبط' : 'Related Projects'}
                subtitle={
                  isFa
                    ? 'نمونه‌هایی از چاپ و بسته‌بندی اجراشده در این دسته از محصولات.'
                    : 'Examples of print and packaging work delivered in this product category.'
                }
                action={
                  <Link href="/products/" className="ds-link-inline">
                    <span>{isFa ? 'مشاهده همه محصولات' : 'View all products'}</span>
                    {isRtl ? (
                      <ArrowUpLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                    ) : (
                      <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    )}
                  </Link>
                }
                small
                className="mb-0"
              />

              {/* Same editorial grid as the About-page gallery
                  («نگاهی به خطوط تولید و زیرساخت‌ها»): 2/3 columns, first and
                  last items span wider, uniform image height. The caption
                  sits below the image so the photo itself stays uncovered. */}
              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {relatedProjects.map((project, projectIndex) => (
                  <Link
                    key={project.slug}
                    href={`/portfolio/${project.slug}/`}
                    className={`ds-card ds-card--interactive reveal-card group block overflow-hidden no-underline ${
                      projectIndex === 0 ? 'md:col-span-2' : ''
                    } ${
                      projectIndex === relatedProjects.length - 1 && relatedProjects.length > 2
                        ? 'md:col-span-2 lg:col-span-3'
                        : ''
                    }`}
                    aria-label={`${project.title} — ${isFa ? 'مشاهده نمونه‌کار' : 'View project'}`}
                  >
                    <div className="relative h-64 w-full overflow-hidden sm:h-72">
                      <img
                        src={withBasePath(project.image)}
                        alt={project.title}
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <div className="space-y-2 p-5">
                      <span className="ds-badge ds-badge--accent">{project.category}</span>
                      <h3 className="ds-card-title text-base font-extrabold leading-7">{project.title}</h3>
                      <div className="text-[11px] leading-6 text-[var(--text-muted)]">
                        {project.client} · {project.material}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {related.length > 0 && (
            <div className="space-y-7 pt-4">
              <SectionHead
                title={isFa ? 'سایر محصولات مرتبط' : 'Related Packaging Products'}
                small
                className="mb-0"
              />
              {/* Horizontal snap carousel: product cards identical to catalog cards,
                  1–4 visible by viewport, arrows scroll one page at a time. */}
              <div
                ref={relatedTrackRef}
                className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto pb-1"
                role="list"
                aria-label={isFa ? 'محصولات مشابه' : 'Related products'}
              >
                {related.map((item) => (
                  <div
                    key={item.slug}
                    role="listitem"
                    className="w-[85%] shrink-0 snap-start sm:w-[46%] lg:w-[31%] xl:w-[calc(25%-1rem)]"
                  >
                    <Link
                      href={`/products/${item.slug}/`}
                      className="ds-card ds-card--interactive reveal-card group flex h-full flex-col justify-between overflow-hidden text-inherit no-underline"
                    >
                      <div>
                        <div className="ds-card-media ds-card-media--surface relative aspect-[4/3]">
                          {item.coverImage ? (
                            <img
                              src={withBasePath(item.coverImage)}
                              alt={item.title}
                              className="h-full w-full object-contain p-4 transition-transform duration-500 group-hover:scale-105"
                              loading="lazy"
                              decoding="async"
                            />
                          ) : (
                            <PackagingArtwork type={item.category === 'cylinder' ? 'laminate' : 'sleeve'} />
                          )}
                        </div>
                        <div className="space-y-2.5 p-5 sm:p-6">
                          <div className="flex items-center justify-between gap-2 text-[11px] font-bold text-[var(--text-muted)]">
                            <span className="text-[var(--accent)]">{item.categoryLabel}</span>
                            {item.minOrderQuantity && (
                              <span>
                                {isFa ? `حداقل ${item.minOrderQuantity}` : `MOQ ${item.minOrderQuantity}`}
                              </span>
                            )}
                          </div>
                          <h2 className="ds-card-title text-lg font-extrabold leading-relaxed">{item.title}</h2>
                          {item.shortDescription && (
                            <p className="text-xs leading-7 text-[var(--text-muted)] sm:text-sm">{item.shortDescription}</p>
                          )}
                        </div>
                      </div>
                      <div className="px-5 pb-5 pt-1 sm:px-6 sm:pb-6">
                        <span className="ds-btn ds-btn--sm ds-btn--soft ds-btn--block">
                          <span>{t.products.viewDetailLabel}</span>
                          {isRtl ? <ArrowUpLeft className="h-4 w-4" aria-hidden="true" /> : <ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
                        </span>
                      </div>
                    </Link>
                  </div>
                ))}
              </div>
              {related.length > 1 && (
                <div className="flex items-center justify-center gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => scrollRelated(-1)}
                    aria-label={isFa ? 'محصولات قبلی' : 'Previous products'}
                    className="timeline-nav-btn"
                  >
                    {isRtl ? <ArrowRight className="h-4 w-4" aria-hidden="true" /> : <ArrowLeft className="h-4 w-4" aria-hidden="true" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollRelated(1)}
                    aria-label={isFa ? 'محصولات بعدی' : 'Next products'}
                    className="timeline-nav-btn"
                  >
                    {isRtl ? <ArrowLeft className="h-4 w-4" aria-hidden="true" /> : <ArrowRight className="h-4 w-4" aria-hidden="true" />}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
