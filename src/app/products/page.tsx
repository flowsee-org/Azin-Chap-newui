'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft2 as ArrowUpLeft, ArrowRight2 as ArrowUpRight } from 'iconsax-react';
import { useSite } from '@/context/SiteContext';
import { PageHero } from '@/components/layout/PageHero';
import { PackagingArtwork } from '@/components/shared/PackagingArtwork';
import { FilterSidebar } from '@/components/shared/FilterSidebar';
import { LoadingDots } from '@/components/shared/LoadingDots';
import { BASE_PATH, withBasePath } from '@/lib/assets';
import { isArchivedProductSlug } from '@/data/siteData';
import { BidiText } from '@/components/shared/BidiText';
import { RichText } from '@/components/shared/RichText';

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
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [featuredOnly, setFeaturedOnly] = useState(false);
  useEffect(() => {
    let cancelled = false;
    setSearchQuery('');
    setSelectedCategory('');
    setFeaturedOnly(false);
    setLoading(true);
    const curatedFallback = (): PublicProduct[] =>
      t.products.items.filter((item) => !isArchivedProductSlug(item.slug)).map((item) => ({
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
        const items: PublicProduct[] = (payload.items || [])
          .filter((item: any) => !isArchivedProductSlug(item.slug))
          .map((item: any) => {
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

  // Sidebar options + client-side filtering over the full catalog.
  const categoryCounts = new Map<string, number>();
  products.forEach((item) => {
    const label = item.categoryLabel || item.category;
    if (label) categoryCounts.set(label, (categoryCounts.get(label) || 0) + 1);
  });
  const categoryOptions = [...categoryCounts.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([value, count]) => ({ value, label: value, count }));

  const q = searchQuery.trim().toLowerCase();
  const hasActiveFilters = q !== '' || selectedCategory !== '' || featuredOnly;
  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('');
    setFeaturedOnly(false);
  };

  const displayProducts = products.filter((item) => {
    const label = item.categoryLabel || item.category;
    const matchesCategory = !selectedCategory || label === selectedCategory;
    const matchesFeatured = !featuredOnly || item.featured;
    const matchesQuery =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.shortDescription.toLowerCase().includes(q) ||
      item.fullDescription.toLowerCase().includes(q) ||
      label.toLowerCase().includes(q) ||
      (item.specCode || '').toLowerCase().includes(q);
    return matchesCategory && matchesFeatured && matchesQuery;
  });

  const breadcrumbs = [
    { label: isFa ? 'صفحه اصلی' : 'Home', href: '/' },
    { label: isFa ? 'کاتالوگ محصولات' : 'Product Catalog' },
  ];

  if (loading) {
    return (
      <>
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
      <PageHero
        image={t.products.heroImage}
        title={t.products.title}
        subtitle={t.products.subtitle}
        breadcrumbs={breadcrumbs}
      />

      <section id="product-catalog" className="content-enter section-space scroll-mt-24 bg-[var(--bg-main)]">
        <div className="shell">
          <div className="grid items-start gap-8 lg:grid-cols-[300px_minmax(0,1fr)]">
            <FilterSidebar
              title={isFa ? 'فیلترها' : 'Filters'}
              searchLabel={isFa ? 'جست‌وجوی محصول' : 'Search products'}
              searchPlaceholder={isFa ? 'جست‌وجوی محصول…' : 'Search products…'}
              searchValue={searchQuery}
              onSearchChange={setSearchQuery}
              categoryLabel={isFa ? 'دسته‌بندی' : 'Category'}
              allLabel={isFa ? 'همه دسته‌بندی‌ها' : 'All categories'}
              categories={categoryOptions}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              countLocale={isFa ? 'fa-IR' : 'en-US'}
              hasActiveFilters={hasActiveFilters}
              onClear={clearFilters}
              clearLabel={isFa ? 'پاک‌کردن فیلترها' : 'Clear filters'}
            >
              <label className="mt-6 flex cursor-pointer items-center gap-2.5 text-sm font-bold text-[var(--text-primary)]">
                <input
                  type="checkbox"
                  checked={featuredOnly}
                  onChange={(e) => setFeaturedOnly(e.target.checked)}
                  className="h-4 w-4 accent-[var(--accent)]"
                />
                <span>{isFa ? 'فقط محصولات ویژه' : 'Featured products only'}</span>
              </label>
            </FilterSidebar>

            <div className="min-w-0">
              {error && (
                <p role="alert" className="ds-alert mb-6">
                  {error}
                </p>
              )}

              {products.length > 0 ? (
                <p className="mb-5 text-sm text-[var(--text-muted)]" role="status">
                  {isFa
                    ? `${displayProducts.length.toLocaleString('fa-IR')} محصول از ${products.length.toLocaleString('fa-IR')} محصول`
                    : `${displayProducts.length} of ${products.length} products`}
                </p>
              ) : null}

              <div className="grid auto-rows-fr grid-cols-1 items-stretch gap-5 sm:grid-cols-2 xl:grid-cols-3">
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
                    <h2 className="ds-card-title catalog-card-title text-lg font-extrabold leading-relaxed">
                      <BidiText text={item.title} />
                    </h2>
                    <RichText
                      value={item.shortDescription}
                      dir={isRtl ? 'rtl' : 'ltr'}
                      className="break-words text-xs leading-7 text-[var(--text-muted)] sm:text-sm"
                    />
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
            {displayProducts.length === 0 && products.length === 0 && (
              <p className="ds-empty col-span-full">
                {isFa ? 'محصولی در این دسته‌بندی پیدا نشد.' : 'No products found in this category.'}
              </p>
            )}
            {displayProducts.length === 0 && products.length > 0 && (
              <div className="ds-empty col-span-full space-y-4 p-10 text-center">
                <p>
                  {isFa
                    ? 'محصولی با فیلترهای انتخاب‌شده پیدا نشد.'
                    : 'No products match the selected filters.'}
                </p>
                <button type="button" onClick={clearFilters} className="ds-btn ds-btn--primary">
                  {isFa ? 'پاک‌کردن فیلترها' : 'Clear filters'}
                </button>
              </div>
            )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default function ProductsCatalogPage() {
  return <ProductsCatalogContent />;
}
