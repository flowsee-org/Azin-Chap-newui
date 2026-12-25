'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft2 as ArrowUpLeft, ArrowRight2 as ArrowUpRight } from 'iconsax-react';
import { useSite } from '@/context/SiteContext';
import { PageHero } from '@/components/layout/PageHero';
import { CORE_SERVICES } from '@/data/services';
import { withBasePath } from '@/lib/assets';
import { sanitizeArticleHtml } from '@/lib/article-html';

interface ServiceDetailProps {
  params: { slug: string };
}

export default function ServiceDetailPage({ params }: ServiceDetailProps) {
  const { lang, dir, t, buttonUrl } = useSite();
  const isFa = lang === 'fa';
  const isRtl = dir === 'rtl';

  const service = CORE_SERVICES.find((item) => item.id === params.slug);

  const breadcrumbs = [
    { label: isFa ? 'صفحه اصلی' : 'Home', href: '/' },
    { label: isFa ? 'خدمات' : 'Services', href: '/services/' },
  ];

  if (!service) {
    return (
      <>
        <PageHero
          title={isFa ? 'servce not found' : 'Service Not Found'}
          subtitle={isFa ? 'servce with this address was not found.' : 'The service you are looking for was not found.'}
          breadcrumbs={[...breadcrumbs, { label: isFa ? 'servce not found' : 'Service Not Found' }]}
        />
        <section className="section-space bg-[var(--bg-main)]">
          <div className="shell">
            <p className="text-[var(--text-muted)]">
              {isFa ? 'servce معتبری پیدا نشد.' : 'No valid service found.'}
            </p>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <PageHero
        image={service.image}
        title={service.title[lang]}
        subtitle={service.subtitle[lang]}
        breadcrumbs={[...breadcrumbs, { label: service.title[lang] }]}
        action={
          <Link
            href={buttonUrl('serviceDetailQuote', '/contact/?product=' + encodeURIComponent(service.title.fa))}
            className="ds-btn ds-btn--lg ds-btn--primary"
          >
            <span>{isFa ? 'استعلام قیمت' : 'Request Quote'}</span>
            {isRtl ? <ArrowUpLeft className="h-4 w-4" aria-hidden="true" /> : <ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
          </Link>
        }
      />

      <section className="section-space bg-[var(--bg-main)]">
        <div className="shell space-y-10">
          {/* Gallery */}
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {service.gallery.map((src, idx) => (
              <figure
                key={src}
                className={`group reveal-card relative overflow-hidden rounded-[var(--radius-card)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-[var(--shadow-card)] ${
                  idx === 0 ? 'lg:col-span-2' : ''
                }`}
              >
                <div className="relative h-64 w-full overflow-hidden sm:h-72">
                  <img
                    src={withBasePath(src)}
                    alt={service.title[lang]}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent" aria-hidden="true" />
                  <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-6">
                    <span className="ds-badge ds-badge--solid mb-2">
                      {isFa ? `تصویر ${String(idx + 1).padStart(2, '۰')}` : `Photo ${String(idx + 1).padStart(2, '0')}`}
                    </span>
                    <figcaption className="space-y-1.5">
                      <h3 className="text-base font-extrabold leading-7 sm:text-lg">{service.title[lang]}</h3>
                      <p className="text-xs leading-6 text-white/80 sm:text-sm">{service.subtitle[lang]}</p>
                    </figcaption>
                  </div>
                </div>
              </figure>
            ))}
          </div>

          {/* Description + Specs */}
          <div className="grid gap-8 md:grid-cols-2">
            <div className="space-y-5">
              <h2 className="section-title">{service.title[lang]}</h2>
              <p className="text-sm font-bold leading-6 text-[var(--accent)] uppercase tracking-wider">
                {service.code}
              </p>
              {/<\/?[a-z][\w-]*(\s[^>]*)?>/i.test(service.description[lang] || '') ? (
                <div
                  dir={dir}
                  className="rich-content break-words text-sm leading-8 text-[var(--text-muted)] sm:text-base"
                  dangerouslySetInnerHTML={{ __html: sanitizeArticleHtml(service.description[lang] || '') }}
                />
              ) : (
                <p className="text-sm leading-8 text-[var(--text-muted)] sm:text-base">
                  {service.description[lang]}
                </p>
              )}
            </div>

            <div className="ds-card reveal-card p-6 sm:p-7">
              <h3 className="text-base font-extrabold leading-relaxed mb-5">
                {isFa ? 'توضیحات فنی' : 'Technical Specifications'}
              </h3>
              <dl className="grid gap-2.5 border-t border-[var(--border-subtle)] pt-4 sm:grid-cols-2">
                {service.specs.map((spec) => (
                  <div key={spec.label.fa} className="ds-spec">
                    <dt className="ds-spec-label">{spec.label[lang]}</dt>
                    <dd className="ds-spec-value">{spec.value[lang]}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Quick contact */}
          <div className="ds-card ds-card--panel reveal-card p-6 sm:p-9">
            <h2 className="section-title section-title--sm mb-7">
              {isFa ? 'استعلام سریع' : 'Quick Inquiry'}
            </h2>
            <p className="text-sm leading-7 text-[var(--text-muted)] mb-7">
              {isFa
                ? 'ابعاد تقریبی، میتون / سقف و توضیحات فنی را بفرستید تا قیمتزامان دریافت کنید.'
                : 'Send approximate dimensions, quantity and technical notes for an accurate quote.'}
            </p>
            <Link
              href={buttonUrl('serviceDetailQuote', '/contact/?product=' + encodeURIComponent(service.title.fa))}
              className="inline-flex items-center gap-2 text-sm font-bold text-[var(--accent)] hover:underline"
            >
              <span>{isFa ? 'صفحه تماس و استعلام' : 'Contact & Inquiry Page'}</span>
              {isRtl ? <ArrowUpLeft className="h-4 w-4" aria-hidden="true" /> : <ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
