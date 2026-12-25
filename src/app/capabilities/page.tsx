'use client';

import React, { Suspense, useCallback, useEffect, useState } from 'react';
import { ArrowLeft2 as ArrowUpLeft, ArrowRight2 as ArrowUpRight, Layer as Layers } from 'iconsax-react';
import { useSite } from '@/context/SiteContext';
import { PageHero } from '@/components/layout/PageHero';
import { SearchParamsBridge } from '@/components/shared/SearchParamsBridge';
import { withBasePath } from '@/lib/assets';

const LINE_IMAGES: Record<string, { src: string; contain?: boolean }> = {
  'roto-10': { src: '/images/machine-gravure.jpg' },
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
            className="ds-btn ds-btn--lg ds-btn--primary"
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
              className="ds-chip"
            >
              {cap.allLinesLabel}
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                aria-pressed={selectedCategory === cat}
                className="ds-chip"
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
                  className="ds-card ds-card--interactive reveal-card group flex scroll-mt-28 flex-col justify-between gap-6 p-6 sm:p-8"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-[11px] font-bold text-[var(--text-muted)]">{line.code}</span>
                      <span className="ds-badge ds-badge--accent">
                        <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{line.category}</span>
                      </span>
                    </div>

                    {LINE_IMAGES[line.id] && (
                      <div className={`ds-media-frame relative h-44 ${LINE_IMAGES[line.id].contain ? 'bg-white p-3' : 'bg-[var(--bg-ash)]'}`}>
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
                      <h2 className="ds-card-title text-xl font-black leading-relaxed sm:text-2xl">{line.title}</h2>
                      <div className="text-xs font-bold text-[var(--text-muted)] sm:text-sm">{line.subtitle}</div>
                      <p className="pt-1 text-sm leading-8 text-[var(--text-muted)]">{line.description}</p>
                    </div>
                  </div>

                  <div className="grid gap-3.5 sm:grid-cols-2">
                    {line.specs.map((sp, i) => (
                      <div key={i} className="ds-spec">
                        <div className="ds-spec-label">{sp.label}</div>
                        <div className="ds-spec-value">{sp.value}</div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

    </>
  );
}

export default function CapabilitiesPage() {
  return <CapabilitiesContent />;
}
