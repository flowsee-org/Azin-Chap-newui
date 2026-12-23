'use client';

import React, { Suspense, useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft2 as ArrowUpLeft, ArrowRight2 as ArrowUpRight, RefreshCircle as LoaderCircle } from 'iconsax-react';
import { useSite } from '@/context/SiteContext';
import { PageHero } from '@/components/layout/PageHero';
import { PackagingArtwork } from '@/components/shared/PackagingArtwork';
import { SearchParamsBridge } from '@/components/shared/SearchParamsBridge';
import { BASE_PATH, withBasePath } from '@/lib/assets';

type PublicProduct = {
  id: string;
  slug: string;
  category: string;
  categoryLabel?: string;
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
    fetch(`${BASE_PATH}/api/public/content?type=products`, { cache: 'no-store' })
      .then(async (response) => {
        const payload = await response.json().catch(() => ({}));
        if (!response.ok) throw new Error(payload.error || 'بارگذاری محصولات ناموفق بود.');
        return payload;
      })
      .then((payload) => {
        if (cancelled) return;
        const items: PublicProduct[] = (payload.items || []).map((item: any) => {
          const categoryLabel = loc(item.categoryName, lang) || item.category;
          return {
            id: item.id,
            slug: item.slug,
            category: item.category,
            categoryLabel,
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
        setProducts(items);
        setError('');
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'بارگذاری محصولات ناموفق بود.');
          setProducts([]);
        }
      })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [lang]);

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
          eyebrow={t.products.eyebrow}
          title={t.products.title}
          subtitle={t.products.subtitle}
          breadcrumbs={breadcrumbs}
        />
        <section id="product-catalog" className="section-space bg-[var(--bg-main)]">
          <div className="shell">
            <div className="grid min-h-64 place-items-center">
              <LoaderCircle className="h-7 w-7 animate-spin text-[var(--accent)]" aria-hidden="true" />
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
        eyebrow={t.products.eyebrow}
        title={t.products.title}
        subtitle={t.products.subtitle}
        breadcrumbs={breadcrumbs}
      />

      <section id="product-catalog" className="section-space scroll-mt-24 bg-[var(--bg-main)]">
        <div className="shell space-y-8">
          <div className="flex flex-wrap items-center gap-2" dir={isRtl ? 'rtl' : 'ltr'}>
            <button
              type="button"
              onClick={() => setSelectedCategory('ALL')}
              aria-pressed={selectedCategory === 'ALL'}
              className={`inline-flex min-h-[44px] items-center rounded-lg px-4 py-2.5 text-xs font-bold transition ${
                selectedCategory === 'ALL'
                  ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                  : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)]'
              }`}
            >
              {t.categories.allLabel}
            </button>
            {categoryFilters.map((category) => (
              <button
                key={category.value}
                type="button"
                onClick={() => setSelectedCategory(category.value)}
                aria-pressed={selectedCategory === category.value}
                className={`inline-flex min-h-[44px] items-center rounded-lg px-4 py-2.5 text-xs font-bold transition ${
                  selectedCategory === category.value
                    ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                    : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)]'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>

          {error && (
            <p className="rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] px-4 py-3 text-sm text-[var(--accent)]">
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
                className="reveal-card group flex h-full flex-col justify-between overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-inherit no-underline shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/50 hover:shadow-[var(--shadow-card-hover)]"
              >
                <div>
                  <div className="relative aspect-[4/3] overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]">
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
                      <span className="absolute start-3 top-3 rounded-md bg-[var(--accent)] px-2.5 py-1 text-[11px] font-bold text-[var(--accent-ink)]">
                        {isFa ? 'ویژه' : 'Featured'}
                      </span>
                    )}
                  </div>

                  <div className="space-y-2.5 p-5 sm:p-6">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-bold text-[var(--text-muted)]">
                      <span className="text-[var(--accent)]">{item.categoryLabel}</span>
                      <span>{item.minOrderQuantity ? (isFa ? `حداقل ${item.minOrderQuantity}` : `MOQ ${item.minOrderQuantity}`) : ''}</span>
                    </div>
                    <h2 className="text-lg font-extrabold leading-relaxed transition-colors group-hover:text-[var(--accent)]">
                      {item.title}
                    </h2>
                    <p className="text-xs leading-7 text-[var(--text-muted)] sm:text-sm">{item.shortDescription}</p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-1 sm:px-6 sm:pb-6">
                  <span className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] px-4 py-3 text-xs font-bold text-[var(--accent)] transition group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-[var(--accent-ink)]">
                    <span>{t.products.viewDetailLabel}</span>
                    {isRtl ? <ArrowUpLeft className="h-4 w-4" aria-hidden="true" /> : <ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
                  </span>
                </div>
              </Link>
              );
            })}
            {displayProducts.length === 0 && (
              <p className="col-span-full py-8 text-center text-sm text-[var(--text-muted)]">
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
