'use client';

import React, { Suspense, useCallback, useEffect, useState } from 'react';
import { ArrowLeft2 as ArrowUpLeft, ArrowRight2 as ArrowUpRight, Layer as Layers, ShieldTick as ShieldCheck } from 'iconsax-react';
import { useSite } from '@/context/SiteContext';
import { PageHero } from '@/components/layout/PageHero';
import { SearchParamsBridge } from '@/components/shared/SearchParamsBridge';
import { withBasePath } from '@/lib/assets';

const LINE_IMAGES: Record<string, { src: string; contain?: boolean }> = {
  'roto-10': { src: '/images/machine-gravure.jpg' },
  'flexo-8': { src: '/images/machine-heliostar.jpg' },
  'lam-solventless': { src: '/images/facility-drupa.jpg' },
  'sleeve-unit': { src: '/images/azin-shrink-labels.webp', contain: true },
  'slit-pouch': { src: '/images/azin-cat-pouches.jpg', contain: true },
  'pvc-shrink-production': { src: '/images/azin-film-rolls.webp', contain: true },
};

function CapabilitiesContent() {
  const { lang, dir, openQuote, t } = useSite();
  const cap = t.capabilities;
  const isRtl = dir === 'rtl';
  const isFa = lang === 'fa';

  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  const handleQueryChange = useCallback(
    (params: URLSearchParams) => {
      const requested = params.get('category');
      const aliases: Record<string, { fa: string; en: string }> = {
        printing: { fa: 'چاپ', en: 'Printing' },
        lamination: { fa: 'لمینت', en: 'Lamination' },
        'shrink-sleeve': { fa: 'شرینک اسلیو', en: 'Shrink Sleeve' },
        'slitting-pouching': { fa: 'برش و پاکت‌سازی', en: 'Slitting & Pouching' },
      };
      setSelectedCategory(requested ? aliases[requested]?.[lang] || requested : 'ALL');
    },
    [lang],
  );

  useEffect(() => {
    if (selectedCategory === 'ALL') return;
    const frame = window.requestAnimationFrame(() => {
      const target = document.querySelector('[data-capability-category="selected"]');
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [selectedCategory]);

  useEffect(() => {
    const hash = window.location.hash.replace('#', '');
    const hashAliases: Record<string, { fa: string; en: string }> = {
      printing: { fa: 'چاپ', en: 'Printing' },
      lamination: { fa: 'لمینت', en: 'Lamination' },
      'shrink-sleeve': { fa: 'شرینک اسلیو', en: 'Shrink Sleeve' },
      'slitting-pouching': { fa: 'برش و پاکت‌سازی', en: 'Slitting & Pouching' },
    };
    if (hash && hashAliases[hash]) {
      setSelectedCategory(hashAliases[hash][lang]);
    }
  }, [lang]);

  const categories = Array.from(new Set(cap.lines.map((l) => l.category)));
  const visibleLines =
    selectedCategory === 'ALL'
      ? cap.lines
      : cap.lines.filter((line) => line.category === selectedCategory);

  const lineAnchor = (line: (typeof cap.lines)[number], index: number) => {
    const firstIndex = cap.lines.findIndex((candidate) => candidate.category === line.category);
    if (firstIndex !== index) return undefined;
    if (line.category === 'چاپ' || line.category === 'Printing') return 'printing';
    if (line.category === 'لمینت' || line.category === 'Lamination') return 'lamination';
    if (line.category === 'شرینک اسلیو' || line.category === 'Shrink Sleeve') return 'shrink-sleeve';
    if (line.category === 'برش و پاکت‌سازی' || line.category === 'Slitting & Pouching') return 'slitting-pouching';
    return undefined;
  };

  return (
    <>
      <Suspense fallback={null}>
        <SearchParamsBridge onChange={handleQueryChange} refreshKey={lang} />
      </Suspense>
      <PageHero
        image={cap.heroImage}
        eyebrow={cap.eyebrow || (isFa ? 'CAPABILITIES // توانمندی‌های تولیدی' : 'CAPABILITIES // Production Lines')}
        title={cap.title}
        subtitle={cap.subtitle}
        breadcrumbs={[
          { label: isFa ? 'صفحه اصلی' : 'Home', href: '/' },
          { label: isFa ? 'توانمندی‌ها' : 'Capabilities' },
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

      <section id="capability-lines" className="section-space scroll-mt-24 bg-[var(--bg-main)]">
        <div className="shell space-y-9">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory('ALL')}
              aria-pressed={selectedCategory === 'ALL'}
              className={`min-h-[44px] rounded-lg px-4 py-2.5 text-xs font-bold transition ${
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
                aria-pressed={selectedCategory === cat}
                className={`min-h-[44px] rounded-lg px-4 py-2.5 text-xs font-bold transition ${
                  selectedCategory === cat
                    ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                    : 'bg-[var(--bg-ash)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid items-stretch gap-6 lg:grid-cols-2">
            {visibleLines.map((line) => {
              const originalIndex = cap.lines.indexOf(line);
              const anchor = lineAnchor(line, originalIndex);
              return (
                <div
                  key={line.id + line.category}
                  id={anchor}
                  data-capability-category={anchor ? 'selected' : undefined}
                  className="hover-lift-card reveal-card group flex scroll-mt-28 flex-col justify-between gap-6 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-card)] sm:p-8"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-[11px] font-bold text-[var(--text-muted)]">{line.code}</span>
                      <span className="inline-flex items-center gap-1.5 rounded-md bg-[var(--accent-soft)] px-3 py-1 text-xs font-bold text-[var(--accent)]">
                        <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{line.category}</span>
                      </span>
                    </div>

                    {LINE_IMAGES[line.id] && (
                      <div className={`relative h-44 overflow-hidden rounded-lg border border-[var(--border-subtle)] ${LINE_IMAGES[line.id].contain ? 'bg-white p-3' : 'bg-[var(--bg-ash)]'}`}>
                        <img
                          src={withBasePath(LINE_IMAGES[line.id].src)}
                          alt={line.title}
                          className={`h-full w-full transition duration-700 group-hover:scale-105 ${LINE_IMAGES[line.id].contain ? 'object-contain' : 'object-cover'}`}
                          loading="lazy"
                          decoding="async"
                        />
                        <span className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-black/45 to-transparent" aria-hidden="true" />
                      </div>
                    )}

                    <div className="space-y-2">
                      <h2 className="text-xl font-black leading-relaxed sm:text-2xl">{line.title}</h2>
                      <div className="text-xs font-bold text-[var(--text-muted)] sm:text-sm">{line.subtitle}</div>
                      <p className="pt-1 text-sm leading-8 text-[var(--text-muted)]">{line.description}</p>
                    </div>
                  </div>

                  <div className="grid gap-3.5 sm:grid-cols-2">
                    {line.specs.map((sp, i) => (
                      <div key={i} className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-ash)] p-4">
                        <div className="mb-1 text-[11px] text-[var(--text-muted)]">{sp.label}</div>
                        <div className="text-xs font-bold leading-6 sm:text-sm">{sp.value}</div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {cap.qcTests?.length > 0 && (
        <section className="section-space bg-[var(--bg-soft)]">
          <div className="shell">
            <div className="mb-9 grid items-center gap-6 lg:grid-cols-[1fr_360px]">
              <div>
                <div className="section-eyebrow">{cap.qcEyebrow}</div>
                <h2 className="section-title mt-3">{cap.qcTitle}</h2>
                <p className="mt-3 max-w-2xl text-sm leading-8 text-[var(--text-muted)]">{cap.qcSubtitle}</p>
              </div>
              <div className="relative hidden overflow-hidden rounded-lg border border-[var(--border-subtle)] shadow-[var(--shadow-card)] lg:block">
                <img
                  src={withBasePath('/images/azin-qc-lab.jpg')}
                  alt={isFa ? 'آزمایشگاه کنترل کیفیت آذین چاپ البرز' : 'Azin Chap Alborz quality control laboratory'}
                  className="h-44 w-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
                <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--accent)]/35 via-transparent to-transparent" aria-hidden="true" />
              </div>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {cap.qcTests.map((test, idx) => (
                <div
                  key={test.code || idx}
                  className="hover-lift-card reveal-card flex h-full flex-col gap-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-card)]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                      <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-bold text-[var(--accent)]">{test.code}</span>
                  </div>
                  <h3 className="text-base font-extrabold leading-7">{test.title}</h3>
                  <p className="text-xs leading-7 text-[var(--text-muted)]">{test.description}</p>
                  {test.standard && (
                    <span className="mt-auto inline-flex w-fit rounded-md bg-[var(--bg-ash)] px-2.5 py-1 text-[11px] font-bold text-[var(--text-muted)]">
                      {test.standard}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

export default function CapabilitiesPage() {
  return <CapabilitiesContent />;
}
