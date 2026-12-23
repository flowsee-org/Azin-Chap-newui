'use client';

import React, { useEffect, useState } from 'react';
import { PARTNER_LOGOS, resolveBrandSlug } from '@/data/partnerLogos';
import { BrandIcon } from '@/components/BrandIcon';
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

type MarqueeVariant = 'cards' | 'strip';

function ClientItem({
  item,
  lang,
  variant,
}: {
  item: PublicClient;
  lang: LangMode;
  variant: MarqueeVariant;
}) {
  const industry = item.industry?.[lang] || '';
  const description = item.description?.[lang] || '';
  const label = [item.name, industry, description].filter(Boolean).join(' — ');
  const safeWebsiteUrl = /^https?:\/\//i.test(item.websiteUrl || '') ? item.websiteUrl : '';

  const brandSlug = resolveBrandSlug(item.name);
  const logoAlt = item.name
    ? `${item.name} logo`
    : lang === 'fa'
      ? 'نشان مشتری آذین چاپ'
      : 'Azin Chap client logo';
  const image = brandSlug ? (
    <BrandIcon
      name={brandSlug}
      alt={logoAlt}
      className={variant === 'strip' ? 'client-strip-logo' : undefined}
    />
  ) : item.logoUrl ? (
    <img
      src={withBasePath(item.logoUrl)}
      alt={logoAlt}
      loading="lazy"
      decoding="async"
      className={variant === 'strip' ? 'client-strip-logo' : undefined}
    />
  ) : null;

  const content =
    variant === 'strip' ? (
      image ?? (
        <span className="text-center text-xs font-bold leading-5 text-[var(--text-primary)]">
          {item.name}
        </span>
      )
    ) : (
      <span className="niaar-brand-card">
        <span className="niaar-brand-logo">
          {image ?? (
            <span className="text-center text-sm font-black leading-5 text-[var(--text-primary)]">
              {item.name}
            </span>
          )}
        </span>
        <span className="niaar-brand-name">{item.name}</span>
      </span>
    );

  const className = variant === 'strip' ? 'client-strip-item' : 'niaar-brand-item';

  if (safeWebsiteUrl) {
    return (
      <a
        href={safeWebsiteUrl}
        target="_blank"
        rel="noopener noreferrer"
        title={label}
        aria-label={label}
        className={className}
      >
        {content}
      </a>
    );
  }

  return (
    <div title={label} aria-label={label} className={className}>
      {content}
    </div>
  );
}

export function PartnerLogosMarquee({
  lang,
  variant = 'cards',
}: {
  lang: LangMode;
  variant?: MarqueeVariant;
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
      .catch(() => {
        if (!cancelled) setClients(null);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const staticItems: PublicClient[] = PARTNER_LOGOS.map((item) => ({
    id: item.id,
    name: lang === 'fa' ? item.nameFa : item.nameEn,
    logoUrl: item.file,
  }));

  // Legacy client records may still exist without their media relation after a
  // CMS migration. Keep their names/links, but restore the original logo asset.
  const items: PublicClient[] =
    clients && clients.length > 0
      ? clients
          .map((client) => {
            if (client.logoUrl) return client;
            const normalized = client.name.trim().toLocaleLowerCase();
            const fallback = staticItems.find(
              (item) => item.name.trim().toLocaleLowerCase() === normalized,
            );
            return fallback ? { ...client, logoUrl: fallback.logoUrl } : client;
          })
          .concat(
            staticItems.filter(
              (fallback) =>
                !clients.some(
                  (client) =>
                    client.name.trim().toLocaleLowerCase() ===
                    fallback.name.trim().toLocaleLowerCase(),
                ),
            ),
          )
      : staticItems;

  const loop = [...items, ...items];

  if (variant === 'strip') {
    return (
      <div className="client-strip select-none" dir="ltr">
        <div className="marquee-wrap overflow-hidden">
          <div className="marquee-track">
            {loop.map((item, index) => (
              <ClientItem
                key={`strip-${item.id}-${index}`}
                item={item}
                lang={lang}
                variant="strip"
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="niaar-brand-row select-none" dir="ltr">
      <div className="niaar-brand-track">
        {loop.map((item, index) => (
          <ClientItem
            key={`card-${item.id}-${index}`}
            item={item}
            lang={lang}
            variant="cards"
          />
        ))}
      </div>
    </div>
  );
}
