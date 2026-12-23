'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  ArrowLeft2 as ArrowUpLeft,
  ArrowRight2 as ArrowUpRight,
  Award,
  Layer as Layers,
  Printer,
  RecordCircle as Disc,
} from 'iconsax-react';
import { useSite } from '@/context/SiteContext';
import { PartnerLogosMarquee } from '@/components/shared/PartnerLogosMarquee';
import { BASE_PATH, withBasePath } from '@/lib/assets';
import { resolveArticleCover } from '@/lib/articleMedia';

type PublicArticle = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  publishedAt: string;
  readTimeMinutes: number;
  tags: string[];
  coverImage: string;
};

const HERO_FALLBACK_IMAGE = '/images/machine-gravure.jpg';

const SERVICE_IMAGES: Record<string, string> = {
  rotogravure: '/images/machine-gravure.jpg',
  lamination: '/images/facility-drupa.jpg',
  'shrink-sleeve': '/images/product-all.webp',
};

const FEATURE_IMAGES = [
  '/images/machine-gravure.jpg',
  '/images/azin-shrink-labels.webp',
  '/images/azin-labels-rolls.webp',
];

export function HomeClient() {
  const { lang, dir, openQuote, t, buttonUrl } = useSite();
  const isRtl = dir === 'rtl';
  const isFa = lang === 'fa';

  const [heroSlide, setHeroSlide] = useState(0);
  const heroTouchStartX = useRef<number | null>(null);
  const [newsArticles, setNewsArticles] = useState<PublicArticle[]>([]);

  const cmsHeroImages = (t.hero.images || []).filter((src) => typeof src === 'string' && src.trim());
  const customHeroImage =
    t.hero.image && t.hero.image.trim() && t.hero.image !== '/images/hero.jpg' ? t.hero.image : '';
  const heroSources = Array.from(
    new Set(cmsHeroImages.length > 0 ? cmsHeroImages : [customHeroImage || HERO_FALLBACK_IMAGE]),
  );
  const heroSourceKey = heroSources.join('|');

  const serviceItems = t.services.items.slice(0, 3);
  const whyItems = t.whyUs.items.slice(0, 3);
  const productCards = t.products.items.slice(0, 8);
  const visionIcons = [Disc, Layers, Award];

  const divisions = [
    {
      title: isFa ? 'چاپ و لمینت' : 'Printing & Lamination',
      href: '/capabilities/',
      image: FEATURE_IMAGES[0],
    },
    {
      title: isFa ? 'فیلم و لیبل شرینک' : 'Shrink Film & Labels',
      href: '/products/',
      image: FEATURE_IMAGES[1],
    },
    {
      title: isFa ? 'نمونه‌کارها و مشتریان' : 'Portfolio & Clients',
      href: '/portfolio/',
      image: FEATURE_IMAGES[2],
    },
  ];

  useEffect(() => {
    setHeroSlide(0);
  }, [heroSourceKey]);

  useEffect(() => {
    let cancelled = false;
    setNewsArticles([]);
    fetch(`${BASE_PATH}/api/public/articles?locale=${lang}`, { cache: 'no-store' })
      .then(async (response) => {
        if (!response.ok) throw new Error('Articles unavailable');
        return response.json();
      })
      .then((payload) => {
        if (cancelled) return;
        setNewsArticles(Array.isArray(payload.items) ? payload.items.slice(0, 3) : []);
      })
      .catch(() => {
        if (!cancelled) setNewsArticles([]);
      });
    return () => {
      cancelled = true;
    };
  }, [lang]);

  const onHeroTouchStart = (event: React.TouchEvent<HTMLElement>) => {
    heroTouchStartX.current = event.changedTouches[0]?.clientX ?? null;
  };

  const onHeroTouchEnd = (event: React.TouchEvent<HTMLElement>) => {
    if (heroTouchStartX.current === null) return;
    const delta = event.changedTouches[0].clientX - heroTouchStartX.current;
    heroTouchStartX.current = null;
    if (Math.abs(delta) < 40 || heroSources.length < 2) return;
    setHeroSlide((value) => (value + (delta < 0 ? 1 : -1) + heroSources.length) % heroSources.length);
  };

  const formatNewsDate = (value: string): string => {
    if (!value) return '';
    const parsed = new Date(value);
    if (Number.isNaN(parsed.getTime())) return value;
    try {
      return new Intl.DateTimeFormat(isFa ? 'fa-IR' : 'en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }).format(parsed);
    } catch {
      return value;
    }
  };

  const newsItems =
    newsArticles.length > 0
      ? newsArticles.map((article, index) => ({
          key: article.id || article.slug || `article-${index}`,
          title: article.title,
          date: formatNewsDate(article.publishedAt),
          href: `/articles/${article.slug || article.id}/`,
          image: article.coverImage || resolveArticleCover(article, index),
        }))
      : t.blog.items.slice(0, 3).map((item, index) => ({
          key: item.id || `blog-${index}`,
          title: item.title,
          date: item.date,
          href: '/articles/',
          image: item.image || resolveArticleCover(item, index),
        }));

  const arrowIcon = isRtl ? (
    <ArrowUpLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
  ) : (
    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
  );

  return (
    <>
      {/* 1. HERO — full-bleed media with red headline (Niaar hero) */}
      <section
        id="hero"
        onTouchStart={onHeroTouchStart}
        onTouchEnd={onHeroTouchEnd}
        className="hero-banner home-hero touch-pan-y"
      >
        {heroSources.map((src, index) => (
          <img
            key={src + index}
            src={withBasePath(src)}
            alt={
              isFa
                ? 'خط چاپ روتوگراور ۷ و ۸ رنگ آذین چاپ البرز'
                : 'Azin Chap Alborz Rotogravure Line'
            }
            className={`hero-media ${index === heroSlide ? 'opacity-100' : 'opacity-0'}`}
            fetchPriority={index === 0 ? 'high' : 'auto'}
            decoding="async"
          />
        ))}
        <div className="hero-scrim" aria-hidden="true" />

        {heroSources.length > 1 && (
          <>
            <div className="absolute inset-x-0 top-1/2 z-20 hidden -translate-y-1/2 items-center justify-between px-5 md:flex">
              <button
                type="button"
                onClick={() => setHeroSlide((value) => (value + 1) % heroSources.length)}
                aria-label={isFa ? 'تصویر بعدی' : 'Next hero image'}
                className="grid h-11 w-11 place-items-center rounded-full border border-white/40 bg-black/35 text-white transition hover:bg-black/60"
              >
                <ArrowRight className="h-6 w-6" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setHeroSlide((value) => (value - 1 + heroSources.length) % heroSources.length)}
                aria-label={isFa ? 'تصویر قبلی' : 'Previous hero image'}
                className="grid h-11 w-11 place-items-center rounded-full border border-white/40 bg-black/35 text-white transition hover:bg-black/60"
              >
                <ArrowLeft className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>
            <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 items-center">
              {heroSources.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setHeroSlide(index)}
                  aria-label={isFa ? `نمایش تصویر ${index + 1}` : `Show hero image ${index + 1}`}
                  className="grid h-11 w-11 place-items-center"
                >
                  <span
                    className={`block h-2 rounded-full transition-all ${
                      index === heroSlide ? 'w-7 bg-white' : 'w-2 bg-white/55'
                    }`}
                  />
                </button>
              ))}
            </div>
          </>
        )}

        <div className="shell relative z-10 w-full">
          <div className="mb-10 text-white lg:mb-36">
            {t.hero.eyebrow && <div className="home-hero-eyebrow">{t.hero.eyebrow}</div>}
            <h1 className="home-hero-title mb-6">{t.hero.title}</h1>
            <p className="home-hero-lede">{t.hero.subtitle}</p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button type="button" onClick={() => openQuote()} className="hero-cta-primary">
                <span>{t.hero.primaryCta}</span>
                {arrowIcon}
              </button>
              <Link href={buttonUrl('heroPortfolio', '/portfolio/')} className="hero-cta-secondary">
                <span>{t.hero.secondaryCta}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CLIENT LOGO STRIP */}
      <PartnerLogosMarquee lang={lang} variant="strip" />

      {/* 3. INTRO PROSE */}
      <section
        className="home-intro"
        aria-label={isFa ? 'معرفی آذین چاپ البرز' : 'About Azin Chap Alborz'}
      >
        <div className="shell">
          <p className="home-intro-text">{t.about.storyParagraphs?.[0]}</p>
        </div>
      </section>

      {/* 4. TRENDING SERVICES + BRAND MARQUEE */}
      <section className="niaar-home-trending" aria-labelledby="home-services-title">
        <div className="shell">
          <h2 id="home-services-title" className="section-title mb-10">
            {t.services.title}
          </h2>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {serviceItems.map((service) => (
              <Link
                key={service.id}
                href="/capabilities/#capability-lines"
                className="trending-card group"
              >
                <div className="trending-card-media">
                  <img
                    src={withBasePath(SERVICE_IMAGES[service.id] || '/images/machine-heliostar.jpg')}
                    alt={service.title}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="trending-card-shade" aria-hidden="true" />
                <div className="trending-card-copy">
                  <h3 className="trending-card-title">{service.title}</h3>
                  <span className="trending-card-view">
                    <span>{isFa ? 'مشاهده' : 'View'}</span>
                    {arrowIcon}
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div role="region" aria-label={t.brands.title}>
            <PartnerLogosMarquee lang={lang} variant="cards" />
          </div>
        </div>
      </section>

      {/* 5. VISION & MISSIONS */}
      <div className="home-vision-strip">
        <img
          src={withBasePath('/images/machine-heliostar.jpg')}
          alt={isFa ? 'ماشین چاپ روتوگراور آذین چاپ البرز' : 'Azin Chap Alborz rotogravure press'}
          loading="lazy"
          decoding="async"
        />
      </div>

      <section className="home-vision" aria-labelledby="home-vision-title">
        <div className="shell">
          <div className="home-vision-grid">
            <div className="home-vision-intro">
              <h2 id="home-vision-title" className="section-title section-title--sm">
                {isFa ? 'ماموریت و چشم‌انداز' : 'Vision & Missions'}
              </h2>
              <p className="mt-5 text-base font-medium leading-[2.05] text-[var(--text-primary)]">
                {t.about.missionTitle}
              </p>
              <p className="mt-4 text-sm leading-8 text-[var(--text-muted)]">
                {t.about.missionCards?.[0]?.description}
              </p>

              <div className="home-metrics">
                {t.about.stats.map((stat) => (
                  <div key={stat.value}>
                    <div className="home-metric-value">{stat.value}</div>
                    <div className="home-metric-label">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="home-vision-features">
              {whyItems.map((item, index) => {
                const Icon = visionIcons[index] || Award;
                return (
                  <div key={item.num || item.title} className="vision-feature">
                    <div className="vision-feature-icon">
                      <Icon className="h-9 w-9" aria-hidden="true" />
                    </div>
                    <h3 className="vision-feature-title">{item.title}</h3>
                    <p className="vision-feature-text">{item.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 6. PRODUCT CATEGORIES / PRODUCT GRID */}
      <section className="home-products" aria-labelledby="home-products-title">
        <div className="shell">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <h2 id="home-products-title" className="section-title">
              {t.categories.title}
            </h2>
            <Link
              href={buttonUrl('homeProducts', '/products/')}
              className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 text-sm font-bold text-[var(--accent)] hover:underline"
            >
              <span>{t.categories.allLabel}</span>
              {arrowIcon}
            </Link>
          </div>

          <div className="home-products-grid">
            <Link href="/products/" className="home-products-feature group">
              <img
                src={withBasePath('/images/product-all.webp')}
                alt={t.categories.allLabel}
                loading="lazy"
                decoding="async"
              />
              <span className="home-products-feature-label">
                <span>{t.categories.allLabel}</span>
                {arrowIcon}
              </span>
            </Link>

            <div className="home-products-cards">
              {productCards.map((product) => (
                <Link
                  key={product.slug}
                  href={`/products/${product.slug}/`}
                  title={product.title}
                  className="product-mini-card group"
                >
                  <span className="product-mini-media">
                    <img
                      src={withBasePath(product.image)}
                      alt={product.title}
                      loading="lazy"
                      decoding="async"
                    />
                  </span>
                  <span className="product-mini-label">{product.title}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. DIVISIONS + LATEST NEWS */}
      <div className="home-wrapper">
        <div className="shell">
          <section className="home-divisions" aria-labelledby="home-divisions-title">
            <h2 id="home-divisions-title" className="section-title mb-10">
              {isFa ? 'حوزه‌های فعالیت' : 'Our Divisions'}
            </h2>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6">
              {divisions.map((division) => (
                <Link key={division.href} href={division.href} className="division-card group">
                  <img
                    src={withBasePath(division.image)}
                    alt={division.title}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="division-card-overlay" aria-hidden="true" />
                  <span className="division-card-title">{division.title}</span>
                </Link>
              ))}
            </div>
          </section>

          <section aria-labelledby="home-news-title">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
              <h2 id="home-news-title" className="section-title">
                {isFa ? 'آخرین اخبار و مقالات' : 'Latest News & Articles'}
              </h2>
              <Link
                href="/articles/"
                className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 text-sm font-bold text-[var(--accent)] hover:underline"
              >
                <span>{t.blog.allCategoriesLabel}</span>
                {arrowIcon}
              </Link>
            </div>

            <div className="grid grid-cols-12 gap-6">
              {newsItems.map((post) => (
                <article
                  key={post.key}
                  className="news-card group col-span-12 flex flex-col md:col-span-4"
                >
                  <Link
                    href={post.href}
                    tabIndex={-1}
                    aria-hidden="true"
                    className="block aspect-square overflow-hidden bg-[var(--bg-ash)]"
                  >
                    <img
                      src={withBasePath(post.image)}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </Link>
                  <div className="news-card-box relative z-10 mx-auto flex w-full max-w-none flex-1 flex-col p-5 pt-4 lg:mt-[-40px] lg:max-w-[90%] lg:p-8 lg:pt-6">
                    <div className="news-card-date">{post.date}</div>
                    <Link href={post.href} className="news-card-title">
                      {post.title}
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
