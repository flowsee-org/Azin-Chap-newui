'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowUpLeft, ArrowUpRight } from 'lucide-react';
import { useSite } from '@/context/SiteContext';
import { PageHero } from '@/components/layout/PageHero';
import { PartnerLogosMarquee } from '@/components/shared/PartnerLogosMarquee';

export default function PortfolioPage() {
  const { lang, dir, openQuote, t } = useSite();
  const isRtl = dir === 'rtl';

  const [filter, setFilter] = useState<string>('ALL');

  useEffect(() => {
    setFilter('ALL');
  }, [lang]);

  const filtered =
    filter === 'ALL'
      ? t.projects.items
      : t.projects.items.filter((item) => item.category === filter);

  return (
    <>
      <PageHero
        eyebrow={t.projects.eyebrow}
        title={lang === 'fa' ? 'نمونه‌کارها و مشتریان صنعتی' : 'Portfolio & Industrial Clients'}
        subtitle={t.projects.subtitle}
        breadcrumbs={[
          { label: lang === 'fa' ? 'صفحه اصلی' : 'Home', href: '/' },
          { label: lang === 'fa' ? 'نمونه‌کارها و مشتریان' : 'Portfolio & Clients' },
        ]}
        action={
          <button
            type="button"
            onClick={() => openQuote()}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold bg-[var(--accent)] text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] transition min-h-[44px]"
          >
            <span>{t.quoteCta}</span>
            {isRtl ? <ArrowUpLeft className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
          </button>
        }
      />

      {/* Case Studies */}
      <section className="section-space bg-[var(--bg-main)]">
        <div className="shell space-y-10">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setFilter('ALL')}
              className={`px-4 py-2.5 rounded-full text-xs font-bold min-h-[40px] ${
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
                className={`px-4 py-2.5 rounded-full text-xs font-bold min-h-[40px] ${
                  filter === cat
                    ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                    : 'bg-[var(--bg-ash)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 auto-rows-fr gap-7 items-stretch">
            {filtered.map((project) => (
              <Link
                key={project.slug}
                href={`/portfolio/${project.slug}/`}
                className="reveal-card group rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] overflow-hidden flex flex-col justify-between h-full shadow-[0_10px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_18px_45px_rgba(0,0,0,0.08)] hover:border-[var(--accent)]/40 hover:-translate-y-1 transition-all duration-300"
              >
                <div>
                  <div className="relative aspect-[4/3] overflow-hidden bg-white border-b border-[var(--border-subtle)]">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="absolute top-3.5 start-3.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-[var(--bg-ash)]/95 text-[var(--text-primary)] border border-[var(--border-subtle)] shadow-sm backdrop-blur-sm">
                      {project.category}
                    </span>
                  </div>
                  <div className="p-6 pb-3 space-y-2.5">
                    <div className="text-[11px] font-mono text-[var(--text-muted)]">{project.material}</div>
                    <h2 className="text-lg font-extrabold leading-snug group-hover:text-[var(--accent)] transition-colors">
                      {project.title}
                    </h2>
                    <p className="text-sm text-[var(--text-muted)] leading-7">{project.summary}</p>
                  </div>
                </div>
                <div className="px-6 pb-6 pt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent)]">
                  <span>{t.projects.inspectLabel}</span>
                  {isRtl ? <ArrowUpLeft className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Partner Brands */}
      <section className="section-space bg-[var(--bg-ash)]">
        <div className="shell space-y-10">
          <div className="max-w-2xl space-y-3">
            <div className="text-xs font-mono uppercase tracking-widest text-[var(--text-muted)]">
              {t.brands.eyebrow}
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight">{t.brands.title}</h2>
            <p className="text-[var(--text-muted)] leading-8">{t.brands.subtitle}</p>
          </div>

          <PartnerLogosMarquee lang={lang} fadeFrom="var(--bg-ash)" />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {t.brands.list.map((brand) => (
              <div
                key={brand.name}
                className="reveal-card rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-6 space-y-2"
              >
                <div className="font-mono font-black text-base tracking-tight text-[var(--text-primary)]">
                  {brand.name}
                </div>
                <div className="text-xs text-[var(--text-muted)]">{brand.sector}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-space bg-[var(--bg-main)]">
        <div className="shell">
          <div className="max-w-2xl mb-12 space-y-3">
            <div className="text-xs font-mono uppercase tracking-widest text-[var(--text-muted)]">
              {t.testimonials.eyebrow}
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
              {t.testimonials.title}
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {t.testimonials.items.map((item) => (
              <div
                key={item.id}
                className="reveal-card rounded-3xl bg-[var(--bg-ash)] p-8 flex flex-col justify-between space-y-6"
              >
                <p className="text-sm sm:text-base leading-8 text-[var(--text-primary)]">
                  “{item.quote}”
                </p>
                <div className="pt-4 border-t border-[var(--border-subtle)]">
                  <div className="font-extrabold text-sm">{item.name}</div>
                  <div className="text-xs text-[var(--text-muted)] mt-0.5">
                    {item.role} — {item.company}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
