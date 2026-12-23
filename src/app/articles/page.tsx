'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft2 as ArrowUpLeft, ArrowRight2 as ArrowUpRight, RefreshCircle as LoaderCircle, SearchNormal1 as Search } from 'iconsax-react';
import { useSite } from '@/context/SiteContext';
import { PageHero } from '@/components/layout/PageHero';
import { BASE_PATH, withBasePath } from '@/lib/assets';
import { resolveArticleCategory, resolveArticleCover } from '@/lib/articleMedia';

type PublicArticle = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  publishedAt: string;
  date: string;
  category: string;
  tags: string[];
  coverImage: string;
};

export default function ArticlesPage() {
  const { lang, dir, t } = useSite();
  const isRtl = dir === 'rtl';
  const isFa = lang === 'fa';

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [articles, setArticles] = useState<PublicArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;
    setSearchQuery('');
    setLoading(true);

    const load = async () => {
      try {
        const response = await fetch(`${BASE_PATH}/api/public/articles?locale=${lang}`, { cache: 'no-store' });
        if (!response.ok) throw new Error('Public articles could not be loaded');
        const payload = await response.json();
        if (cancelled) return;
        const databaseItems = Array.isArray(payload.items) ? payload.items.map((item: any, index: number) => ({
          ...item,
          category: item.category || resolveArticleCategory(item, lang === 'fa'),
          coverImage: item.coverImage || resolveArticleCover(item, index),
          date: new Date(item.publishedAt).toLocaleDateString(lang === 'fa' ? 'fa-IR' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
        })) : [];
        setArticles(databaseItems);
        setError('');
      } catch {
        if (!cancelled) {
          setArticles([]);
          setError('');
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    void load();
    return () => { cancelled = true; };
  }, [lang]);

  const q = searchQuery.trim().toLowerCase();

  const filtered = articles.filter((post) => {
    const matchesQuery =
      !q ||
      post.title.toLowerCase().includes(q) ||
      post.excerpt.toLowerCase().includes(q) ||
      post.content.toLowerCase().includes(q);
    return matchesQuery;
  });

  const breadcrumbs = [
    { label: isFa ? 'صفحه اصلی' : 'Home', href: '/' },
    { label: isFa ? 'مقالات و اخبار' : 'Articles & News' },
  ];

  if (loading) {
    return (
      <>
        <PageHero
          image={t.blog.heroImage}
          eyebrow={t.blog.eyebrow}
          title={t.blog.title}
          subtitle={t.blog.subtitle}
          breadcrumbs={breadcrumbs}
        />
        <section className="section-space bg-[var(--bg-main)]">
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
      <PageHero
        image={t.blog.heroImage}
        eyebrow={t.blog.eyebrow}
        title={t.blog.title}
        subtitle={t.blog.subtitle}
        breadcrumbs={breadcrumbs}
      />

      <section className="section-space bg-[var(--bg-main)]">
        <div className="shell space-y-9">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="section-title section-title--sm">{t.blog.allCategoriesLabel}</h2>
            </div>
            <div className="relative w-full sm:w-96">
              <Search className="pointer-events-none absolute start-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" aria-hidden="true" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.blog.searchPlaceholder}
                aria-label={t.blog.searchPlaceholder}
                className="min-h-[48px] w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-ash)] py-3 pe-4 ps-11 text-xs outline-none transition focus:border-[var(--accent)] focus:bg-[var(--bg-surface)] sm:text-sm"
              />
            </div>
          </div>

          {error && (
            <p className="rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] px-4 py-3 text-sm text-[var(--accent)]">
              {error}
            </p>
          )}

          {filtered.length === 0 ? (
            <div className="space-y-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-ash)] p-10 text-center">
              <p className="text-sm leading-8 text-[var(--text-muted)]">{t.blog.emptySearch}</p>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="inline-flex min-h-[44px] items-center rounded-lg bg-[var(--accent)] px-5 py-2.5 text-xs font-bold text-[var(--accent-ink)] transition hover:bg-[var(--accent-hover)]"
              >
                {isFa ? 'پاک‌کردن جستجو' : 'Clear search'}
              </button>
            </div>
          ) : (
            <div className="grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((post) => (
                <Link
                  key={post.id}
                  href={`/articles/${post.slug || post.id}/`}
                  className="reveal-card group flex h-full cursor-pointer flex-col justify-between overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/50 hover:shadow-[var(--shadow-card-hover)]"
                >
                  <div>
                    <div className="aspect-[16/10] overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-ash)]">
                      <img
                        src={withBasePath(post.coverImage || '/images/blog-rotogravure.jpg')}
                        alt={post.title}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <div className="space-y-3 p-6 sm:p-7">
                      <div className="flex items-center justify-between gap-2 text-[11px] text-[var(--text-muted)]">
                        <span className="font-bold text-[var(--accent)]">{post.category}</span>
                        <span>{post.date}</span>
                      </div>
                      <h2 className="text-xl font-extrabold leading-relaxed transition-colors group-hover:text-[var(--accent)]">
                        {post.title}
                      </h2>
                      <p className="line-clamp-3 text-sm leading-7 text-[var(--text-muted)]">{post.excerpt}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between px-6 pb-6 pt-2 text-xs font-bold sm:px-7">
                    <span className="inline-flex items-center gap-1 text-[var(--accent)]">
                      {t.blog.readMore}
                      {isRtl ? <ArrowUpLeft className="h-3.5 w-3.5" aria-hidden="true" /> : <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />}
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
