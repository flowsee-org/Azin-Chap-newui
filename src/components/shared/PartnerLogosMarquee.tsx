'use client';

import React from 'react';
import { PARTNER_LOGOS, type PartnerLogoItem } from '@/data/partnerLogos';
import type { LangMode } from '@/context/SiteContext';

function LogoCard({ item, lang }: { item: PartnerLogoItem; lang: LangMode }) {
  const label = lang === 'fa' ? item.nameFa : item.nameEn;
  return (
    <div
      title={label}
      className="group/logo shrink-0 w-32 h-24 sm:w-40 sm:h-28 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-3.5 flex items-center justify-center shadow-[0_2px_10px_rgba(0,0,0,0.03)] hover:border-[var(--accent)]/50 hover:shadow-[0_10px_28px_rgba(171,5,45,0.1)] hover:-translate-y-0.5 transition-all duration-300"
    >
      <img
        src={item.file}
        alt={label}
        loading="eager"
        decoding="async"
        className="max-w-full max-h-full w-auto h-auto object-contain transition-transform duration-300 group-hover/logo:scale-105"
      />
    </div>
  );
}

export function PartnerLogosMarquee({
  lang,
  fadeFrom = 'var(--bg-main)',
}: {
  lang: LangMode;
  fadeFrom?: string;
}) {
  const firstHalf = PARTNER_LOGOS.slice(0, 18);
  const secondHalf = PARTNER_LOGOS.slice(18);

  return (
    <div className="space-y-4 select-none" dir="ltr">
      {/* Row 1: Smooth Leftward Marquee */}
      <div className="marquee-wrap relative overflow-hidden rounded-3xl bg-[var(--bg-ash)]/70 border border-[var(--border-subtle)] py-5">
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-20 z-10"
          style={{ background: `linear-gradient(to right, ${fadeFrom}, transparent)` }}
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-20 z-10"
          style={{ background: `linear-gradient(to left, ${fadeFrom}, transparent)` }}
        />
        <div className="marquee-track items-center gap-4 pr-4">
          {firstHalf.map((item) => (
            <LogoCard key={`r1-a-${item.id}`} item={item} lang={lang} />
          ))}
          {firstHalf.map((item) => (
            <LogoCard key={`r1-b-${item.id}`} item={item} lang={lang} />
          ))}
        </div>
      </div>

      {/* Row 2: Smooth Rightward Counter-Marquee */}
      <div className="marquee-wrap relative overflow-hidden rounded-3xl bg-[var(--bg-ash)]/70 border border-[var(--border-subtle)] py-5">
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-20 z-10"
          style={{ background: `linear-gradient(to right, ${fadeFrom}, transparent)` }}
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-20 z-10"
          style={{ background: `linear-gradient(to left, ${fadeFrom}, transparent)` }}
        />
        <div className="marquee-track-reverse items-center gap-4 pr-4">
          {secondHalf.map((item) => (
            <LogoCard key={`r2-a-${item.id}`} item={item} lang={lang} />
          ))}
          {secondHalf.map((item) => (
            <LogoCard key={`r2-b-${item.id}`} item={item} lang={lang} />
          ))}
        </div>
      </div>
    </div>
  );
}
