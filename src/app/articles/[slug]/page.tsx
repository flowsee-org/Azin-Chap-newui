'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft, ArrowRight, Calendar as CalendarDays, Heart, User as UserRound } from 'iconsax-react';
import { useSite } from '@/context/SiteContext';
import { PageHero } from '@/components/layout/PageHero';
import { BASE_PATH, withBasePath } from '@/lib/assets';
import { sanitizeArticleHtml } from '@/lib/article-html';
import { resolveArticleCategory, resolveArticleCover } from '@/lib/articleMedia';
import { LoadingDots } from '@/components/shared/LoadingDots';
import { ElasticCounter } from '@/components/shared/ElasticCounter';

export default function ArticleDetailPage() {
  const params = useParams<{ slug: string }>();
  const { lang, dir, t, buttonUrl } = useSite();
  const [databaseArticle, setDatabaseArticle] = useState<any | null>(null);
  const [articleResolved, setArticleResolved] = useState(false);
  const [likeCount, setLikeCount] = useState(0);
  const [likeCountLoaded, setLikeCountLoaded] = useState(false);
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

  const legacyArticle = t.blog.items.find((item) => (((item as any).slug || item.id) === params.slug) || item.id === params.slug);
  const article = databaseArticle || legacyArticle;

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
        <article className="shell max-w-4xl space-y-8">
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
              dangerouslySetInnerHTML={{ __html: sanitizeArticleHtml(article.content || '') }}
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
      </section>
    </div>
  );
}
