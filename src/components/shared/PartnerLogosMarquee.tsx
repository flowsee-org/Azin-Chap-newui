'use client';

import React, { useEffect, useState } from 'react';
import { PARTNER_LOGOS } from '@/data/partnerLogos';
import type { LangMode } from '@/context/SiteContext';
import { BASE_PATH, withBasePath } from '@/lib/assets';

type PublicClient = {
  id: string;
  name: string;
  industry?: { fa?: string; en?: string };
  description?: { fa?: string; en?: string };
  logoUrl?: string;
  websiteUrl?: string;
};

function LogoCard({ item, lang }: { item: PublicClient; lang: LangMode }) {
  const industry = item.industry?.[lang] || '';
  const description = item.description?.[lang] || '';
  const label = [item.name, industry, description].filter(Boolean).join(' — ');
  const safeWebsiteUrl = /^https?:\/\//i.test(item.websiteUrl || '') ? item.websiteUrl : '';
  const card = (
      <div
        title={label}
        aria-label={label}
        className="group/logo shrink-0 w-24 h-16 sm:w-32 sm:h-20 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-1.5 flex items-center justify-center shadow-[0_2px_10px_rgba(0,0,0,0.03)] hover:border-[var(--accent)]/50 hover:shadow-[0_10px_28px_rgba(0,0,0,0.1)] hover:-translate-y-0.5 transition-all duration-300"
      >
        {item.logoUrl ? (
          <img
            src={withBasePath(item.logoUrl)}
            alt={item.name ? `${item.name} logo` : (lang === 'fa' ? 'نشان مشتری آذین چاپ' : 'Azin Chap client logo')}
            loading="lazy"
            decoding="async"
            className="max-w-full max-h-full w-auto h-auto object-contain transition-transform duration-300 group-hover/logo:scale-105"
          />
        ) : (
          <span className="text-center text-xs font-bold leading-5 text-[var(--text-primary)]">{item.name}</span>
        )}
      </div>
    );
  return safeWebsiteUrl ? <a href={safeWebsiteUrl} target="_blank" rel="noopener noreferrer" aria-label={label}>{card}</a> : card;
}

export function PartnerLogosMarquee({
  lang,
  fadeFrom = 'var(--bg-main)',
}: {
  lang: LangMode;
  fadeFrom?: string;
}) {
  const [clients, setClients] = useState<PublicClient[] | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch(`${BASE_PATH}/api/public/content?type=clients`, { cache: 'no-store' })
      .then(async (response) => {
        if (!response.ok) throw new Error('Client logos could not be loaded');
        return response.json();
      })
      .then((payload) => {
        if (!cancelled) setClients(Array.isArray(payload.items) ? payload.items : []);
      })
      .catch(() => { if (!cancelled) setClients(null); });
    return () => { cancelled = true; };
  }, []);

  const staticItems: PublicClient[] = PARTNER_LOGOS.map((item) => ({
    id: item.id,
    name: lang === 'fa' ? item.nameFa : item.nameEn,
    logoUrl: item.file,
  }));
  // The legacy client records may still exist without their media relation after
  // a CMS migration. Keep their names/links, but restore the original logo asset.
  const items: PublicClient[] = clients && clients.length > 0
    ? clients.map((client) => {
        if (client.logoUrl) return client;
        const normalized = client.name.trim().toLocaleLowerCase();
        const fallback = staticItems.find((item) => item.name.trim().toLocaleLowerCase() === normalized);
        return fallback ? { ...client, logoUrl: fallback.logoUrl } : client;
      }).concat(staticItems.filter((fallback) => !clients.some((client) =>
        client.name.trim().toLocaleLowerCase() === fallback.name.trim().toLocaleLowerCase()
      )))
    : staticItems;
  const splitAt = Math.ceil(items.length / 2);
  const firstHalf = items.slice(0, splitAt);
  const secondHalf = items.slice(splitAt);
  const rows = [firstHalf, secondHalf.length ? secondHalf : firstHalf];

  return (
    <div className="space-y-4 select-none" dir="ltr">
      {rows.map((row, rowIndex) => (
        <div key={rowIndex} className="marquee-wrap relative overflow-hidden py-6">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 z-10" style={{ background: `linear-gradient(to right, ${fadeFrom}, transparent)` }} />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 z-10" style={{ background: `linear-gradient(to left, ${fadeFrom}, transparent)` }} />
          <div className={`marquee-track${rowIndex === 1 ? '-reverse' : ''} items-center gap-3 sm:gap-4 pr-4`}>
            {row.map((item) => <LogoCard key={`r${rowIndex}-a-${item.id}`} item={item} lang={lang} />)}
            {row.map((item) => <LogoCard key={`r${rowIndex}-b-${item.id}`} item={item} lang={lang} />)}
          </div>
        </div>
      ))}
    </div>
  );
}
