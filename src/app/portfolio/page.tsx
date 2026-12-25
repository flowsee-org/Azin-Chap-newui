'use client';

import React, { Suspense, useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft2 as ArrowUpLeft, ArrowRight2 as ArrowUpRight } from 'iconsax-react';
import { useSite } from '@/context/SiteContext';
import { PageHero } from '@/components/layout/PageHero';
import { SearchParamsBridge } from '@/components/shared/SearchParamsBridge';
import { withBasePath } from '@/lib/assets';

function PortfolioContent() {
  const { lang, dir, openQuote, t } = useSite();
  const isRtl = dir === 'rtl';
  const isFa = lang === 'fa';

  const [filter, setFilter] = useState<string>('ALL');
  const [hasFilterParam, setHasFilterParam] = useState(false);

  const handleQueryChange = useCallback(
    (params: URLSearchParams) => {
      const requestedFilter = params.get('filter');
      setHasFilterParam(Boolean(requestedFilter));
      setFilter(requestedFilter && t.projects.filters.includes(requestedFilter) ? requestedFilter : 'ALL');
    },
    [t.projects.filters],
  );

  useEffect(() => {
    if (!hasFilterParam) return;
    const frame = window.requestAnimationFrame(() => document.getElementById('portfolio-cases')?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
    return () => window.cancelAnimationFrame(frame);
  }, [filter, hasFilterParam]);

  const filtered =
    filter === 'ALL'
      ? t.projects.items
      : t.projects.items.filter((item) => item.category === filter);

  return (
    <>
      <Suspense fallback={null}>
        <SearchParamsBridge onChange={handleQueryChange} refreshKey={lang} />
      </Suspense>
      <PageHero
        image={t.projects.heroImage}
        title={t.projects.title}
        subtitle={t.projects.subtitle}
        breadcrumbs={[
          { label: isFa ? 'صفحه اصلی' : 'Home', href: '/' },
          { label: isFa ? 'نمونه‌کارها و مشتریان' : 'Portfolio & Clients' },
        ]}
        action={
          <button
            type="button"
            onClick={() => openQuote()}
            className="ds-btn ds-btn--lg ds-btn--primary"
          >
            <span>{t.quoteCta}</span>
            {isRtl ? <ArrowUpLeft className="h-4 w-4" aria-hidden="true" /> : <ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
          </button>
        }
      />

      <section id="portfolio-cases" className="section-space scroll-mt-24 bg-[var(--bg-main)]">
        <div className="shell space-y-9">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setFilter('ALL')}
              aria-pressed={filter === 'ALL'}
              className="ds-chip"
            >
              {t.projects.filterAll}
            </button>
            {t.projects.filters.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                aria-pressed={filter === cat}
                className="ds-chip"
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid auto-rows-fr grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project) => (
              <Link
                key={project.slug}
                href={`/portfolio/${project.slug}/`}
                className="ds-card ds-card--interactive reveal-card group flex h-full flex-col justify-between overflow-hidden text-inherit no-underline"
              >
                <div>
                  <div className="ds-card-media relative aspect-[4/3] bg-white">
                    <img
                      src={withBasePath(project.image)}
                      alt={project.title}
                      className="h-full w-full object-contain p-4 transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="ds-badge ds-badge--overlay absolute start-3 top-3">
                      {project.category}
                    </span>
                  </div>
                  <div className="space-y-2.5 p-6 pb-3">
                    <div className="text-[11px] font-bold text-[var(--text-muted)]">{project.material}</div>
                    <h2 className="ds-card-title text-lg font-extrabold leading-relaxed">
                      {project.title}
                    </h2>
                    <p className="text-sm leading-7 text-[var(--text-muted)]">{project.summary}</p>
                  </div>
                </div>
                <div className="px-6 pb-4 pt-1">
                  <span className="ds-link-inline">
                    <span>{t.projects.inspectLabel}</span>
                    {isRtl ? <ArrowUpLeft className="h-4 w-4" aria-hidden="true" /> : <ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

    </>
  );
}

export default function PortfolioPage() {
  return <PortfolioContent />;
}
