'use client';

import React, { useEffect, useState } from 'react';
import { useSite } from '@/context/SiteContext';
import { PageHero } from '@/components/layout/PageHero';
import { SectionHead } from '@/components/shared/SectionHead';
import { ArticleCard } from '@/components/shared/ArticleCard';
import { FilterSidebar } from '@/components/shared/FilterSidebar';
import { LoadingDots } from '@/components/shared/LoadingDots';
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
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [selectedTag, setSelectedTag] = useState<string>('');
  const [featuredOnly, setFeaturedOnly] = useState(false);
  const [articles, setArticles] = useState<PublicArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(false);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  // Articles are ordered server-side (featured, then priority, then date).
  // Only one page is fetched at a time; the extra probe item tells us
  // whether a next page exists without a separate count request.
  const PAGE_SIZE = 9;

  const mapArticle = (item: any, index: number): PublicArticle => ({
    ...item,
    category: item.category || resolveArticleCategory(item, lang === 'fa'),
    coverImage: item.coverImage || resolveArticleCover(item, index),
    date: new Date(item.publishedAt).toLocaleDateString(lang === 'fa' ? 'fa-IR' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
  });

  useEffect(() => {
    let cancelled = false;
    setSearchQuery('');
    setSelectedCategory('');
    setSelectedTag('');
    setFeaturedOnly(false);
    setLoading(true);
    setError('');

    const load = async () => {
      try {
        const response = await fetch(`${BASE_PATH}/api/public/articles?locale=${lang}&limit=${PAGE_SIZE + 1}&offset=0`, { cache: 'no-store' });
        if (!response.ok) throw new Error('Public articles could not be loaded');
        const payload = await response.json();
        if (cancelled) return;
        const databaseItems = Array.isArray(payload.items) ? payload.items.map(mapArticle) : [];
        setArticles(databaseItems.slice(0, PAGE_SIZE));
        setHasMore(databaseItems.length > PAGE_SIZE);
        setError('');
      } catch {
        if (!cancelled) {
          setArticles([]);
          setHasMore(false);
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang, reloadKey]);

  const loadMore = async () => {
    if (loadingMore || !hasMore) return;
    setLoadingMore(true);
    try {
      const response = await fetch(`${BASE_PATH}/api/public/articles?locale=${lang}&limit=${PAGE_SIZE + 1}&offset=${articles.length}`, { cache: 'no-store' });
      if (!response.ok) throw new Error('Public articles could not be loaded');
      const payload = await response.json();
      const fetched: PublicArticle[] = Array.isArray(payload.items) ? payload.items.map(mapArticle) : [];
      const known = new Set(articles.map((post) => post.id || post.slug));
      const fresh = fetched.filter((post) => !known.has(post.id || post.slug));
      setArticles((prev) => [...prev, ...fresh.slice(0, PAGE_SIZE)]);
      // Old servers without offset support return the first page again;
      // the dedupe above then yields nothing new and paging stops.
      setHasMore(fetched.length > PAGE_SIZE && fresh.length > 0);
    } catch {
      // Keep already-loaded articles visible; the button stays available.
    } finally {
      setLoadingMore(false);
    }
  };

  const q = searchQuery.trim().toLowerCase();

  // Sidebar filter options are derived from the loaded articles (the public
  // API has no category/tag facets), so counts always match the result list.
  const countBy = (values: string[]) => {
    const counts = new Map<string, number>();
    values.forEach((value) => {
      if (value) counts.set(value, (counts.get(value) || 0) + 1);
    });
    return [...counts.entries()]
      .sort((a, b) => b[1] - a[1])
      .map(([value, count]) => ({ value, label: value, count }));
  };
  const categoryOptions = countBy(articles.map((post) => post.category));
  const tagOptions = countBy(articles.flatMap((post) => post.tags || []));

  const hasActiveFilters =
    q !== '' || selectedCategory !== '' || selectedTag !== '' || featuredOnly;
  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('');
    setSelectedTag('');
    setFeaturedOnly(false);
  };

  const filtered = articles.filter((post) => {
    const matchesQuery =
      !q ||
      post.title.toLowerCase().includes(q) ||
      post.excerpt.toLowerCase().includes(q) ||
      post.content.toLowerCase().includes(q);
    const matchesCategory = !selectedCategory || post.category === selectedCategory;
    const matchesTag = !selectedTag || (post.tags || []).includes(selectedTag);
    const matchesFeatured = !featuredOnly || post.featured;
    return matchesQuery && matchesCategory && matchesTag && matchesFeatured;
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
            <div className="flex min-h-64 flex-col items-center justify-center gap-4">
              <LoadingDots size="lg" label={isFa ? 'در حال بارگذاری مقالات…' : 'Loading articles…'} />
              <span className="text-sm text-[var(--text-muted)]" aria-hidden="true">
                {isFa ? 'در حال بارگذاری مقالات…' : 'Loading articles…'}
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
        image={t.blog.heroImage}
        title={t.blog.title}
        subtitle={t.blog.subtitle}
        breadcrumbs={breadcrumbs}
      />

      <section className="content-enter section-space bg-[var(--bg-main)]">
        <div className="shell">
          <SectionHead title={t.blog.allCategoriesLabel} small className="mb-8" />

          <div className="grid items-start gap-8 lg:grid-cols-[300px_minmax(0,1fr)]">
            <FilterSidebar
              title={isFa ? 'فیلترها' : 'Filters'}
              searchLabel={t.blog.searchPlaceholder}
              searchPlaceholder={t.blog.searchPlaceholder}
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
                <span>{isFa ? 'فقط مقالات ویژه' : 'Featured articles only'}</span>
              </label>

              {tagOptions.length > 0 ? (
                <div className="mt-6">
                  <h3 className="text-sm font-extrabold text-[var(--text-primary)]">
                    {isFa ? 'برچسب‌ها' : 'Tags'}
                  </h3>
                  <div className="mt-2.5 flex flex-wrap gap-1.5" role="group" aria-label={isFa ? 'برچسب‌ها' : 'Tags'}>
                    {tagOptions.map((tag) => {
                      const active = selectedTag === tag.value;
                      return (
                        <button
                          key={tag.value}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setSelectedTag(active ? '' : tag.value)}
                          className={`rounded-full border px-3 py-1.5 text-xs font-bold transition-colors ${
                            active
                              ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                              : 'border-[var(--border-subtle)] text-[var(--text-muted)] hover:border-[var(--accent-border)] hover:text-[var(--accent)]'
                          }`}
                        >
                          {tag.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : null}
            </FilterSidebar>

            <div className="min-w-0">
              {articles.length > 0 && !error ? (
                <p className="mb-5 text-sm text-[var(--text-muted)]" role="status">
                  {isFa
                    ? `${filtered.length.toLocaleString('fa-IR')} مقاله از ${articles.length.toLocaleString('fa-IR')} مقالهٔ بارگذاری‌شده`
                    : `${filtered.length} of ${articles.length} loaded articles`}
                </p>
              ) : null}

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
                  <button type="button" onClick={clearFilters} className="ds-btn ds-btn--primary">
                    {isFa ? 'پاک‌کردن فیلترها' : 'Clear filters'}
                  </button>
                </div>
              ) : (
                <div className="grid items-stretch gap-6 sm:grid-cols-2 xl:grid-cols-3">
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

              {hasMore && !error && (
                <div className="flex justify-center pt-8">
                  <button
                    type="button"
                    onClick={() => void loadMore()}
                    disabled={loadingMore}
                    aria-busy={loadingMore}
                    className="ds-btn ds-btn--secondary"
                  >
                    {loadingMore ? <LoadingDots size="sm" label={isFa ? 'در حال بارگذاری…' : 'Loading…'} /> : null}
                    <span>{isFa ? 'بارگذاری مقالات بیشتر' : 'Load more articles'}</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
