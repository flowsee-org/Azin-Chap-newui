'use client';

import React, { Suspense, useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft2 as ArrowUpLeft, ArrowRight2 as ArrowUpRight } from 'iconsax-react';
import { useSite } from '@/context/SiteContext';
import { PageHero } from '@/components/layout/PageHero';
import { PartnerLogosMarquee } from '@/components/shared/PartnerLogosMarquee';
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
        eyebrow={t.projects.eyebrow}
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
            className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-[var(--accent)] px-6 py-3 text-sm font-bold text-[var(--accent-ink)] transition hover:bg-[var(--accent-hover)]"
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
              className={`min-h-[44px] rounded-lg px-4 py-2.5 text-xs font-bold transition ${
                filter === 'ALL'
                  ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                  : 'bg-[var(--bg-ash)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              }`}
            >
              {t.projects.filterAll}
            </button>
            {t.projects.filters.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                aria-pressed={filter === cat}
                className={`min-h-[44px] rounded-lg px-4 py-2.5 text-xs font-bold transition ${
                  filter === cat
                    ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                    : 'bg-[var(--bg-ash)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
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
                className="reveal-card group flex h-full flex-col justify-between overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/50 hover:shadow-[var(--shadow-card-hover)]"
              >
                <div>
                  <div className="relative aspect-[4/3] overflow-hidden border-b border-[var(--border-subtle)] bg-white">
                    <img
                      src={withBasePath(project.image)}
                      alt={project.title}
                      className="h-full w-full object-contain p-4 transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="absolute start-3 top-3 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)]/95 px-3 py-1 text-[11px] font-bold text-[var(--text-primary)] shadow-sm backdrop-blur-sm">
                      {project.category}
                    </span>
                  </div>
                  <div className="space-y-2.5 p-6 pb-3">
                    <div className="text-[11px] font-bold text-[var(--text-muted)]">{project.material}</div>
                    <h2 className="text-lg font-extrabold leading-relaxed transition-colors group-hover:text-[var(--accent)]">
                      {project.title}
                    </h2>
                    <p className="text-sm leading-7 text-[var(--text-muted)]">{project.summary}</p>
                  </div>
                </div>
                <div className="inline-flex items-center gap-1.5 px-6 pb-6 pt-3 text-xs font-bold text-[var(--accent)]">
                  <span>{t.projects.inspectLabel}</span>
                  {isRtl ? <ArrowUpLeft className="h-4 w-4" aria-hidden="true" /> : <ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space bg-[var(--bg-soft)]">
        <div className="shell">
          <div className="mb-6">
            <div className="section-eyebrow">{t.brands.eyebrow}</div>
            <h2 className="section-title mt-3">{t.brands.title}</h2>
            <p className="mt-3 max-w-2xl text-sm leading-8 text-[var(--text-muted)]">{t.brands.subtitle}</p>
          </div>
          <PartnerLogosMarquee lang={lang} />
        </div>
      </section>
    </>
  );
}

export default function PortfolioPage() {
  return <PortfolioContent />;
}
