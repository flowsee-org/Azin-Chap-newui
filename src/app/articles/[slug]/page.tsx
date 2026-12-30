'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft, ArrowRight, Calendar as CalendarDays, Heart, User as UserRound } from 'iconsax-react';
import { useSite } from '@/context/SiteContext';
import { PageHero } from '@/components/layout/PageHero';
import { BASE_PATH, withBasePath } from '@/lib/assets';
import { prepareArticleBody } from '@/lib/article-toc';
import { resolveArticleCategory, resolveArticleCover } from '@/lib/articleMedia';
import { LoadingDots } from '@/components/shared/LoadingDots';
import { ElasticCounter } from '@/components/shared/ElasticCounter';
import {
  ArticleSidebar,
  type ArticleSidebarRelatedItem,
} from '@/components/shared/ArticleSidebar';

type RelatedCandidate = ArticleSidebarRelatedItem & { tags?: string[] };

export default function ArticleDetailPage() {
  const params = useParams<{ slug: string }>();
  const { lang, dir, t, buttonUrl } = useSite();
  const [databaseArticle, setDatabaseArticle] = useState<any | null>(null);
  const [articleResolved, setArticleResolved] = useState(false);
  const [likeCount, setLikeCount] = useState(0);
  const [likeCountLoaded, setLikeCountLoaded] = useState(false);
  const [relatedPool, setRelatedPool] = useState<RelatedCandidate[]>([]);
  const isFa = lang === 'fa';
  const isRtl = dir === 'rtl';

  useEffect(() => {
    let stored = 0;
    try {
      const parsed = Number(window.localStorage.getItem(`azin-article-likes:${params.slug}`) || '0');
      if (Number.isFinite(parsed) && parsed > 0) stored = Math.floor(parsed);
    } catch {
      // Storage can be unavailable in private mode; the counter still works for this visit.
    }
    setLikeCount(stored);
    setLikeCountLoaded(true);
  }, [params.slug]);

  const handleLikeChange = (next: number) => {
    setLikeCount(next);
    try {
      window.localStorage.setItem(`azin-article-likes:${params.slug}`, String(next));
    } catch {
      // Ignore storage failures; keep the in-memory count.
    }
  };

  const formatLikeCount = (count: number) =>
    new Intl.NumberFormat(isFa ? 'fa-IR' : 'en-US').format(count);

  useEffect(() => {
    let cancelled = false;
    setDatabaseArticle(null);
    setArticleResolved(false);
    const load = async () => {
      try {
        const response = await fetch(`${BASE_PATH}/api/public/articles/${encodeURIComponent(params.slug)}?locale=${lang}`, { cache: 'no-store' });
        if (response.ok) {
          const payload = await response.json();
          if (!cancelled) setDatabaseArticle(payload.item || null);
        }
      } catch {
        // Keep the legacy JSON-backed article available as a fallback.
      } finally {
        if (!cancelled) setArticleResolved(true);
      }
    };
    void load();
    return () => { cancelled = true; };
  }, [params.slug, lang]);

  useEffect(() => {
    if (!databaseArticle) return;
    const previousTitle = document.title;
    let descriptionTag = document.querySelector('meta[name="description"]') as HTMLMetaElement | null;
    const createdDescriptionTag = !descriptionTag;
    if (!descriptionTag) {
      descriptionTag = document.createElement('meta');
      descriptionTag.name = 'description';
      document.head.appendChild(descriptionTag);
    }
    const previousDescription = descriptionTag.content;
    document.title = databaseArticle.metaTitle || databaseArticle.title || previousTitle;
    descriptionTag.content = databaseArticle.metaDescription || databaseArticle.excerpt || '';
    return () => {
      document.title = previousTitle;
      if (descriptionTag) {
        if (createdDescriptionTag) descriptionTag.remove();
        else descriptionTag.content = previousDescription;
      }
    };
  }, [databaseArticle]);

  useEffect(() => {
    let cancelled = false;
    setRelatedPool([]);
    fetch(`${BASE_PATH}/api/public/articles?locale=${lang}&limit=8`, { cache: 'no-store' })
      .then(async (response) => {
        if (!response.ok) throw new Error('Articles unavailable');
        return response.json();
      })
      .then((payload) => {
        if (cancelled) return;
        const items = Array.isArray(payload.items) ? payload.items : [];
        setRelatedPool(
          items.map((item: any, index: number) => ({
            id: item.id,
            slug: item.slug,
            title: item.title,
            category: item.category || resolveArticleCategory(item, isFa),
            date: item.publishedAt
              ? new Date(item.publishedAt).toLocaleDateString(isFa ? 'fa-IR' : 'en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })
              : item.date || '',
            coverImage: item.coverImage || resolveArticleCover(item, index),
            tags: Array.isArray(item.tags) ? item.tags : [],
          })),
        );
      })
      .catch(() => {
        if (!cancelled) setRelatedPool([]);
      });
    return () => {
      cancelled = true;
    };
  }, [lang, isFa]);

  const legacyArticle = t.blog.items.find((item) => (((item as any).slug || item.id) === params.slug) || item.id === params.slug);
  const article = databaseArticle || legacyArticle;

  const articleContent = typeof (article as any)?.content === 'string' ? ((article as any).content as string) : '';
  const { html: articleHtml, toc } = useMemo(
    () => prepareArticleBody(articleContent),
    [articleContent],
  );

  if (!article && !articleResolved) {
    return (
      <section className="section-space">
        <div className="shell flex min-h-64 flex-col items-center justify-center gap-4">
          <LoadingDots size="lg" label={isFa ? 'در حال دریافت مقاله…' : 'Loading article...'} />
          <span className="text-sm text-[var(--text-muted)]" aria-hidden="true">
            {isFa ? 'در حال دریافت مقاله…' : 'Loading article...'}
          </span>
        </div>
      </section>
    );
  }

  if (!article) {
    return (
      <section className="section-space">
        <div className="shell flex min-h-[40vh] flex-col items-center justify-center text-center">
          <h1 className="mt-4 text-2xl font-black text-[var(--text-primary)] sm:text-3xl">
            {isFa ? 'مقاله پیدا نشد' : 'Article not found'}
          </h1>
          <Link
            href={buttonUrl('articleBack', '/articles/')}
            className="ds-btn ds-btn--primary mt-6"
          >
            {isRtl ? <ArrowRight className="h-4 w-4" aria-hidden="true" /> : <ArrowLeft className="h-4 w-4" aria-hidden="true" />}
            <span>{isFa ? 'بازگشت به مقالات' : 'Back to articles'}</span>
          </Link>
        </div>
      </section>
    );
  }

  const mediaInput = {
    slug: String(params.slug || ''),
    title: article.title,
    category: (article as any).category,
  };
  const image = (article as any).image || (article as any).coverImage || resolveArticleCover(mediaInput, 0);
  const resolvedCategory = (article as any).category || resolveArticleCategory(mediaInput, isFa);
  const articleDate = (article as any).date || ((article as any).publishedAt ? new Date((article as any).publishedAt).toLocaleDateString(isFa ? 'fa-IR' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric' }) : '');
  const author = (article as any).author;
  const tags: string[] = Array.isArray((article as any).tags) ? (article as any).tags : [];
  const readTimeMinutes = Number((article as any).readTimeMinutes);
  const wordCount = articleHtml
    .replace(/<[^>]*>/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  const computedReadMinutes = Math.max(1, Math.round(wordCount / 180));
  const readTime =
    (article as any).readTime ||
    (Number.isFinite(readTimeMinutes) && readTimeMinutes > 0
      ? `${readTimeMinutes.toLocaleString(isFa ? 'fa-IR' : 'en-US')} ${isFa ? 'دقیقه مطالعه' : 'min read'}`
      : wordCount > 0
        ? `${computedReadMinutes.toLocaleString(isFa ? 'fa-IR' : 'en-US')} ${isFa ? 'دقیقه مطالعه' : 'min read'}`
        : '');

  const currentKeys = [
    params.slug,
    (article as any).slug,
    (article as any).id,
  ].filter((value): value is string => typeof value === 'string' && value.length > 0);

  const fallbackPool: RelatedCandidate[] = t.blog.items.map((item) => ({
    id: item.id,
    slug: (item as any).slug || item.id,
    title: item.title,
    category: item.category,
    date: item.date,
    coverImage: item.image,
  }));
  const pool: RelatedCandidate[] = relatedPool.length > 0 ? relatedPool : fallbackPool;
  const related = pool
    .filter((item) => {
      const keys = [item.slug, item.id].filter((value): value is string => Boolean(value));
      return keys.length > 0 && !keys.some((key) => currentKeys.includes(key));
    })
    .map((item, index) => {
      let score = 0;
      if (resolvedCategory && item.category === resolvedCategory) score += 3;
      if (tags.length > 0 && item.tags?.length) {
        score += item.tags.filter((tag) => tags.includes(tag)).length * 2;
      }
      return { item, score, index };
    })
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .slice(0, 4)
    .map(({ item }) => item);

  return (
    <div className="content-enter">
      <PageHero
        image={t.blog.heroImage}
        title={article.title}
        subtitle={article.excerpt}
        breadcrumbs={[
          { label: isFa ? 'صفحه اصلی' : 'Home', href: '/' },
          { label: isFa ? 'مقالات و اخبار' : 'Articles & News', href: '/articles/' },
          { label: article.title },
        ]}
      />

      <section className="section-space bg-[var(--bg-main)]">
        <div className="shell grid items-start gap-8 lg:grid-cols-[300px_minmax(0,1fr)]">
          <ArticleSidebar
            category={resolvedCategory}
            date={articleDate}
            author={author}
            readTime={readTime}
            toc={toc}
            related={related}
          />

          <article className="order-1 min-w-0 space-y-8 lg:order-2">
            {image && (
            <div className="ds-media-frame shadow-[var(--shadow-card)]">
              <img
                src={withBasePath(image)}
                alt={article.title}
                className="max-h-[560px] w-full object-cover"
                decoding="async"
              />
            </div>
          )}

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[var(--text-muted)]">
            {articleDate && (
              <span className="inline-flex items-center gap-2">
                <CalendarDays className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                {articleDate}
              </span>
            )}
            {author && (
              <span className="inline-flex items-center gap-2">
                <UserRound className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                {isFa ? 'نویسنده:' : 'By:'} {author}
              </span>
            )}
          </div>

          <div className="ds-card ds-card--panel p-6 sm:p-10">
            <div
              className="article-rich-content min-w-0 break-words text-sm leading-9 sm:text-base"
              dangerouslySetInnerHTML={{ __html: articleHtml }}
            />
          </div>

          {tags.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 border-t border-[var(--border-subtle)] pt-6">
              {tags.map((tag) => (
                <span key={tag} className="ds-badge ds-badge--muted">
                  {tag}
                </span>
              ))}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-6">
            <span className="text-sm font-bold text-[var(--text-primary)]">
              {isFa ? 'این مقاله را پسندیدید؟' : 'Did you like this article?'}
            </span>
            <ElasticCounter
              key={likeCountLoaded ? `likes-${params.slug}` : `likes-${params.slug}-boot`}
              initialValue={likeCount}
              formatValue={formatLikeCount}
              onChange={handleLikeChange}
              ariaLabel={isFa ? 'پسندیدن این مقاله' : 'Like this article'}
              icon={<Heart aria-hidden="true" />}
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-6">
            <Link
              href={buttonUrl('articleBack', '/articles/')}
              className="ds-btn ds-btn--secondary"
            >
              {isRtl ? <ArrowRight className="h-4 w-4" aria-hidden="true" /> : <ArrowLeft className="h-4 w-4" aria-hidden="true" />}
              <span>{isFa ? 'بازگشت به مقالات' : 'Back to articles'}</span>
            </Link>
            <Link href="/contact/" className="ds-btn ds-btn--primary">
              <span>{t.quoteCta}</span>
            </Link>
          </div>
          </article>
        </div>
      </section>
    </div>
  );
}
