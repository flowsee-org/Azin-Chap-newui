'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowUpLeft, ArrowUpRight, LoaderCircle, Search } from 'lucide-react';
import { useSite } from '@/context/SiteContext';
import { PageHero } from '@/components/layout/PageHero';
import { BASE_PATH, withBasePath } from '@/lib/assets';

type PublicArticle = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  publishedAt: string;
  readTimeMinutes: number;
  readTime: string;
  date: string;
  category: string;
  tags: string[];
  coverImage: string;
};

const loc = (v: any, lang: string) =>
  typeof v === 'object' && v !== null ? (v[lang] || v.fa || '') : String(v || '');

export default function ArticlesPage() {
  const { lang, dir, t } = useSite();
  const isRtl = dir === 'rtl';

  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [articles, setArticles] = useState<PublicArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;
    setSelectedCategory('ALL');
    setSearchQuery('');
    setLoading(true);

    const legacyItems = (t.blog.items || []).map((item: any) => ({
      id: item.id,
      slug: item.slug || item.id,
      title: loc(item.title, lang),
      excerpt: loc(item.excerpt, lang),
      content: loc(item.content, lang),
      author: loc(item.author, lang) || 'آذین چاپ',
      publishedAt: item.publishedAt || item.createdAt || new Date().toISOString(),
      readTimeMinutes: item.readingMinutes ?? 3,
      readTime: `${item.readingMinutes ?? 3} دقیقه`,
      date: new Date(item.publishedAt || item.createdAt || Date.now()).toLocaleDateString(lang === 'fa' ? 'fa-IR' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
      category: loc(item.category, lang) || 'مقالات',
      tags: Array.isArray(item.tags) ? item.tags : [],
      coverImage: item.coverImage || item.image || item.cover?.publicUrl || '',
    }));

    const load = async () => {
      try {
        const response = await fetch(`${BASE_PATH}/api/public/articles?locale=${lang}`, { cache: 'no-store' });
        if (!response.ok) throw new Error('Public articles could not be loaded');
        const payload = await response.json();
        if (cancelled) return;
        const databaseItems = Array.isArray(payload.items) ? payload.items.map((item: any) => ({
          ...item,
          readTime: `${item.readTimeMinutes ?? 3} دقیقه`,
          date: new Date(item.publishedAt).toLocaleDateString(lang === 'fa' ? 'fa-IR' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
        })) : [];
        const databaseSlugs = new Set(databaseItems.map((item: any) => item.slug || item.id));
        const legacyOnly = legacyItems.filter((item: any) => !databaseSlugs.has(item.slug || item.id));
        setArticles([...databaseItems, ...legacyOnly]);
        setError('');
      } catch {
        if (!cancelled) {
          setArticles(legacyItems);
          setError('');
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    void load();
    return () => { cancelled = true; };
  }, [lang, t.blog.items]);

  const categories = Array.from(new Set(articles.map((a) => a.category).filter(Boolean)));
  const q = searchQuery.trim().toLowerCase();

  const filtered = articles.filter((post) => {
    const matchesCat = selectedCategory === 'ALL' || post.category === selectedCategory;
    const matchesQuery =
      !q ||
      post.title.toLowerCase().includes(q) ||
      post.excerpt.toLowerCase().includes(q) ||
      post.content.toLowerCase().includes(q) ||
      post.category.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  if (loading) {
    return (
      <>
        <PageHero
        image={t.blog.heroImage}
          eyebrow={t.blog.eyebrow}
          title={lang === 'fa' ? 'مقالات تخصصی و اخبار صنعت بسته‌بندی' : 'Technical Articles & Packaging News'}
          subtitle={t.blog.subtitle}
          breadcrumbs={[
            { label: lang === 'fa' ? 'صفحه اصلی' : 'Home', href: '/' },
            { label: lang === 'fa' ? 'مقالات و اخبار' : 'Articles & News' },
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
        image={t.blog.heroImage}
        eyebrow={t.blog.eyebrow}
        title={lang === 'fa' ? 'مقالات تخصصی و اخبار صنعت بسته‌بندی' : 'Technical Articles & Packaging News'}
        subtitle={t.blog.subtitle}
        breadcrumbs={[
          { label: lang === 'fa' ? 'صفحه اصلی' : 'Home', href: '/' },
          { label: lang === 'fa' ? 'مقالات و اخبار' : 'Articles & News' },
        ]}
      />

      <section className="section-space bg-[var(--bg-main)]">
        <div className="shell space-y-10">
          {/* Search & Category Filter */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSelectedCategory('ALL')}
                className={`px-4 py-2.5 rounded-full text-xs font-bold transition min-h-[40px] ${
                  selectedCategory === 'ALL'
                    ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                    : 'bg-[var(--bg-ash)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                {t.blog.allCategoriesLabel}
              </button>
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2.5 rounded-full text-xs font-bold transition min-h-[40px] ${
                    selectedCategory === cat
                      ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                      : 'bg-[var(--bg-ash)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-80">
              <Search className="w-4 h-4 text-[var(--text-muted)] absolute top-1/2 -translate-y-1/2 start-4 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.blog.searchPlaceholder}
                aria-label={t.blog.searchPlaceholder}
                className="w-full rounded-full bg-[var(--bg-ash)] ps-10 pe-4 py-3 text-xs sm:text-sm outline-none focus:ring-2 focus:ring-[var(--accent)] transition"
              />
            </div>
          </div>

          {error && <p className="rounded-xl border border-[#AB052D]/20 bg-[#AB052D]/5 px-4 py-3 text-sm text-[#AB052D]">{error}</p>}

          {filtered.length === 0 ? (
            <div className="rounded-3xl bg-[var(--bg-ash)] p-10 text-center space-y-4">
              <p className="text-sm text-[var(--text-muted)]">{t.blog.emptySearch}</p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('ALL');
                  setSearchQuery('');
                }}
                className="px-5 py-2.5 rounded-full text-xs font-bold bg-[var(--accent)] text-[var(--accent-ink)]"
              >
                {t.blog.allCategoriesLabel}
              </button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7 items-stretch">
              {filtered.map((post) => (
                <Link
                  key={post.id}
                  href={`/articles/${post.slug || post.id}/`}
                  className="reveal-card group cursor-pointer rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] overflow-hidden flex flex-col justify-between h-full shadow-[0_8px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_18px_45px_rgba(171,5,45,0.08)] hover:border-[var(--accent)]/40 hover:-translate-y-1 transition-all duration-300"
                >
                  <div>
                    <div className="h-60 overflow-hidden">
                      <img
                        src={post.coverImage ? withBasePath(post.coverImage) : ''}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <div className="p-7 space-y-3">
                      <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
                        <span className="font-bold text-[var(--accent)]">{post.category}</span>
                        <span>{post.readTime}</span>
                      </div>
                      <h2 className="text-xl font-extrabold leading-snug group-hover:text-[var(--accent)] transition-colors">
                        {post.title}
                      </h2>
                      <p className="text-sm text-[var(--text-muted)] leading-7">{post.excerpt}</p>
                    </div>
                  </div>
                  <div className="px-7 pb-6 pt-2 flex items-center justify-between text-xs font-bold">
                    <span className="text-[var(--text-muted)] font-normal">{post.date}</span>
                    <span className="inline-flex items-center gap-1 text-[var(--accent)]">
                      {t.blog.readMore}
                      {isRtl ? (
                        <ArrowUpLeft className="w-3.5 h-3.5" />
                      ) : (
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      )}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

    </>
  );
}
