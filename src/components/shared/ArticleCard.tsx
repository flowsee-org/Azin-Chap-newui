'use client';

import React from 'react';
import { BidiText } from '@/components/shared/BidiText';
import Link from 'next/link';
import { ArrowLeft2 as ArrowUpLeft, ArrowRight2 as ArrowUpRight } from 'iconsax-react';
import { useSite } from '@/context/SiteContext';
import { withBasePath } from '@/lib/assets';
import { resolveArticleCategory, resolveArticleCover } from '@/lib/articleMedia';

export interface ArticleCardItem {
  id?: string;
  slug?: string;
  title: string;
  excerpt?: string;
  category?: string;
  date: string;
  coverImage?: string;
  featured?: boolean;
}

export function ArticleCard({ article, index = 0 }: { article: ArticleCardItem; index?: number }) {
  const { lang, dir, t } = useSite();
  const isRtl = dir === 'rtl';
  const isFa = lang === 'fa';
  const href = article.slug || article.id ? `/articles/${article.slug || article.id}/` : '/articles/';
  const category =
    article.category || resolveArticleCategory({ slug: article.slug, title: article.title }, isFa) || '';
  const cover = withBasePath(
    article.coverImage ||
      resolveArticleCover({ slug: article.slug, title: article.title, category }, index),
  );

  return (
    <Link
      href={href}
      className="ds-card ds-card--interactive reveal-card group flex h-full cursor-pointer flex-col justify-between overflow-hidden text-inherit no-underline"
    >
      <div>
        <div className="ds-card-media relative aspect-[4/3]">
          <img
            src={cover}
            alt={article.title}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
            decoding="async"
          />
          {article.featured && (
            <span className="ds-badge ds-badge--solid absolute start-3 top-3">
              {isFa ? 'ویژه' : 'Featured'}
            </span>
          )}
        </div>
        <div className="space-y-3 p-6 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
            {category && <span className="font-bold text-[var(--accent)]">{category}</span>}
            <span>{article.date}</span>
          </div>
          <h3 className="article-card-title ds-card-title text-base font-extrabold leading-7 sm:text-lg sm:leading-8">
            <BidiText text={article.title} />
          </h3>
          {article.excerpt && (
            <p className="line-clamp-3 text-sm leading-7 text-[var(--text-muted)]">{article.excerpt}</p>
          )}
        </div>
      </div>
      <div className="flex items-center justify-between px-6 pb-6 pt-2 text-xs font-bold sm:px-7">
        <span className="ds-link-inline">
          {t.blog.readMore}
          {isRtl ? (
            <ArrowUpLeft className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          )}
        </span>
      </div>
    </Link>
  );
}
