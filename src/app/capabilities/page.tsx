'use client';

import React, { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { ArrowUpLeft, ArrowUpRight, FlaskConical, Layers } from 'lucide-react';
import { useSite } from '@/context/SiteContext';
import { PageHero } from '@/components/layout/PageHero';

function CapabilitiesContent() {
  const { lang, dir, openQuote, t } = useSite();
  const cap = t.capabilities;
  const searchParams = useSearchParams();
  const isRtl = dir === 'rtl';

  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  useEffect(() => {
    const requested = searchParams.get('category');
    const fa: Record<string, string> = { printing: 'چاپ', lamination: 'لمینت', 'shrink-sleeve': 'شرینک اسلیو', 'slitting-pouching': 'برش و پاکت‌سازی' };
    const en: Record<string, string> = { printing: 'Printing', lamination: 'Lamination', 'shrink-sleeve': 'Shrink Sleeve', 'slitting-pouching': 'Slitting & Pouching' };
    setSelectedCategory(requested ? (lang === 'fa' ? fa : en)[requested] || 'ALL' : 'ALL');
  }, [lang, searchParams]);

  useEffect(() => {
    if (selectedCategory === 'ALL') return;
    const frame = window.requestAnimationFrame(() => {
      const target = document.querySelector('[data-capability-category="selected"]');
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [selectedCategory]);

  const categories = Array.from(new Set(cap.lines.map((l) => l.category)));
  const visibleLines =
    selectedCategory === 'ALL'
      ? cap.lines
      : cap.lines.filter((line) => line.category === selectedCategory);

  // Keep the PVC shrink-film capability visible even when an older CMS override
  // still contains only the original four laboratory cards.
  const qcTests = cap.qcTests.filter((qc) => qc.code !== 'PVC-05');

  return (
    <>
      <PageHero
        image={cap.heroImage}
        eyebrow={cap.eyebrow}
        title={cap.title}
        subtitle={cap.subtitle}
        breadcrumbs={[
          { label: lang === 'fa' ? 'صفحه اصلی' : 'Home', href: '/' },
          { label: lang === 'fa' ? 'توانمندی‌ها و ماشین‌آلات' : 'Capabilities & Machinery' },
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

      {/* Production Lines */}
      <section id="capability-lines" className="section-space bg-[var(--bg-main)]">
        <div className="shell space-y-10">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory('ALL')}
              className={`px-4 py-2.5 rounded-full text-xs font-bold transition min-h-[40px] ${
                selectedCategory === 'ALL'
                  ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                  : 'bg-[var(--bg-ash)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              }`}
            >
              {cap.allLinesLabel}
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2.5 rounded-full text-xs font-bold transition min-h-[40px] ${
                  selectedCategory === cat
                    ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                    : 'bg-[var(--bg-ash)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-7 items-stretch">
            {visibleLines.map((line) => (
              <div
                key={line.id + line.category}
                id={cap.lines.findIndex((candidate) => candidate.category === line.category) === cap.lines.indexOf(line) ? (line.category === 'چاپ' || line.category === 'Printing' ? 'printing' : line.category === 'لمینت' || line.category === 'Lamination' ? 'lamination' : line.category === 'شرینک اسلیو' || line.category === 'Shrink Sleeve' ? 'shrink-sleeve' : line.category === 'برش و پاکت‌سازی' || line.category === 'Slitting & Pouching' ? 'slitting-pouching' : undefined) : undefined}
                data-capability-category={cap.lines.findIndex((candidate) => candidate.category === line.category) === cap.lines.indexOf(line) ? "selected" : undefined}
                className="scroll-mt-24 hover-lift-card reveal-card rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-7 sm:p-8 flex flex-col justify-between gap-6 shadow-[0_10px_30px_rgba(0,0,0,0.03)]"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-end gap-3">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--accent-soft)] text-xs font-bold text-[var(--accent)]">
                      <Layers className="w-3.5 h-3.5" />
                      <span>{line.category}</span>
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h2 className="text-xl sm:text-2xl font-black">{line.title}</h2>
                    <div className="text-xs sm:text-sm font-semibold text-[var(--text-muted)]">
                      {line.subtitle}
                    </div>
                    <p className="text-sm text-[var(--text-muted)] leading-7 pt-1">
                      {line.description}
                    </p>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-3.5">
                  {line.specs.map((sp, i) => (
                    <div key={i} className="rounded-2xl bg-[var(--bg-ash)] border border-[var(--border-subtle)]/60 p-4">
                      <div className="text-[11px] text-[var(--text-muted)] mb-1">{sp.label}</div>
                      <div className="text-xs sm:text-sm font-bold">{sp.value}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* QC Laboratory */}
      <section className="section-space bg-[var(--bg-ash)]">
        <div className="shell">
          <div className="max-w-2xl mb-12 space-y-3">
            <div className="text-xs font-mono uppercase tracking-widest text-[var(--text-muted)]">
              {cap.qcEyebrow}
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight">{cap.qcTitle}</h2>
            <p className="text-[var(--text-muted)] leading-8">{cap.qcSubtitle}</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {qcTests.map((qc) => (
              <div
                key={qc.code}
                className="hover-lift-card reveal-card rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-7 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-[var(--accent)]">{qc.code}</span>
                  <FlaskConical className="w-4 h-4 text-[var(--text-muted)]" />
                </div>
                <h3 className="text-base font-extrabold leading-snug">{qc.title}</h3>
                <div className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-[var(--bg-ash)] text-[var(--text-primary)] inline-block">
                  {qc.standard}
                </div>
                <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-7">
                  {qc.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default function CapabilitiesPage() {
  return <Suspense fallback={<div className="min-h-[40vh]" />}><CapabilitiesContent /></Suspense>;
}
