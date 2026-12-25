'use client';

import React, { useEffect, useState } from 'react';
import { PARTNER_LOGOS, normalizeBrandName, resolveBrandSlug } from '@/data/partnerLogos';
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

function ClientItem({
  item,
  lang,
  decorative = false,
}: {
  item: PublicClient;
  lang: LangMode;
  decorative?: boolean;
}) {
  const brandSlug = resolveBrandSlug(item.name);
  const logoAlt = decorative
    ? ''
    : item.name
      ? `${item.name} logo`
      : lang === 'fa'
        ? 'نشان مشتری آذین چاپ'
        : 'Azin Chap client logo';
  const image = brandSlug ? (
    <BrandIcon name={brandSlug} alt={logoAlt} className="client-strip-logo" />
  ) : item.logoUrl ? (
    <img
      src={withBasePath(item.logoUrl)}
      alt={logoAlt}
      loading="lazy"
      decoding="async"
      className="client-strip-logo"
    />
  ) : null;

  const content = image ?? (
    <span className="text-center text-xs font-bold leading-5 text-[var(--text-primary)]">
      {item.name}
    </span>
  );

  // Client logos are intentionally display-only: no <a> wrapper and no external links.
  return (
    <div className="client-strip-item" aria-hidden={decorative ? 'true' : undefined}>
      {content}
    </div>
  );
}

export function PartnerLogosMarquee({ lang }: { lang: LangMode }) {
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
    websiteUrl: item.website,
  }));

  // Legacy client records may still exist without their media relation after a
  // CMS migration. Keep their names/links, but restore the original logo asset.
  // Match against both fa and en names so the fallback also works in English.
  const fallbackByKey = new Map<string, (typeof PARTNER_LOGOS)[number]>();
  for (const item of PARTNER_LOGOS) {
    fallbackByKey.set(normalizeBrandName(item.nameFa), item);
    fallbackByKey.set(normalizeBrandName(item.nameEn), item);
  }

  const clientKeys = new Set((clients ?? []).map((client) => normalizeBrandName(client.name)));
  const missingStaticItems: PublicClient[] = PARTNER_LOGOS.filter(
    (item) =>
      !clientKeys.has(normalizeBrandName(item.nameFa)) &&
      !clientKeys.has(normalizeBrandName(item.nameEn)),
  ).map((item) => ({
    id: item.id,
    name: lang === 'fa' ? item.nameFa : item.nameEn,
    logoUrl: item.file,
    websiteUrl: item.website,
  }));

  const items: PublicClient[] =
    clients && clients.length > 0
      ? clients
          .map((client) => {
            const fallback = fallbackByKey.get(normalizeBrandName(client.name));
            const clientWithFallback: PublicClient = fallback
              ? {
                  ...client,
                  name: lang === 'fa' ? fallback.nameFa : fallback.nameEn,
                  logoUrl: client.logoUrl || fallback.file,
                  websiteUrl: client.websiteUrl || fallback.website,
                }
              : client;
            return clientWithFallback;
          })
          .concat(missingStaticItems)
      : staticItems;

  const loop = [...items, ...items];

  return (
    <section
      className="client-strip select-none"
      dir="ltr"
      aria-label={lang === 'fa' ? 'لوگوی مشتریان آذین چاپ' : 'Azin Chap client logos'}
    >
      <div className="marquee-wrap overflow-hidden">
        <div className="marquee-track">
          {loop.map((item, index) => (
            <ClientItem
              key={`strip-${item.id}-${index}`}
              item={item}
              lang={lang}
              decorative={index >= items.length}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
