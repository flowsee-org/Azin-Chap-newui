'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft2 as ArrowUpLeft,
  ArrowRight2 as ArrowUpRight,
  Calendar as CalendarDays,
  Clock,
  DocumentText,
  User as UserRound,
} from 'iconsax-react';
import { useSite } from '@/context/SiteContext';
import { withBasePath } from '@/lib/assets';
import { resolveArticleCover } from '@/lib/articleMedia';
import type { ArticleTocItem } from '@/lib/article-toc';

export interface ArticleSidebarRelatedItem {
  id?: string;
  slug?: string;
  title: string;
  category?: string;
  date?: string;
  coverImage?: string;
}

type ArticleSidebarProps = {
  category?: string;
  date?: string;
  author?: string;
  readTime?: string;
  toc: ArticleTocItem[];
  related: ArticleSidebarRelatedItem[];
};

/**
 * Sticky reading rail for the article detail page: article meta, table of
 * contents, quote CTA and related articles. On narrow screens it stacks below
 * the article body as regular cards.
 */
export function ArticleSidebar({
  category,
  date,
  author,
  readTime,
  toc,
  related,
}: ArticleSidebarProps) {
  const { lang, dir, t, buttonUrl } = useSite();
  const isFa = lang === 'fa';
  const isRtl = dir === 'rtl';
  const [activeId, setActiveId] = useState('');

  const tocKey = toc.map((item) => item.id).join('|');

  useEffect(() => {
    if (toc.length === 0) return;
    const headings = toc
      .map((item) => document.getElementById(item.id))
      .filter((element): element is HTMLElement => Boolean(element));
    if (headings.length === 0) return;

    setActiveId(headings[0].id);
    if (!('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActiveId(visible[0].target.id);
      },
      { rootMargin: '-96px 0px -62% 0px', threshold: 0 },
    );
    headings.forEach((heading) => observer.observe(heading));
    return () => observer.disconnect();
    // tocKey identifies the same heading set even when the array identity changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tocKey]);

  const infoRows: { label: string; value: string; icon: React.ReactNode }[] = [];
  if (category) {
    infoRows.push({
      label: isFa ? 'دسته‌بندی' : 'Category',
      value: category,
      icon: <DocumentText className="h-4 w-4" aria-hidden="true" />,
    });
  }
  if (date) {
    infoRows.push({
      label: isFa ? 'تاریخ انتشار' : 'Published',
      value: date,
      icon: <CalendarDays className="h-4 w-4" aria-hidden="true" />,
    });
  }
  if (author) {
    infoRows.push({
      label: isFa ? 'نویسنده' : 'Author',
      value: author,
      icon: <UserRound className="h-4 w-4" aria-hidden="true" />,
    });
  }
  if (readTime) {
    infoRows.push({
      label: isFa ? 'زمان مطالعه' : 'Reading time',
      value: readTime,
      icon: <Clock className="h-4 w-4" aria-hidden="true" />,
    });
  }

  const activeTocId = activeId || toc[0]?.id || '';
  const arrowIcon = isRtl ? (
    <ArrowUpLeft className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
  ) : (
    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
  );

  return (
    <aside
      aria-label={isFa ? 'اطلاعات و ابزارهای مقاله' : 'Article information and tools'}
      className="no-scrollbar order-2 flex flex-col gap-5 lg:sticky lg:top-24 lg:order-1 lg:max-h-[calc(100vh-7rem)] lg:self-start lg:overflow-y-auto lg:overscroll-contain lg:pe-1"
    >
      {infoRows.length > 0 && (
        <section className="ds-card p-5 sm:p-6" aria-labelledby="article-info-title">
          <h2 id="article-info-title" className="text-base font-extrabold text-[var(--text-primary)]">
            {isFa ? 'درباره این مقاله' : 'About this article'}
          </h2>
          <dl className="mt-4 space-y-3">
            {infoRows.map((row) => (
              <div key={row.label} className="flex items-start gap-2.5">
                <span className="mt-0.5 shrink-0 text-[var(--accent)]">{row.icon}</span>
                <div className="min-w-0">
                  <dt className="text-[11px] leading-5 text-[var(--text-muted)]">{row.label}</dt>
                  <dd className="mt-0.5 break-words text-xs font-bold leading-6 text-[var(--text-primary)]">
                    {row.value}
                  </dd>
                </div>
              </div>
            ))}
          </dl>
        </section>
      )}

      {toc.length > 0 && (
        <nav className="ds-card p-5 sm:p-6" aria-labelledby="article-toc-title">
          <h2 id="article-toc-title" className="text-base font-extrabold text-[var(--text-primary)]">
            {isFa ? 'فهرست مطالب' : 'Table of contents'}
          </h2>
          <ol className="mt-3 space-y-1 border-s border-[var(--border-subtle)] ps-3">
            {toc.map((item) => {
              const active = item.id === activeTocId;
              return (
                <li key={item.id} style={{ paddingInlineStart: `${(item.level - 2) * 0.75}rem` }}>
                  <a
                    href={`#${item.id}`}
                    aria-current={active ? 'location' : undefined}
                    className={`block rounded-md py-1.5 pe-2 text-xs leading-6 transition-colors ${
                      active
                        ? 'font-extrabold text-[var(--accent)]'
                        : 'text-[var(--text-muted)] hover:text-[var(--accent)]'
                    }`}
                  >
                    {item.text}
                  </a>
                </li>
              );
            })}
          </ol>
        </nav>
      )}

      <section
        className="ds-callout ds-callout--accent p-5 text-[var(--on-dark)] sm:p-6"
        aria-labelledby="article-cta-title"
      >
        <h2 id="article-cta-title" className="text-base font-extrabold text-[var(--on-dark)]">
          {isFa ? 'نیاز به مشاوره فنی دارید؟' : 'Need technical advice?'}
        </h2>
        <p className="mt-2 text-xs leading-7 text-[var(--on-dark)] opacity-90">
          {isFa
            ? 'کارشناسان آذین چاپ البرز آماده بررسی نیاز بسته‌بندی شما هستند.'
            : 'Azin Chap Alborz experts are ready to review your packaging requirements.'}
        </p>
        <Link
          href="/contact/"
          className="ds-btn mt-4 w-full border-transparent bg-white text-[var(--accent)] hover:bg-white/90"
        >
          <span>{t.quoteCta}</span>
          {arrowIcon}
        </Link>
      </section>

      {related.length > 0 && (
        <section className="ds-card p-5 sm:p-6" aria-labelledby="article-related-title">
          <h2 id="article-related-title" className="text-base font-extrabold text-[var(--text-primary)]">
            {isFa ? 'مقالات مرتبط' : 'Related articles'}
          </h2>
          <ul className="mt-4 space-y-4">
            {related.map((item, index) => {
              const key = item.slug || item.id;
              const href = key ? `/articles/${key}/` : '/articles/';
              const cover = withBasePath(
                item.coverImage ||
                  resolveArticleCover(
                    { slug: item.slug, title: item.title, category: item.category },
                    index,
                  ),
              );
              return (
                <li key={key || item.title}>
                  <Link href={href} className="group flex items-start gap-3">
                    <span className="block h-16 w-20 shrink-0 overflow-hidden rounded-md border border-[var(--border-subtle)] bg-[var(--bg-ash)]">
                      <img
                        src={cover}
                        alt=""
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                        decoding="async"
                      />
                    </span>
                    <span className="min-w-0">
                      {item.category && (
                        <span className="block text-[11px] font-bold text-[var(--accent)]">
                          {item.category}
                        </span>
                      )}
                      <span className="mt-0.5 line-clamp-2 block text-xs font-bold leading-6 text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent)]">
                        {item.title}
                      </span>
                      {item.date && (
                        <span className="mt-1 block text-[11px] text-[var(--text-muted)]">
                          {item.date}
                        </span>
                      )}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <Link
            href={buttonUrl('articleBack', '/articles/')}
            className="ds-link-inline mt-5 text-xs"
          >
            <span>{isFa ? 'مشاهده همه مقالات' : 'View all articles'}</span>
            {arrowIcon}
          </Link>
        </section>
      )}
    </aside>
  );
}
