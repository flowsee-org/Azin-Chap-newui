'use client';

import React, { useEffect, useState } from 'react';
import { RefreshCircle as LoaderCircle, SearchNormal1 as Search } from 'iconsax-react';
import { useSite } from '@/context/SiteContext';
import { PageHero } from '@/components/layout/PageHero';
import { SectionHead } from '@/components/shared/SectionHead';
import { ArticleCard } from '@/components/shared/ArticleCard';
import { BASE_PATH } from '@/lib/assets';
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
  featured?: boolean;
};

export default function ArticlesPage() {
  const { lang, dir, t } = useSite();
  const isRtl = dir === 'rtl';
  const isFa = lang === 'fa';

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [articles, setArticles] = useState<PublicArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setSearchQuery('');
    setLoading(true);
    setError('');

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
          setError(
            lang === 'fa'
              ? 'دریافت مقالات انجام نشد. اتصال اینترنت را بررسی کنید و دوباره تلاش کنید.'
              : 'Could not load articles. Check your connection and try again.',
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    void load();
    return () => { cancelled = true; };
  }, [lang, reloadKey]);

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
        title={t.blog.title}
        subtitle={t.blog.subtitle}
        breadcrumbs={breadcrumbs}
      />

      <section className="section-space bg-[var(--bg-main)]">
        <div className="shell space-y-9">
          <SectionHead
            title={t.blog.allCategoriesLabel}
            small
            action={
              <div className="relative w-full sm:w-96">
                <Search className="pointer-events-none absolute start-4 top-1/2 z-10 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" aria-hidden="true" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t.blog.searchPlaceholder}
                  aria-label={t.blog.searchPlaceholder}
                  className="ds-field ds-field--search min-h-[44px] py-2.5 text-xs sm:text-sm"
                />
              </div>
            }
            className="mb-8"
          />

          {error ? (
            <div role="alert" className="ds-alert space-y-4 p-8 text-center">
              <p className="text-sm font-semibold leading-8">{error}</p>
              <button
                type="button"
                onClick={() => setReloadKey((value) => value + 1)}
                className="ds-btn ds-btn--primary"
              >
                {isFa ? 'تلاش دوباره' : 'Try again'}
              </button>
            </div>
          ) : articles.length === 0 ? (
            <div className="ds-empty p-10">
              <p>
                {isFa ? 'هنوز مقاله‌ای منتشر نشده است.' : 'No articles have been published yet.'}
              </p>
            </div>
          ) : filtered.length === 0 ? (
            <div className="ds-empty space-y-4 p-10">
              <p>{t.blog.emptySearch}</p>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="ds-btn ds-btn--primary"
              >
                {isFa ? 'پاک‌کردن جست‌وجو' : 'Clear search'}
              </button>
            </div>
          ) : (
            <div className="grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((post, index) => (
                <ArticleCard
                  key={post.id}
                  index={index}
                  article={{
                    id: post.id,
                    slug: post.slug,
                    title: post.title,
                    excerpt: post.excerpt,
                    category: post.category,
                    date: post.date,
                    coverImage: post.coverImage,
                    featured: post.featured,
                  }}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
