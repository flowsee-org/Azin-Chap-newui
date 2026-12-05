'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowUpLeft, ArrowUpRight, LoaderCircle } from 'lucide-react';
import { useSite } from '@/context/SiteContext';
import { PageHero } from '@/components/layout/PageHero';
import { PackagingArtwork } from '@/components/shared/PackagingArtwork';

type PublicProduct = {
  id: string;
  slug: string;
  category: string;
  categoryName: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  coverImage: string;
  gallery: string[];
  featured: boolean;
  minOrderQuantity: number;
};

export default function ProductsCatalogPage() {
  const { lang, dir, t } = useSite();
  const isRtl = dir === 'rtl';

  const [activeCategory, setActiveCategory] = useState<string>('ALL');
  const [products, setProducts] = useState<PublicProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setActiveCategory('ALL');
    setLoading(true);
    setError('');
    fetch('/azinchapui/api/public/content?type=products', { cache: 'no-store' })
      .then((r) => {
        if (!r.ok) throw new Error('فهرست محصولات در دسترس نیست.');
        return r.json();
      })
      .then((data) => {
        const items = (data.items || []).map((item: PublicProduct) => {
          const loc = (v: any) => (typeof v === 'object' && v !== null ? (v[lang] || v.fa || '') : String(v || ''));
          const catName = item.categoryName;
          const categoryStr = typeof catName === 'object' && catName !== null
            ? (catName as any)[lang] || (catName as any).fa || ''
            : String(catName || '');
          return {
            ...item,
            title: loc(item.title),
            shortDescription: loc(item.shortDescription),
            fullDescription: loc(item.fullDescription),
            category: categoryStr || item.category,
          };
        });
        setProducts(items.length ? items : t.products.items as unknown as PublicProduct[]);
      })
      .catch((err) => {
        setError(err instanceof Error ? err.message : 'بارگذاری محصولات ناموفق بود.');
        setProducts(t.products.items as unknown as PublicProduct[]);
      })
      .finally(() => setLoading(false));
  }, [lang, t.products.items]);

  const displayProducts =
    activeCategory === 'ALL'
      ? products
      : products.filter((item) => item.category === activeCategory);

  const categories = Array.from(new Set(products.map((p) => p.category).filter(Boolean)));

  if (loading) {
    return (
      <>
        <PageHero
          eyebrow={t.products.eyebrow}
          title={t.products.title}
          subtitle={t.products.subtitle}
          breadcrumbs={[
            { label: lang === 'fa' ? 'صفحه اصلی' : 'Home', href: '/' },
            { label: lang === 'fa' ? 'کاتالوگ محصولات' : 'Product Catalog' },
          ]}
        />
        <section className="section-space bg-[var(--bg-main)]">
          <div className="shell"><div className="grid min-h-64 place-items-center"><LoaderCircle className="h-7 w-7 animate-spin text-[#AB052D]" /></div></div>
        </section>
      </>
    );
  }

  return (
    <>
      <PageHero
        eyebrow={t.products.eyebrow}
        title={t.products.title}
        subtitle={t.products.subtitle}
        breadcrumbs={[
          { label: lang === 'fa' ? 'صفحه اصلی' : 'Home', href: '/' },
          { label: lang === 'fa' ? 'کاتالوگ محصولات' : 'Product Catalog' },
        ]}
      />

      {/* Category Overview Cards */}
      <section className="py-12 bg-[var(--bg-main)] border-b border-[var(--border-subtle)]">
        <div className="shell grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {t.categories.items.map((cat) => (
            <div
              key={cat.id}
              id={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`cursor-pointer rounded-3xl p-6 space-y-4 transition border ${
                activeCategory === cat.id
                  ? 'bg-[var(--bg-surface)] border-[var(--accent)] shadow-md'
                  : 'bg-[var(--bg-ash)] border-transparent hover:border-[var(--border-subtle)]'
              }`}
            >
              <div className="flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)]">
                <span>{cat.specCode}</span>
                <span className="text-[var(--accent)] font-bold">{cat.shortLabel}</span>
              </div>
              <PackagingArtwork type={cat.id} />
              <div className="space-y-1">
                <h2 className="text-sm font-extrabold">{cat.shortLabel}</h2>
                <p className="text-xs text-[var(--text-muted)] leading-6">{cat.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Filterable Product Grid */}
      <section className="section-space bg-[var(--bg-main)]">
        <div className="shell space-y-8">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveCategory('ALL')}
              className={`px-4 py-2.5 rounded-full text-xs font-bold transition min-h-[40px] ${
                activeCategory === 'ALL'
                  ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                  : 'bg-[var(--bg-ash)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              }`}
            >
              {t.categories.allLabel}
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2.5 rounded-full text-xs font-bold transition min-h-[40px] ${
                  activeCategory === cat
                    ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                    : 'bg-[var(--bg-ash)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {error && <p className="rounded-xl border border-[#AB052D]/20 bg-[#AB052D]/5 px-4 py-3 text-sm text-[#AB052D]">{error}</p>}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 auto-rows-fr gap-7 items-stretch">
            {displayProducts.map((item) => (
              <article
                key={item.slug}
                className="reveal-card group rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] overflow-hidden flex flex-col justify-between h-full shadow-[0_10px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_18px_45px_rgba(0,0,0,0.08)] hover:border-[var(--accent)]/40 hover:-translate-y-1 transition-all duration-300"
              >
                <div>
                  <div className="relative aspect-[4/3] overflow-hidden bg-white border-b border-[var(--border-subtle)]">
                    <img
                      src={item.coverImage || item.gallery[0] || ''}
                      alt={item.title}
                      className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3.5 start-3.5 px-3 py-1 rounded-full text-xs font-bold bg-[var(--bg-ash)]/95 text-[var(--text-primary)] border border-[var(--border-subtle)] backdrop-blur-sm">
                      {item.category}
                    </span>
                  </div>

                  <div className="p-6 space-y-3">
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
                  <Link
                    href={`/products/${item.slug}/`}
                    className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-full text-xs font-bold bg-[var(--accent)] text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] transition min-h-[44px]"
                  >
                    <span>{t.products.viewDetailLabel}</span>
                    {isRtl ? (
                      <ArrowUpLeft className="w-4 h-4" />
                    ) : (
                      <ArrowUpRight className="w-4 h-4" />
                    )}
                  </Link>
                </div>
              </article>
            ))}
            {displayProducts.length === 0 && <p className="py-8 text-center text-sm text-slate-400">محصولی در این دسته‌بندی پیدا نشد.</p>}
          </div>
        </div>
      </section>
    </>
  );
}
