'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpLeft, ArrowUpRight, Factory, ShieldCheck } from 'lucide-react';
import { useSite } from '@/context/SiteContext';
import { siteData } from '@/data/siteData';
import { PageHero } from '@/components/layout/PageHero';

export default function AboutPage() {
  const { lang, dir, openQuote } = useSite();
  const t = siteData[lang];
  const a = t.about;
  const isRtl = dir === 'rtl';

  return (
    <>
      <PageHero
        eyebrow={a.eyebrow}
        title={a.title}
        subtitle={a.subtitle}
        breadcrumbs={[
          { label: lang === 'fa' ? 'صفحه اصلی' : 'Home', href: '/' },
          { label: lang === 'fa' ? 'درباره شرکت' : 'About Company' },
        ]}
        action={
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => openQuote()}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold bg-[var(--accent)] text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] transition min-h-[44px]"
            >
              <span>{t.quoteCta}</span>
              {isRtl ? <ArrowUpLeft className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
            </button>
            <Link
              href="/capabilities/"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-subtle)] hover:opacity-85 transition min-h-[44px]"
            >
              <span>{lang === 'fa' ? 'ماشین‌آلات و توانمندی‌ها' : 'Capabilities & Machinery'}</span>
            </Link>
          </div>
        }
      />

      {/* Story + Facility */}
      <section className="section-space bg-[var(--bg-main)]">
        <div className="shell space-y-12">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="text-xs font-mono uppercase tracking-widest text-[var(--text-muted)]">
                {a.storyEyebrow}
              </div>
              <h2 className="text-2xl sm:text-4xl font-black tracking-tight leading-snug">
                {a.storyTitle}
              </h2>
              <div className="space-y-4 text-[var(--text-muted)] leading-8 text-sm sm:text-base">
                {a.storyParagraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 reveal-card rounded-3xl overflow-hidden shadow-[0_12px_40px_rgba(0,0,0,0.06)]">
              <img
                src={a.facilityImage}
                alt={t.brandName}
                className="w-full h-72 sm:h-96 object-cover"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {a.stats.map((st, idx) => (
              <div
                key={idx}
                className="reveal-card rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-6 sm:p-7 space-y-2 shadow-[0_6px_20px_rgba(0,0,0,0.02)]"
              >
                <div className="text-2xl sm:text-3xl font-black text-[var(--accent)]">
                  {st.value}
                </div>
                <div className="text-xs sm:text-sm text-[var(--text-muted)]">{st.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-space bg-[var(--bg-ash)]">
        <div className="shell">
          <div className="max-w-2xl mb-12 space-y-3">
            <div className="text-xs font-mono uppercase tracking-widest text-[var(--text-muted)]">
              {a.missionEyebrow}
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight">{a.missionTitle}</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-7">
            {a.missionCards.map((card, idx) => (
              <div
                key={idx}
                className="reveal-card rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-8 sm:p-10 space-y-4"
              >
                <div className="w-11 h-11 rounded-2xl bg-[var(--accent)] text-[var(--accent-ink)] flex items-center justify-center">
                  {idx === 0 ? <Factory className="w-5 h-5" /> : <ShieldCheck className="w-5 h-5" />}
                </div>
                <h3 className="text-xl font-extrabold">{card.title}</h3>
                <p className="text-sm sm:text-base text-[var(--text-muted)] leading-8">
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section-space bg-[var(--bg-main)]">
        <div className="shell">
          <div className="max-w-2xl mb-12 space-y-3">
            <div className="text-xs font-mono uppercase tracking-widest text-[var(--text-muted)]">
              {a.valuesEyebrow}
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight">{a.valuesTitle}</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {a.values.map((val) => (
              <div
                key={val.num}
                className="reveal-card rounded-3xl bg-[var(--bg-ash)] p-8 space-y-4"
              >
                <div className="w-11 h-11 rounded-2xl bg-[var(--accent)] text-[var(--accent-ink)] flex items-center justify-center font-mono text-sm font-black">
                  {val.num}
                </div>
                <h3 className="text-lg font-extrabold">{val.title}</h3>
                <p className="text-sm text-[var(--text-muted)] leading-7">{val.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
