'use client';

import Link from 'next/link';
import React from 'react';
import { useSite } from '@/context/SiteContext';
import { PageHero } from '@/components/layout/PageHero';
import { withBasePath } from '@/lib/assets';
import { sanitizeArticleHtml } from '@/lib/article-html';

const SERVICE_IMAGES: Record<string, string> = {
  rotogravure: '/images/machine-gravure.jpg',
  cylinder: '/images/azin-engraving-line.jpg',
  'sleeve-unit': '/images/azin-shrink-labels.webp',
  'pvc-shrink-production': '/images/azin-film-rolls.webp',
};

export default function ServicesPage() {
  const { lang, t } = useSite();
  const isFa = lang === 'fa';
  const services = t.services.items;

  return (
    <>
      <PageHero
        image={t.capabilities.heroImage || '/images/machine-gravure.jpg'}
        title={t.services.title}
        subtitle={t.services.subtitle}
        breadcrumbs={[
          { label: isFa ? 'صفحه اصلی' : 'Home', href: '/' },
          { label: isFa ? 'خدمات' : 'Services' },
        ]}
      />

      <section className="section-space bg-[var(--bg-main)]">
        <div className="shell">
          <div className="grid gap-8 md:grid-cols-2">
            {services.map((service) => (
              <Link
                key={service.id}
                href={`/services/${service.id}`}
                className="ds-card ds-card--interactive reveal-card flex scroll-mt-28 flex-col overflow-hidden text-inherit no-underline"
              >
                <div className="ds-card-media relative">
                  <img
                    src={withBasePath(SERVICE_IMAGES[service.id] || '/images/machine-heliostar.jpg')}
                    alt={service.title}
                    className="h-full w-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="ds-badge ds-badge--overlay absolute start-3 top-3">
                    {service.code}
                  </span>
                </div>
                <div className="flex flex-1 flex-col gap-3 p-6 sm:p-7">
                  <h2 className="ds-card-title text-xl font-extrabold leading-relaxed">{service.title}</h2>
                  <p className="text-xs font-bold leading-6 text-[var(--accent)]">{service.subtitle}</p>
                  {/<\/?[a-z][\w-]*(\s[^>]*)?>/i.test(service.description || '') ? (
                    <div
                      dir={isFa ? 'rtl' : 'ltr'}
                      className="rich-content break-words text-sm leading-8 text-[var(--text-muted)]"
                      dangerouslySetInnerHTML={{ __html: sanitizeArticleHtml(service.description || '') }}
                    />
                  ) : (
                    <p className="text-sm leading-8 text-[var(--text-muted)]">{service.description}</p>
                  )}
                  {service.specs.length > 0 && (
                    <dl className="mt-2 grid gap-2.5 border-t border-[var(--border-subtle)] pt-4 sm:grid-cols-2">
                      {service.specs.map((spec, idx) => (
                        <div key={idx} className="ds-spec">
                          <dt className="ds-spec-label">{spec.label}</dt>
                          <dd className="ds-spec-value">{spec.value}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
