'use client';

import React, { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ArrowUpLeft, ArrowUpRight, LoaderCircle } from 'lucide-react';
import { useSite } from '@/context/SiteContext';
import { PageHero } from '@/components/layout/PageHero';
import { PackagingArtwork } from '@/components/shared/PackagingArtwork';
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

const LABEL_SUBCATEGORIES = [
  { slug: 'bopp-bopp-label', fa: 'لیبل BOPP - BOPP', en: 'BOPP - BOPP Label' },
  { slug: 'bopp-cpp-label', fa: 'لیبل BOPP - CPP', en: 'BOPP - CPP Label' },
  { slug: 'pe-ps-label', fa: 'لیبل PE - PS', en: 'PE - PS Label' },
  { slug: '3-layer-aluminum-laminate', fa: 'لفاف ۳ لایه با آلومینیوم', en: '3-Layer Aluminum Laminate' },
  { slug: '2-layer-laminate-with-product', fa: 'لفاف ۲ لایه با محصول داخلی', en: '2-Layer Laminate with Product' },
  { slug: 'opp-paper-laminate', fa: 'لفاف OPP - PAPER', en: 'OPP - Paper Laminate' },
  { slug: 'pvc-shrink-sleeve-label', fa: 'لیبل شرینک PVC (اسلیو)', en: 'PVC Shrink Sleeve Label' },
  { slug: 'pet-shrink-sleeve-label', fa: 'لیبل شرینک PET (اسلیو)', en: 'PET Shrink Sleeve Label' },
];

function ProductsCatalogContent() {
  const { lang, dir, t } = useSite();
  const searchParams = useSearchParams();
  const isRtl = dir === 'rtl';

  const [activeMainCategory, setActiveMainCategory] = useState<string>('ALL');
  const [activeSubCategory, setActiveSubCategory] = useState<string>('ALL');
  const [products, setProducts] = useState<PublicProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    const requestedCategory = searchParams.get('category');
    const requestedSubcategory = searchParams.get('subcategory');
    setActiveMainCategory(requestedSubcategory ? 'label' : requestedCategory === 'cylinder' || requestedCategory === 'label' ? requestedCategory : 'ALL');
    setActiveSubCategory(requestedSubcategory || 'ALL');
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
  }, [lang, searchParams]);

  useEffect(() => {
    if (!searchParams.get('category')) return;
    const frame = window.requestAnimationFrame(() => document.getElementById('product-catalog')?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
    return () => window.cancelAnimationFrame(frame);
  }, [activeMainCategory, searchParams]);

  const displayProducts = products.filter((item) => {
    if (activeMainCategory !== 'ALL' && item.categoryGroup !== activeMainCategory) return false;
    if (activeMainCategory === 'label' && activeSubCategory !== 'ALL' && item.category !== activeSubCategory) return false;
    return true;
  });

  const labelSubcategories = Array.from(new Map(
    products.filter((item) => item.categoryGroup === 'label' && item.category)
      .map((item) => [item.category, { slug: item.category, fa: item.categoryLabel || item.category, en: item.categoryLabel || item.category }]),
  ).values());

  if (loading) {
    return (
      <>
        <PageHero
        image={t.products.heroImage}
          eyebrow={t.products.eyebrow}
          title={t.products.title}
          subtitle={t.products.subtitle}
          breadcrumbs={[
            { label: lang === 'fa' ? 'صفحه اصلی' : 'Home', href: '/' },
            { label: lang === 'fa' ? 'کاتالوگ محصولات' : 'Product Catalog' },
          ]}
        />
        <section id="product-catalog" className="section-space bg-[var(--bg-main)]">
          <div className="shell"><div className="grid min-h-64 place-items-center"><LoaderCircle className="h-7 w-7 animate-spin text-[#AB052D]" /></div></div>
        </section>
      </>
    );
  }

  return (
    <>
      <PageHero
        image={t.products.heroImage}
        eyebrow={t.products.eyebrow}
        title={t.products.title}
        subtitle={t.products.subtitle}
        breadcrumbs={[
          { label: lang === 'fa' ? 'صفحه اصلی' : 'Home', href: '/' },
          { label: lang === 'fa' ? 'کاتالوگ محصولات' : 'Product Catalog' },
        ]}
      />

      {/* Filterable Product Grid */}
      <section className="section-space bg-[var(--bg-main)]">
        <div className="shell space-y-8">
          <div className="space-y-3" dir={isRtl ? "rtl" : "ltr"}>
            <div className={`flex flex-wrap gap-2 ${isRtl ? "justify-end" : "justify-start"}`}>
              {[
                { key: 'ALL', label: t.categories.allLabel },
                { key: 'cylinder', label: lang === 'fa' ? 'سیلندر' : 'Cylinder' },
                { key: 'label', label: lang === 'fa' ? 'لیبل' : 'Labels' },
              ].map((category) => (
                <button key={category.key} type="button" onClick={() => { setActiveMainCategory(category.key); setActiveSubCategory('ALL'); }}
                  className={`px-4 py-2.5 rounded-full text-xs font-bold transition min-h-[40px] ${activeMainCategory === category.key ? 'bg-[var(--accent)] text-[var(--accent-ink)]' : 'bg-[var(--bg-ash)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'}`}>
                  {category.label}
                </button>
              ))}
            </div>
            {activeMainCategory === 'label' && (
              <div className={`flex flex-wrap gap-2 ${isRtl ? "justify-end" : "justify-start"}`}>
                <button type="button" onClick={() => setActiveSubCategory('ALL')}
                  className={`px-3 py-2 rounded-full text-[11px] font-bold transition ${activeSubCategory === 'ALL' ? 'bg-slate-800 text-white' : 'bg-[var(--bg-ash)] text-[var(--text-muted)]'}`}>
                  {lang === 'fa' ? 'همه لیبل‌ها' : 'All labels'}
                </button>
                {labelSubcategories.map((subcategory) => (
                  <button key={subcategory.slug} type="button" onClick={() => setActiveSubCategory(subcategory.slug)}
                    className={`px-3 py-2 rounded-full text-[11px] font-bold transition ${activeSubCategory === subcategory.slug ? 'bg-slate-800 text-white' : 'bg-[var(--bg-ash)] text-[var(--text-muted)]'}`}>
                    {lang === 'fa' ? subcategory.fa : subcategory.en}
                  </button>
                ))}
              </div>
            )}
          </div>

          {error && <p className="rounded-xl border border-[#AB052D]/20 bg-[#AB052D]/5 px-4 py-3 text-sm text-[#AB052D]">{error}</p>}

          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 auto-rows-fr gap-3 sm:gap-6 items-stretch">
            {displayProducts.map((item) => (
              <Link
                key={item.slug}
                href={`/products/${item.slug}/`}
                className="reveal-card group rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] overflow-hidden flex flex-col justify-between h-full shadow-[0_10px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_18px_45px_rgba(0,0,0,0.08)] hover:border-[var(--accent)]/40 hover:-translate-y-1 transition-all duration-300 text-inherit no-underline"
              >
                <div>
                  <div className="relative aspect-square sm:aspect-[4/3] overflow-hidden bg-white border-b border-[var(--border-subtle)]">
                    {item.coverImage || item.gallery[0] ? (
                      <img src={withBasePath(item.coverImage || item.gallery[0])} alt={item.title || 'محصول بسته‌بندی آذین چاپ'} className="w-full h-full object-contain p-2 sm:p-4 group-hover:scale-105 transition-transform duration-500" loading="lazy" decoding="async" />
                    ) : (
                      <PackagingArtwork type={item.categoryGroup === 'cylinder' ? 'laminate' : 'sleeve'} />
                    )}
                    <span className="absolute top-3.5 start-3.5 px-3 py-1 rounded-full text-xs font-bold bg-[var(--bg-ash)]/95 text-[var(--text-primary)] border border-[var(--border-subtle)] backdrop-blur-sm">
                      {item.category}
                    </span>
                  </div>

                  <div className="p-3 sm:p-6 space-y-2 sm:space-y-3">
                    <div className="flex items-center justify-between text-xs font-mono text-[var(--text-muted)]">
                      <span>{item.id}</span>
                      <span>{item.minOrderQuantity ? `حداقل ${item.minOrderQuantity}` : ''}</span>
                    </div>
                    <h3 className="text-lg font-extrabold leading-snug group-hover:text-[var(--accent)] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-7">
                      {item.shortDescription}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2">
                  <div className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-full text-xs font-bold bg-[var(--accent)] text-[var(--accent-ink)] min-h-[44px]">
                    <span>{t.products.viewDetailLabel}</span>
                    {isRtl ? <ArrowUpLeft className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
                  </div>
                </div>
              </Link>
            ))}
            {displayProducts.length === 0 && <p className="py-8 text-center text-sm text-slate-400">محصولی در این دسته‌بندی پیدا نشد.</p>}
          </div>
        </div>
      </section>
    </>
  );
}


export default function ProductsCatalogPage() {
  return <Suspense fallback={<div className="min-h-[40vh]" />}><ProductsCatalogContent /></Suspense>;
}
