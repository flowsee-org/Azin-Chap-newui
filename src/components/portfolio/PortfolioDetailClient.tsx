'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  ArrowLeft2 as ArrowUpLeft,
  ArrowRight2 as ArrowUpRight,
  Buildings2 as Building2,
  Layer as Layers,
  BoxTick as PackageCheck,
} from 'iconsax-react';
import { useSite } from '@/context/SiteContext';
import { PageHero } from '@/components/layout/PageHero';
import { SectionHead } from '@/components/shared/SectionHead';
import { withBasePath } from '@/lib/assets';

function sanitizeRichHtml(value: string): string {
  return value
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/<(iframe|object|embed|form)\b[^>]*>[\s\S]*?<\/\1>/gi, '')
    .replace(/\s(on\w+|srcdoc)\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/(href|src)\s*=\s*("|')\s*javascript:[\s\S]*?\2/gi, '$1="#"');
}

export function PortfolioDetailClient({ slug }: { slug: string }) {
  const { lang, dir, t, openQuote } = useSite();
  const isRtl = dir === 'rtl';
  const isFa = lang === 'fa';

  const project = t.projects.items.find((item) => item.slug === slug) ?? t.projects.items[0];
  const related = project
    ? t.projects.items.filter((item) => item.slug !== project.slug).slice(0, 3)
    : [];
  const images = project
    ? Array.from(new Set([project.image, ...(project.gallery || [])].filter((src): src is string => Boolean(src))))
    : [];
  const [activeImage, setActiveImage] = useState(images[0] || '');

  useEffect(() => {
    setActiveImage(images[0] || '');
    // Reset gallery when navigating between project detail routes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug]);

  if (!project) return null;

  const videos = project.videos?.filter(Boolean) ?? [];
  const relatedProductHref = project.productSlug ? `/products/${project.productSlug}/` : '/products/';

  return (
    <>
      <PageHero
        image={t.projects.heroImage}
        title={project.title}
        subtitle={project.summary}
        breadcrumbs={[
          { label: isFa ? 'صفحه اصلی' : 'Home', href: '/' },
          { label: isFa ? 'محصول مرتبط' : 'Related product', href: relatedProductHref },
          { label: project.title },
        ]}
        action={
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => openQuote(project.title)}
              className="ds-btn ds-btn--lg ds-btn--primary"
            >
              <span>{t.quoteCta}</span>
              {isRtl ? <ArrowUpLeft className="h-4 w-4" aria-hidden="true" /> : <ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
            </button>
            <Link
              href={relatedProductHref}
              className="ds-btn ds-btn--lg ds-btn--on-dark"
            >
              {isRtl ? <ArrowRight className="h-4 w-4" aria-hidden="true" /> : <ArrowLeft className="h-4 w-4" aria-hidden="true" />}
              <span>{isFa ? 'مشاهده محصول مرتبط' : 'View related product'}</span>
            </Link>
          </div>
        }
      />

      <section className="section-space bg-[var(--bg-main)]">
        <div className="shell space-y-12">
          <div dir={dir} className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-start">
            <div className="min-w-0 space-y-4 lg:col-span-7">
              <div className="ds-media-frame flex aspect-[4/3] max-h-[620px] items-center justify-center p-4 shadow-[var(--shadow-card)] sm:p-8">
                <img
                  src={withBasePath(activeImage || project.image)}
                  alt={project.title}
                  className="h-full w-full object-contain"
                  decoding="async"
                />
              </div>

              {images.length > 1 && (
                <div className="no-scrollbar flex gap-3 overflow-x-auto pb-1">
                  {images.map((src, index) => (
                    <button
                      key={src + index}
                      type="button"
                      onClick={() => setActiveImage(src)}
                      aria-label={isFa ? `نمایش تصویر ${index + 1}` : `Show image ${index + 1}`}
                      aria-pressed={activeImage === src}
                      className={`h-[76px] w-[76px] shrink-0 overflow-hidden rounded-[var(--radius-control)] border-2 bg-[var(--bg-surface)] p-1.5 transition ${
                        activeImage === src
                          ? 'border-[var(--accent)] shadow-md'
                          : 'border-[var(--border-subtle)] opacity-75 hover:border-[var(--accent)]/50 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={withBasePath(src)}
                        alt={project.title}
                        className="h-full w-full object-contain"
                        loading="lazy"
                        decoding="async"
                      />
                    </button>
                  ))}
                </div>
              )}

              {videos.length > 0 && (
                <div className="grid gap-3 sm:grid-cols-2">
                  {videos.map((src, index) => (
                    <div key={src + index} className="ds-media-frame aspect-video bg-[var(--bg-overlay)]">
                      <video src={withBasePath(src)} controls playsInline className="h-full w-full" />
                    </div>
                  ))}
                </div>
              )}
            </div>

            <article className="min-w-0 space-y-6 lg:col-span-5">
              <div className="ds-card ds-card--panel space-y-4 p-6 sm:p-8">
                <div className="ds-badge ds-badge--accent">
                  <PackageCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{project.category}</span>
                </div>
                <h2 className="text-xl font-black leading-[1.8] text-[var(--text-primary)] sm:text-2xl">
                  {project.title}
                </h2>
                {project.summary && (
                  <p className="break-words text-sm leading-8 text-[var(--text-muted)]">{project.summary}</p>
                )}
              </div>

              <div className="ds-card ds-card--panel space-y-4 p-6 sm:p-8">
                <h2 className="flex items-center gap-2 text-base font-black text-[var(--text-primary)]">
                  <Layers className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                  {isFa ? 'مشخصات فنی' : 'Technical details'}
                </h2>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {[
                    [t.projects.materialLabel, project.material],
                    [t.projects.clientLabel, project.client],
                    [isFa ? 'دسته‌بندی' : 'Category', project.category],
                    [isFa ? 'شناسه پروژه' : 'Project reference', project.id],
                  ].map(([label, value], index) => (
                    <div key={index} className="ds-spec min-w-0">
                      <div className="ds-spec-label">{label}</div>
                      <div className="ds-spec-value break-words" dir="auto">
                        {value || '—'}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {project.content && (
                <div className="ds-card ds-card--panel p-6 sm:p-8">
                  <div
                    className="rich-content min-w-0 break-words text-sm leading-8"
                    dangerouslySetInnerHTML={{ __html: sanitizeRichHtml(project.content) }}
                  />
                </div>
              )}

              <div className="ds-spec flex items-center gap-2 !py-3 text-xs text-[var(--text-muted)]">
                <Building2 className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                <span>
                  {isFa
                    ? 'نمونه‌کارهای اجرایی آذین چاپ البرز'
                    : 'Azin Chap Alborz project portfolio'}
                </span>
              </div>
            </article>
          </div>

          {related.length > 0 && (
            <div className="space-y-7 border-t border-[var(--border-subtle)] pt-12">
              <SectionHead
                title={isFa ? 'نمونه‌کارهای مرتبط' : 'Related projects'}
                small
                className="mb-0"
              />
              <div className="grid auto-rows-fr grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/portfolio/${item.slug}/`}
                    className="ds-card ds-card--interactive reveal-card group flex h-full flex-col overflow-hidden text-inherit no-underline"
                  >
                    <div className="ds-card-media flex aspect-[4/3] items-center justify-center p-4">
                      <img
                        src={withBasePath(item.image)}
                        alt={item.title}
                        className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <div className="flex flex-1 flex-col gap-2 p-5">
                      <div className="text-xs font-bold text-[var(--accent)]">{item.category}</div>
                      <h3 className="ds-card-title text-base font-extrabold leading-7">
                        {item.title}
                      </h3>
                      <p className="line-clamp-2 text-xs leading-6 text-[var(--text-muted)] sm:text-sm">
                        {item.summary}
                      </p>
                      <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-xs font-bold text-[var(--accent)]">
                        {t.projects.inspectLabel}
                        {isRtl ? (
                          <ArrowUpLeft className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
