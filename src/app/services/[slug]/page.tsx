'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft2 as ArrowUpLeft, ArrowRight2 as ArrowUpRight } from 'iconsax-react';
import { useSite } from '@/context/SiteContext';
import { PageHero } from '@/components/layout/PageHero';
import { RichText } from '@/components/shared/RichText';
import { CORE_SERVICES } from '@/data/services';
import { withBasePath } from '@/lib/assets';

const FALLBACK_SERVICE_IMAGES: Record<string, string> = {
  rotogravure: '/images/machine-gravure.jpg',
  cylinder: '/images/azin-engraving-line.jpg',
  'sleeve-unit': '/images/azin-shrink-labels.webp',
  'pvc-shrink-production': '/images/azin-film-rolls.webp',
};

interface ServiceDetailProps {
  params: { slug: string };
}

export default function ServiceDetailPage({ params }: ServiceDetailProps) {
  const { lang, dir, t, buttonUrl } = useSite();
  const isFa = lang === 'fa';
  const isRtl = dir === 'rtl';

  const cmsService = t.services.items.find((item) => item.id === params.slug);
  const staticService = CORE_SERVICES.find((item) => item.id === params.slug);

  if (!cmsService && !staticService) {
    return (
      <>
        <PageHero
          title={isFa ? 'خدمت پیدا نشد' : 'Service Not Found'}
          subtitle={
            isFa
              ? 'خدمتی با این نشانی پیدا نشد.'
              : 'The service you are looking for was not found.'
          }
          breadcrumbs={[
            { label: isFa ? 'صفحه اصلی' : 'Home', href: '/' },
            { label: isFa ? 'خدمات' : 'Services', href: '/services/' },
            { label: isFa ? 'خدمت پیدا نشد' : 'Service Not Found' },
          ]}
        />
        <section className="section-space bg-[var(--bg-main)]">
          <div className="shell">
            <p className="text-[var(--text-muted)]">
              {isFa ? 'خدمت معتبری پیدا نشد.' : 'No valid service found.'}
            </p>
          </div>
        </section>
      </>
    );
  }

  const title =
    cmsService?.title?.trim() ||
    staticService?.title[lang] ||
    staticService?.title.fa ||
    '';
  const code = cmsService?.code?.trim() || staticService?.code || '';
  const subtitle =
    cmsService?.subtitle?.trim() ||
    staticService?.subtitle[lang] ||
    staticService?.subtitle.fa ||
    '';
  const description =
    cmsService?.description?.trim() ||
    staticService?.description[lang] ||
    staticService?.description.fa ||
    '';
  const image =
    cmsService?.image?.trim() ||
    staticService?.image ||
    FALLBACK_SERVICE_IMAGES[params.slug] ||
    '/images/machine-gravure.jpg';
  const galleryCandidate = cmsService?.gallery?.length
    ? cmsService.gallery
    : staticService?.gallery?.length
      ? staticService.gallery
      : [image];
  const gallery = Array.from(
    new Set([image, ...galleryCandidate].filter((src): src is string => typeof src === 'string' && src.trim().length > 0)),
  );
  const specs = cmsService?.specs?.length
    ? cmsService.specs.map((spec) => ({
        label: String(spec.label ?? ''),
        value: String(spec.value ?? ''),
      }))
    : (staticService?.specs || []).map((spec) => ({
        label: spec.label[lang] || spec.label.fa,
        value: spec.value[lang] || spec.value.fa,
      }));

  // Free columns left after the last gallery tile in its final row, for
  // the md (2 cols, first tile spans 1) and lg (3 cols, first tile spans 2)
  // grids — computed by simulating placement so no row ends with empty cells.
  const galleryLastRowFree = (cols: number, firstSpan: number) => {
    let col = 0;
    let usedInLastRow = 0;
    gallery.forEach((_, i) => {
      const span = i === 0 ? firstSpan : 1;
      if (col + span > cols) col = 0;
      col += span;
      usedInLastRow = col;
      if (col === cols) col = 0;
    });
    return cols - usedInLastRow;
  };
  const galleryMdFree = galleryLastRowFree(2, 1);
  const galleryLgFree = galleryLastRowFree(3, 2);

  const breadcrumbs = [
    { label: isFa ? 'صفحه اصلی' : 'Home', href: '/' },
    { label: isFa ? 'خدمات' : 'Services', href: '/services/' },
    { label: title },
  ];

  return (
    <>
      <PageHero
        image={image}
        title={title}
        subtitle={subtitle}
        breadcrumbs={breadcrumbs}
        action={
          <Link
            href={buttonUrl(
              'serviceDetailQuote',
              '/contact/?product=' + encodeURIComponent(staticService?.title.fa || title),
            )}
            className="ds-btn ds-btn--lg ds-btn--primary"
          >
            <span>{isFa ? 'استعلام قیمت' : 'Request Quote'}</span>
            {isRtl ? (
              <ArrowUpLeft className="h-4 w-4" aria-hidden="true" />
            ) : (
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            )}
          </Link>
        }
      />

      <section className="section-space bg-[var(--bg-main)]">
        <div className="shell space-y-10">
          {/* Gallery */}
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {gallery.map((src, idx) => {
              const isLast = idx === gallery.length - 1;
              const lgSpan = isLast
                ? Math.min(3, (idx === 0 ? 2 : 1) + galleryLgFree)
                : idx === 0
                  ? 2
                  : 1;
              const spanClass = `${isLast && galleryMdFree > 0 ? 'md:col-span-2 ' : ''}${
                lgSpan === 3 ? 'lg:col-span-3' : lgSpan === 2 ? 'lg:col-span-2' : ''
              }`;
              return (
              <figure
                key={src}
                className={`group reveal-card relative overflow-hidden rounded-[var(--radius-card)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-[var(--shadow-card)] ${spanClass}`}
              >
                <div className="relative h-64 w-full overflow-hidden sm:h-72">
                  <img
                    src={withBasePath(src)}
                    alt={title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    loading="lazy"
                    decoding="async"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-6">
                    <span className="ds-badge ds-badge--solid mb-2">
                      {isFa
                        ? `تصویر ${String(idx + 1).padStart(2, '۰')}`
                        : `Photo ${String(idx + 1).padStart(2, '0')}`}
                    </span>
                    <figcaption className="space-y-1.5">
                      <h3 className="text-base font-extrabold leading-7 sm:text-lg">{title}</h3>
                      <RichText
                        value={subtitle}
                        dir={dir}
                        className="text-xs leading-6 text-white/80 sm:text-sm"
                      />
                    </figcaption>
                  </div>
                </div>
              </figure>
              );
            })}
          </div>

          {/* Description + Specs */}
          <div className="grid gap-8 md:grid-cols-2">
            <div className="min-w-0 space-y-5">
              <h2 className="section-title">{title}</h2>
              <p className="text-sm font-bold uppercase leading-6 tracking-wider text-[var(--accent)]">
                {code}
              </p>
              <RichText
                value={description}
                dir={dir}
                className="break-words text-sm leading-8 text-[var(--text-muted)] sm:text-base"
              />
            </div>

            <div className="ds-card reveal-card p-6 sm:p-7">
              <h3 className="mb-5 text-base font-extrabold leading-relaxed">
                {isFa ? 'توضیحات فنی' : 'Technical Specifications'}
              </h3>
              <dl className="grid gap-2.5 border-t border-[var(--border-subtle)] pt-4 sm:grid-cols-2">
                {specs.map((spec, index) => (
                  <div key={`${spec.label}-${index}`} className="ds-spec">
                    <dt className="ds-spec-label">{spec.label}</dt>
                    <dd className="ds-spec-value">{spec.value}</dd>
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
            <p className="mb-7 text-sm leading-7 text-[var(--text-muted)]">
              {isFa
                ? 'ابعاد تقریبی، میزان سفارش و توضیحات فنی را بفرستید تا قیمت دقیق را دریافت کنید.'
                : 'Send approximate dimensions, quantity and technical notes for an accurate quote.'}
            </p>
            <Link
              href={buttonUrl(
                'serviceDetailQuote',
                '/contact/?product=' + encodeURIComponent(staticService?.title.fa || title),
              )}
              className="inline-flex items-center gap-2 text-sm font-bold text-[var(--accent)] hover:underline"
            >
              <span>{isFa ? 'صفحه تماس و استعلام' : 'Contact & Inquiry Page'}</span>
              {isRtl ? (
                <ArrowUpLeft className="h-4 w-4" aria-hidden="true" />
              ) : (
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              )}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
