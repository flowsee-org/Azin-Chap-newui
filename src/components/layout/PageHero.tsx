'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowLeft2 as ChevronLeft, ArrowRight2 as ChevronRight } from 'iconsax-react';
import { useSite } from '@/context/SiteContext';
import { withBasePath } from '@/lib/assets';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  breadcrumbs: BreadcrumbItem[];
  action?: React.ReactNode;
  image?: string;
}

export function PageHero({ eyebrow, title, subtitle, breadcrumbs, action, image }: PageHeroProps) {
  const { t, siteContentReady, lang } = useSite();
  const pathname = usePathname() || '';

  const section = pathname.startsWith('/about')
    ? t.about
    : pathname.startsWith('/capabilities')
      ? t.capabilities
      : pathname.startsWith('/products')
        ? t.products
        : pathname.startsWith('/portfolio')
          ? t.projects
          : pathname.startsWith('/articles')
            ? t.blog
            : pathname.startsWith('/certifications')
              ? t.certificates
              : pathname.startsWith('/contact')
                ? t.contact
                : null;

  const heroImages =
    section && 'heroImages' in section && Array.isArray(section.heroImages)
      ? section.heroImages.filter((v): v is string => typeof v === 'string' && !!v.trim())
      : [];

  const primaryImage =
    image ||
    (section && 'heroImage' in section ? section.heroImage : '') ||
    t.hero.image ||
    '/images/machine-heliostar.jpg';

  const sources = Array.from(
    new Set([primaryImage, ...heroImages].filter((src): src is string => typeof src === 'string' && !!src.trim())),
  );

  const [active, setActive] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const sourceKey = sources.join('|');

  useEffect(() => {
    setActive(0);
  }, [sourceKey]);

  const move = (n: number) => setActive((v) => (v + n + sources.length) % sources.length);

  const onTouchStart = (event: React.TouchEvent<HTMLElement>) => {
    touchStartX.current = event.changedTouches[0]?.clientX ?? null;
  };

  const onTouchEnd = (event: React.TouchEvent<HTMLElement>) => {
    if (touchStartX.current === null) return;
    const delta = event.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 40 || sources.length < 2) return;
    move(delta < 0 ? 1 : -1);
  };

  return (
    <section
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      className="hero-banner hero-banner--page touch-pan-y"
    >
      {sources.map((src, index) => (
        <img
          key={src + index}
          src={withBasePath(src)}
          alt={title || 'Azin Chap Alborz'}
          className={`hero-media ${siteContentReady && index === active ? 'opacity-100' : 'opacity-0'}`}
          loading={index === 0 ? 'eager' : 'lazy'}
          decoding="async"
        />
      ))}
      <div className="hero-scrim" aria-hidden="true" />

      {sources.length > 1 && (
        <>
          <div className="absolute inset-x-0 top-1/2 z-20 hidden -translate-y-1/2 items-center justify-between px-5 md:flex">
            <button
              type="button"
              onClick={() => move(1)}
              aria-label={lang === 'fa' ? 'تصویر بعدی' : 'Next image'}
              className="grid h-11 w-11 place-items-center rounded-full border border-white/40 bg-black/25 text-white backdrop-blur-sm transition hover:bg-black/50"
            >
              <ChevronRight className="h-6 w-6" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => move(-1)}
              aria-label={lang === 'fa' ? 'تصویر قبلی' : 'Previous image'}
              className="grid h-11 w-11 place-items-center rounded-full border border-white/40 bg-black/25 text-white backdrop-blur-sm transition hover:bg-black/50"
            >
              <ChevronLeft className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
          <div className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2">
            {sources.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setActive(index)}
                aria-label={lang === 'fa' ? `نمایش تصویر ${index + 1}` : `Show image ${index + 1}`}
                className={`h-2 rounded-full transition-all ${
                  index === active ? 'w-7 bg-white' : 'w-2 bg-white/55 hover:bg-white'
                }`}
              />
            ))}
          </div>
        </>
      )}

      <div className="shell relative z-10 w-full py-14 md:py-16 lg:py-20">
        {breadcrumbs.length > 0 && (
          <nav aria-label={lang === 'fa' ? 'مسیر صفحه' : 'Breadcrumb'} className="mb-5">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-white/75 sm:text-sm">
              {breadcrumbs.map((crumb, index) => (
                <li key={`${crumb.label}-${index}`} className="inline-flex items-center gap-2">
                  {index > 0 && <span aria-hidden="true" className="text-white/40">/</span>}
                  {crumb.href ? (
                    <Link href={crumb.href} className="transition hover:text-white">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="line-clamp-1 max-w-[60vw] text-white/90">
                      {crumb.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        <div className="max-w-4xl">
          {eyebrow?.trim() && (
            <div className="mb-3 text-xs font-extrabold uppercase tracking-[0.14em] text-[var(--accent-on-dark)]">
              {eyebrow}
            </div>
          )}
          <h1 className="hero-title-shadow text-2xl font-black leading-[1.55] text-white sm:text-4xl sm:leading-[1.4] lg:text-[54px] lg:leading-[1.3]">
            {title}
          </h1>
          {subtitle?.trim() && (
            <p className="mt-4 max-w-3xl text-sm leading-8 text-white/85 sm:text-base sm:leading-9">
              {subtitle}
            </p>
          )}
          {action && <div className="mt-7 flex flex-wrap items-center gap-3">{action}</div>}
        </div>
      </div>
    </section>
  );
}
