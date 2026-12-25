'use client';

import React, { Suspense, useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft2 as ArrowUpLeft, ArrowRight2 as ArrowUpRight } from 'iconsax-react';
import { useSite } from '@/context/SiteContext';
import { PageHero } from '@/components/layout/PageHero';
import { PackagingArtwork } from '@/components/shared/PackagingArtwork';
import { LoadingDots } from '@/components/shared/LoadingDots';
import { SearchParamsBridge } from '@/components/shared/SearchParamsBridge';
import { BASE_PATH, withBasePath } from '@/lib/assets';

type PublicProduct = {
  id: string;
  slug: string;
  category: string;
  categoryLabel?: string;
  specCode?: string;
  categoryGroup: 'cylinder' | 'label';
  title: string;
  shortDescription: string;
  fullDescription: string;
  coverImage: string;
  gallery: string[];
  featured: boolean;
  minOrderQuantity: number;
};

const loc = (v: any, lang: string) =>
  typeof v === 'object' && v !== null ? (v[lang] || v.fa || '') : String(v || '');

function ProductsCatalogContent() {
  const { lang, dir, t } = useSite();
  const isRtl = dir === 'rtl';
  const isFa = lang === 'fa';

  const [products, setProducts] = useState<PublicProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');

  const handleQueryChange = useCallback((params: URLSearchParams) => {
    const parentCategory = params.get('category');
    const subcategory = params.get('subcategory');
    if (subcategory) setSelectedCategory(subcategory);
    else if (parentCategory === 'cylinder' || parentCategory === 'label') setSelectedCategory(parentCategory);
    else setSelectedCategory('ALL');
  }, []);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    const curatedFallback = (): PublicProduct[] =>
      t.products.items.map((item) => ({
        id: `curated-${item.slug}`,
        slug: item.slug,
        category: item.category,
        categoryLabel: item.categoryLabel,
        categoryGroup: 'label' as const,
        title: item.title,
        shortDescription: item.subtitle || item.summary,
        fullDescription: item.summary,
        coverImage: item.image,
        gallery: item.gallery?.length ? item.gallery : [item.image],
        featured: false,
        minOrderQuantity: 0,
      }));

    fetch(`${BASE_PATH}/api/public/content?type=products`, { cache: 'no-store' })
      .then(async (response) => {
        const payload = await response.json().catch(() => ({}));
        if (!response.ok) throw new Error(payload.error || 'بارگذاری محصولات ناموفق بود.');
        return payload;
      })
      .then((payload) => {
        if (cancelled) return;
        const items: PublicProduct[] = (payload.items || []).map((item: any) => {
          // The curated catalog in siteData carries the approved Persian category
          // labels for the eight core products; CMS data supplies the rest.
          const curated = t.products.items.find((product) => product.slug === item.slug);
          const categoryLabel =
            (lang === 'fa' && curated?.categoryLabel) || loc(item.categoryName, lang) || item.category;
          const categoryKey = curated?.category || item.category;
          return {
            id: item.id,
            slug: item.slug,
            category: categoryKey,
            categoryLabel,
            specCode: item.specCode || curated?.specCode || '',
            categoryGroup: categoryLabel === 'سیلندر' || item.category === 'cylinder' ? 'cylinder' as const : 'label' as const,
            title: loc(item.title, lang),
            shortDescription: loc(item.shortDescription, lang),
            fullDescription: loc(item.fullDescription, lang),
            coverImage: item.coverImage || '',
            gallery: Array.isArray(item.gallery) ? item.gallery : [],
            featured: Boolean(item.featured),
            minOrderQuantity: item.minOrderQuantity ?? 0,
          };
        });
        if (items.length > 0) {
          setProducts(items);
          setError('');
        } else {
          // Keep the curated eight-product catalog visible if the CMS is empty.
          setProducts(curatedFallback());
          setError('');
        }
      })
      .catch(() => {
        if (cancelled) return;
        // The CMS endpoint can be temporarily unavailable; the curated catalog keeps
        // the page useful instead of showing an empty error state.
        setProducts(curatedFallback());
        setError('');
      })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [lang, t]);

  const categoryFilters = Array.from(
    products.reduce((map, item) => {
      if (!map.has(item.category)) map.set(item.category, item.categoryLabel || item.category);
      return map;
    }, new Map<string, string>()),
  ).map(([value, label]) => ({ value, label }));

  const displayProducts = selectedCategory === 'ALL'
    ? products
    : selectedCategory === 'cylinder'
      ? products.filter((item) => item.categoryGroup === 'cylinder')
      : selectedCategory === 'label'
        ? products.filter((item) => item.categoryGroup === 'label')
        : products.filter((item) => item.category === selectedCategory);

  const breadcrumbs = [
    { label: isFa ? 'صفحه اصلی' : 'Home', href: '/' },
    { label: isFa ? 'کاتالوگ محصولات' : 'Product Catalog' },
  ];

  if (loading) {
    return (
      <>
        <Suspense fallback={null}>
          <SearchParamsBridge onChange={handleQueryChange} />
        </Suspense>
        <PageHero
          image={t.products.heroImage}
          title={t.products.title}
          subtitle={t.products.subtitle}
          breadcrumbs={breadcrumbs}
        />
        <section id="product-catalog" className="section-space bg-[var(--bg-main)]">
          <div className="shell">
            <div className="flex min-h-64 flex-col items-center justify-center gap-4">
              <LoadingDots size="lg" label={isFa ? 'در حال بارگذاری محصولات…' : 'Loading products…'} />
              <span className="text-sm text-[var(--text-muted)]" aria-hidden="true">
                {isFa ? 'در حال بارگذاری محصولات…' : 'Loading products…'}
              </span>
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <Suspense fallback={null}>
        <SearchParamsBridge onChange={handleQueryChange} />
      </Suspense>
      <PageHero
        image={t.products.heroImage}
        title={t.products.title}
        subtitle={t.products.subtitle}
        breadcrumbs={breadcrumbs}
      />

      <section id="product-catalog" className="content-enter section-space scroll-mt-24 bg-[var(--bg-main)]">
        <div className="shell space-y-8">
          <div className="flex flex-wrap items-center gap-2" dir={isRtl ? 'rtl' : 'ltr'}>
            <button
              type="button"
              onClick={() => setSelectedCategory('ALL')}
              aria-pressed={selectedCategory === 'ALL'}
              className="ds-chip"
            >
              {t.categories.allLabel}
            </button>
            {categoryFilters.map((category) => (
              <button
                key={category.value}
                type="button"
                onClick={() => setSelectedCategory(category.value)}
                aria-pressed={selectedCategory === category.value}
                className="ds-chip"
              >
                {category.label}
              </button>
            ))}
          </div>

          {error && (
            <p role="alert" className="ds-alert">
              {error}
            </p>
          )}

          <div className="grid auto-rows-fr grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {displayProducts.map((item) => {
              const cardImage = item.coverImage
                || item.gallery[0]
                || t.products.items.find((product) => product.slug === item.slug)?.image
                || '';
              return (
              <Link
                key={item.slug}
                href={`/products/${item.slug}/`}
                className="ds-card ds-card--interactive reveal-card group flex h-full flex-col justify-between overflow-hidden text-inherit no-underline"
              >
                <div>
                  <div className="ds-card-media ds-card-media--surface relative aspect-[4/3]">
                    {cardImage ? (
                      <img
                        src={withBasePath(cardImage)}
                        alt={item.title || (isFa ? 'محصول بسته‌بندی آذین چاپ' : 'Azin Chap packaging product')}
                        className="h-full w-full object-contain p-4 transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                        decoding="async"
                      />
                    ) : (
                      <PackagingArtwork type={item.categoryGroup === 'cylinder' ? 'laminate' : 'sleeve'} />
                    )}
                    {item.featured && (
                      <span className="ds-badge ds-badge--solid absolute start-3 top-3">
                        {isFa ? 'ویژه' : 'Featured'}
                      </span>
                    )}
                  </div>

                  <div className="space-y-2.5 p-5 sm:p-6">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-bold text-[var(--text-muted)]">
                      <span className="text-[var(--accent)]">{item.categoryLabel}</span>
                      <span>{item.minOrderQuantity ? (isFa ? `حداقل ${item.minOrderQuantity}` : `MOQ ${item.minOrderQuantity}`) : ''}</span>
                    </div>
                    <h2 className="ds-card-title text-lg font-extrabold leading-relaxed">
                      {item.title}
                    </h2>
                    <p className="text-xs leading-7 text-[var(--text-muted)] sm:text-sm">{item.shortDescription}</p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-1 sm:px-6 sm:pb-6">
                  <span className="ds-btn ds-btn--sm ds-btn--soft ds-btn--block">
                    <span>{t.products.viewDetailLabel}</span>
                    {isRtl ? <ArrowUpLeft className="h-4 w-4" aria-hidden="true" /> : <ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
                  </span>
                </div>
              </Link>
              );
            })}
            {displayProducts.length === 0 && (
              <p className="ds-empty col-span-full">
                {isFa ? 'محصولی در این دسته‌بندی پیدا نشد.' : 'No products found in this category.'}
              </p>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

export default function ProductsCatalogPage() {
  return <ProductsCatalogContent />;
}
