'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft, ArrowRight, Calendar as CalendarDays, User as UserRound } from 'iconsax-react';
import { useSite } from '@/context/SiteContext';
import { PageHero } from '@/components/layout/PageHero';
import { BASE_PATH, withBasePath } from '@/lib/assets';
import { sanitizeArticleHtml } from '@/lib/article-html';
import { resolveArticleCategory, resolveArticleCover } from '@/lib/articleMedia';

export default function ArticleDetailPage() {
  const params = useParams<{ slug: string }>();
  const { lang, dir, t, buttonUrl } = useSite();
  const [databaseArticle, setDatabaseArticle] = useState<any | null>(null);
  const [articleResolved, setArticleResolved] = useState(false);
  const isFa = lang === 'fa';
  const isRtl = dir === 'rtl';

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
        <div className="shell grid min-h-64 place-items-center">
          <span className="text-sm text-[var(--text-muted)]">
            {isFa ? 'در حال دریافت مقاله...' : 'Loading article...'}
          </span>
        </div>
      </section>
    );
  }

  if (!article) {
    return (
      <section className="section-space">
        <div className="shell flex min-h-[40vh] flex-col items-center justify-center text-center">
          <div className="section-eyebrow">{t.blog.eyebrow}</div>
          <h1 className="mt-4 text-2xl font-black text-[var(--text-primary)] sm:text-3xl">
            {isFa ? 'مقاله پیدا نشد' : 'Article not found'}
          </h1>
          <Link
            href={buttonUrl('articleBack', '/articles/')}
            className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[var(--accent)] px-5 py-2.5 text-sm font-bold text-[var(--accent-ink)] transition hover:bg-[var(--accent-hover)]"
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
    <>
      <PageHero
        image={t.blog.heroImage}
        eyebrow={resolvedCategory || t.blog.eyebrow}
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
            <div className="overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-ash)] shadow-[var(--shadow-card)]">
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

          <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-card)] sm:p-10">
            <div
              className="article-rich-content min-w-0 break-words text-sm leading-9 sm:text-base"
              dangerouslySetInnerHTML={{ __html: sanitizeArticleHtml(article.content || '') }}
            />
          </div>

          {tags.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 border-t border-[var(--border-subtle)] pt-6">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-ash)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-muted)]"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-6">
            <Link
              href={buttonUrl('articleBack', '/articles/')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-3 text-sm font-bold text-[var(--text-primary)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              {isRtl ? <ArrowRight className="h-4 w-4" aria-hidden="true" /> : <ArrowLeft className="h-4 w-4" aria-hidden="true" />}
              <span>{isFa ? 'بازگشت به مقالات' : 'Back to articles'}</span>
            </Link>
            <Link
              href="/contact/"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[var(--accent)] px-5 py-3 text-sm font-bold text-[var(--accent-ink)] transition hover:bg-[var(--accent-hover)]"
            >
              <span>{t.quoteCta}</span>
            </Link>
          </div>
        </article>
      </section>
    </>
  );
}
