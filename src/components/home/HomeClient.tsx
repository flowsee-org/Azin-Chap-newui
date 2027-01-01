'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  ArrowLeft2 as ArrowUpLeft,
  ArrowRight2 as ArrowUpRight,
  Clock,
  Send as Mail,
  Location as MapPin,
  Call as Phone,
} from 'iconsax-react';
import { useSite } from '@/context/SiteContext';
import { BASE_PATH, withBasePath } from '@/lib/assets';
import { ArticleCard, type ArticleCardItem } from '@/components/shared/ArticleCard';
import { SectionHead } from '@/components/shared/SectionHead';
import { RichText } from '@/components/shared/RichText';
import { ProcessTimeline } from '@/components/shared/ProcessTimeline';
import { ContactInquiryForm } from '@/components/shared/ContactInquiryForm';
import { getContactView } from '@/lib/contact';
import { isArchivedProductSlug } from '@/data/siteData';
import { CORE_SERVICES } from '@/data/services';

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
  category?: string;
  featured?: boolean;
};

type PublicProduct = {
  slug: string;
  title: { fa?: string; en?: string } | string;
  coverImage?: string;
  shortDescription?: { fa?: string; en?: string } | string;
};

const HERO_FALLBACK_IMAGE = '/images/machine-gravure.jpg';

export function HomeClient() {
  const { lang, dir, openQuote, t, buttonUrl } = useSite();
  const isRtl = dir === 'rtl';
  const isFa = lang === 'fa';
  const contact = getContactView(t, lang);

  const [heroSlide, setHeroSlide] = useState(0);
  const heroTouchStartX = useRef<number | null>(null);
  const newsTrackRef = useRef<HTMLDivElement>(null);

  const scrollNews = (direction: 1 | -1) => {
    const track = newsTrackRef.current;
    if (!track) return;
    const amount = Math.max(260, Math.round(track.clientWidth * 0.8));
    track.scrollBy({ left: isRtl ? -direction * amount : direction * amount, behavior: 'smooth' });
  };
  const [newsArticles, setNewsArticles] = useState<PublicArticle[]>([]);
  const [apiProducts, setApiProducts] = useState<PublicProduct[] | null>(null);

  const cmsHeroImages = (t.hero.images || []).filter((src) => typeof src === 'string' && src.trim());
  const customHeroImage =
    t.hero.image && t.hero.image.trim() && t.hero.image !== '/images/hero.jpg' ? t.hero.image : '';
  const heroSources = Array.from(
    new Set(cmsHeroImages.length > 0 ? cmsHeroImages : [customHeroImage || HERO_FALLBACK_IMAGE]),
  );
  const heroSourceKey = heroSources.join('|');

  const productCards = (
    apiProducts && apiProducts.length > 0
      ? apiProducts.map((product) => ({
          slug: product.slug,
          title:
            typeof product.title === 'string'
              ? product.title
              : product.title?.[lang] || product.title?.fa || '',
          image:
            product.coverImage ||
            t.products.items.find((item) => item.slug === product.slug)?.image ||
            '/images/azin-labels-rolls.webp',
        }))
      : t.products.items.map((product) => ({
          slug: product.slug,
          title: product.title,
          image: product.image,
        }))
  )
    .filter((product) => product.slug && product.title && !isArchivedProductSlug(product.slug))
    .slice(0, 8);

  // The tile grid is 4 columns wide on desktop (2 on smaller screens), so
  // top the last row up to a multiple of 4 with "all products" tiles —
  // otherwise a live catalogue of 7 leaves an empty grid slot.
  const productFillerCount = (4 - (productCards.length % 4)) % 4;

  useEffect(() => {
    setHeroSlide(0);
  }, [heroSourceKey]);

  useEffect(() => {
    let cancelled = false;
    setNewsArticles([]);
    fetch(`${BASE_PATH}/api/public/articles?locale=${lang}&limit=8`, { cache: 'no-store' })
      .then(async (response) => {
        if (!response.ok) throw new Error('Articles unavailable');
        return response.json();
      })
      .then((payload) => {
        if (cancelled) return;
        setNewsArticles(Array.isArray(payload.items) ? payload.items.slice(0, 8) : []);
      })
      .catch(() => {
        if (!cancelled) setNewsArticles([]);
      });
    return () => {
      cancelled = true;
    };
  }, [lang]);

  useEffect(() => {
    let cancelled = false;
    fetch(`${BASE_PATH}/api/public/content?type=products`, { cache: 'no-store' })
      .then(async (response) => {
        if (!response.ok) throw new Error('Products unavailable');
        return response.json();
      })
      .then((payload) => {
        if (cancelled) return;
        setApiProducts(Array.isArray(payload.items) ? payload.items : []);
      })
      .catch(() => {
        if (!cancelled) setApiProducts([]);
      });
    return () => {
      cancelled = true;
    };
  }, []);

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

  const newsItems: ArticleCardItem[] =
    newsArticles.length > 0
      ? newsArticles.map((article) => ({
          id: article.id,
          slug: article.slug,
          title: article.title,
          excerpt: article.excerpt,
          category: article.category || '',
          date: formatNewsDate(article.publishedAt),
          coverImage: article.coverImage,
          featured: article.featured,
        }))
      : t.blog.items.slice(0, 8).map((item) => ({
          id: item.id,
          title: item.title,
          excerpt: item.excerpt,
          category: item.category,
          date: item.date,
          coverImage: item.image,
          featured: item.featured,
        }));

  // Same editable phone lines as the contact page: itemized, tap-to-call numbers.
  const phoneLines = contact.phoneLines;

  const factoryMapLinks = [
    { label: isFa ? 'گوگل مپ' : 'Google Maps', href: contact.map.links.google },
    { label: isFa ? 'بلد' : 'Balad', href: contact.map.links.balad },
    { label: isFa ? 'نشان' : 'Neshan', href: contact.map.links.neshan },
  ];

  const arrowIcon = isRtl ? (
    <ArrowUpLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
  ) : (
    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
  );

  return (
    <>
      {/* 1. HERO */}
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
          <div className="home-hero-copy text-white">
            <h1 className="home-hero-title">{t.hero.title}</h1>
            <RichText
              value={t.hero.subtitle}
              dir={dir}
              className="home-hero-lede"
            />
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button type="button" onClick={() => openQuote()} className="ds-btn ds-btn--lg ds-btn--primary">
                <span>{t.hero.primaryCta}</span>
                {arrowIcon}
              </button>
              <Link href={buttonUrl('heroPortfolio', '/products/')} className="ds-btn ds-btn--lg ds-btn--on-dark">
                <span>{t.hero.secondaryCta}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PRODUCTS */}
      <section className="home-products" aria-labelledby="home-products-title">
        <div className="shell">
          <SectionHead
            id="home-products-title"
            title={t.categories.title}
            subtitle={t.categories.subtitle}
            action={
              <Link
                href={buttonUrl('homeProducts', '/products/')}
                className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 text-sm font-bold text-[var(--accent)] hover:underline"
              >
                <span>{t.categories.allLabel}</span>
                {arrowIcon}
              </Link>
            }
          />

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
              {Array.from({ length: productFillerCount }).map((_, index) => (
                <Link
                  key={`all-products-filler-${index}`}
                  href="/products/"
                  title={t.categories.allLabel}
                  className="product-mini-card group"
                >
                  <span className="product-mini-media">
                    <img
                      src={withBasePath('/images/product-all.webp')}
                      alt={t.categories.allLabel}
                      loading="lazy"
                      decoding="async"
                    />
                  </span>
                  <span className="product-mini-label">{t.categories.allLabel}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. SERVICES */}
      <section
        id="services"
        className="section-space border-t border-[var(--border-subtle)] bg-[var(--bg-main)]"
        aria-labelledby="home-services-title"
      >
        <div className="shell">
          <SectionHead
            id="home-services-title"
            title={t.services.title}
            subtitle={t.services.subtitle}
            action={
              <Link
                href={buttonUrl('homeCapabilities', '/services/')}
                className="ds-link-inline"
              >
                <span>{isFa ? 'مشاهده همه خدمات' : 'View all services'}</span>
                {arrowIcon}
              </Link>
            }
          />

          <div className="grid gap-5 md:grid-cols-2">
            {t.services.items.map((service) => {
              const coreService = CORE_SERVICES.find((item) => item.id === service.id);
              const serviceImage =
                service.image ||
                service.gallery?.[0] ||
                coreService?.image ||
                '/images/machine-gravure.jpg';
              return (
                <Link
                  key={service.id}
                  href={`/services/${service.id}`}
                  className="ds-card ds-card--interactive reveal-card group flex flex-col overflow-hidden text-inherit no-underline"
                >
                  <div className="ds-card-media relative">
                    <img
                      src={withBasePath(serviceImage)}
                      alt={service.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="ds-badge ds-badge--overlay absolute start-3 top-3">
                      {service.code}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col gap-2.5 p-5 sm:p-6">
                    <span className="block text-base font-extrabold leading-7 text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent)] sm:text-lg">
                      {service.title}
                    </span>
                    <RichText
                      value={service.subtitle}
                      dir={dir}
                      className="text-xs font-bold leading-6 text-[var(--accent)]"
                    />
                    <RichText
                      value={service.description}
                      dir={dir}
                      className="line-clamp-3 break-words text-xs leading-7 text-[var(--text-muted)] sm:text-sm"
                    />
                    {service.specs.length > 0 && (
                      <dl className="mt-auto grid gap-2.5 border-t border-[var(--border-subtle)] pt-4 sm:grid-cols-2">
                        {service.specs.slice(0, 2).map((spec, index) => (
                          <div key={index} className="ds-spec">
                            <dt className="ds-spec-label">{spec.label}</dt>
                            <dd className="ds-spec-value">{spec.value}</dd>
                          </div>
                        ))}
                      </dl>
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. ABOUT SUMMARY — short preview only: the full story, mission and
          vision, stats and competitive advantages live on the About page. */}
      <section className="section-space bg-[var(--bg-soft)]" aria-labelledby="home-about-title">
        <div className="shell grid items-center gap-10 lg:grid-cols-2">
          <div>
            <SectionHead
              id="home-about-title"
              title={isFa ? 'درباره آذین چاپ البرز' : 'About Azin Chap Alborz'}
              subtitle={
                isFa
                  ? 'شرکت صنایع بسته‌بندی آذین چاپ البرز (تأسیس ۱۳۸۸) در شهرک صنعتی کاسپین قزوین، تولیدکننده فیلم PVC شرینک با عرض ۹۰۰ میلی‌متر و دارای خطوط چاپ روتوگراور ۷ و ۸ رنگ است. برای آشنایی بیشتر با پیشینه، زیرساخت‌ها و توانمندی‌های تولیدی مجموعه، صفحهٔ درباره‌ما را ببینید.'
                  : 'Azin Chap Alborz Packaging Industry (established in 1388 / 2009) in Caspian Industrial City, Qazvin, produces 900mm PVC shrink film and runs 7 & 8-color rotogravure printing lines. Visit the About page for our background, facilities and production capabilities.'
              }
            />
            <Link href="/about/" className="ds-btn ds-btn--primary">
              <span>{isFa ? 'بیشتر بدانید' : 'Learn more'}</span>
              {arrowIcon}
            </Link>
          </div>
          <div className="ds-media-frame">
            <img
              src={withBasePath(t.about.facilityImage)}
              alt={isFa ? 'نمای کارخانه آذین چاپ البرز' : 'Azin Chap Alborz factory'}
              className="h-72 w-full object-cover sm:h-96"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </section>

      {/* 5. TIMELINE / ROADMAP */}
      <section id="timeline" className="section-space scroll-mt-24 bg-[var(--bg-main)]" aria-labelledby="home-timeline-title">
        <div className="shell">
          <SectionHead
            id="home-timeline-title"
            title={t.timeline.title}
            subtitle={t.timeline.subtitle}
          />

          <ProcessTimeline dir={dir} isFa={isFa} steps={t.timeline.steps} />
        </div>
      </section>

      {/* 6. CONTACT */}
      <section id="contact" className="section-space bg-[var(--bg-soft)]" aria-labelledby="home-contact-title">
        <div className="shell">
          <SectionHead
            id="home-contact-title"
            title={t.contact.title}
            subtitle={t.contact.subtitle}
            action={
              <Link href={buttonUrl('homeContact', '/contact/')} className="ds-link-inline">
                <span>{isFa ? 'تماس با ما' : 'Contact us'}</span>
                {arrowIcon}
              </Link>
            }
          />

          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="flex flex-col gap-4 lg:col-span-5 lg:h-full lg:justify-between">
            <div className="ds-card flex items-start gap-3 p-6 sm:gap-4">
              <span className="ds-icon-box">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h3 className="text-base font-bold text-[var(--text-primary)]">{t.contact.addressLabel}</h3>
                <p className="mt-1.5 text-sm leading-7 text-[var(--text-muted)]">{t.contact.addressValue}</p>
                <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-xs font-bold">
                  {factoryMapLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--accent)] transition-colors hover:underline"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="ds-card flex items-start gap-3 p-6 sm:gap-4">
              <span className="ds-icon-box">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="text-base font-bold text-[var(--text-primary)]">{t.contact.phoneLabel}</h3>
                <ul className="mt-2.5 space-y-2.5">
                  {phoneLines.map((line, index) => (
                    <li
                      key={`${line.label}-${index}`}
                      className="flex flex-wrap items-baseline gap-x-2 text-xs sm:text-sm"
                    >
                      <span className="text-[var(--text-muted)]">{line.label}:</span>
                      {line.href ? (
                        <a
                          href={line.href}
                          dir="ltr"
                          className="whitespace-nowrap font-bold text-[var(--text-primary)] transition-colors hover:text-[var(--accent)]"
                        >
                          {line.display}
                        </a>
                      ) : (
                        <span dir="ltr" className="whitespace-nowrap font-bold text-[var(--text-primary)]">
                          {line.display}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <a
              href={`mailto:${contact.email}`}
              className="ds-card ds-card--interactive flex items-start gap-3 p-6 sm:gap-4"
            >
              <span className="ds-icon-box">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <h3 className="text-base font-bold text-[var(--text-primary)]">{t.contact.emailLabel}</h3>
                <span className="mt-1.5 block text-sm leading-7 text-[var(--text-muted)]" dir="ltr">
                  {contact.email}
                </span>
              </span>
            </a>

            <div className="ds-card flex items-start gap-3 p-6 sm:gap-4">
              <span className="ds-icon-box">
                <Clock className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h3 className="text-base font-bold text-[var(--text-primary)]">{t.contact.hoursLabel}</h3>
                <p className="mt-1.5 text-sm leading-7 text-[var(--text-muted)]">{t.contact.hoursValue.split('|').map((part) => part.trim()).filter(Boolean).map((part) => (
                  <span key={part} className="block">{part}</span>
                ))}</p>
                <a
                  href={contact.whatsapp.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-block text-xs font-bold text-[var(--accent)] transition-colors hover:underline"
                >
                  {contact.whatsapp.label}: <bdi dir="ltr">{contact.whatsapp.display}</bdi>
                </a>
              </div>
            </div>
            </div>

            <div className="ds-card ds-card--panel reveal-card order-[-1] p-6 sm:p-9 lg:order-none lg:col-span-7 lg:p-10">
              <h2 className="section-title section-title--sm mb-7">{t.contact.formTitle}</h2>
              <ContactInquiryForm source="HOME_CONTACT" />
            </div>
          </div>
        </div>
      </section>{/* 7. LATEST ARTICLES */}
      <section className="section-space bg-[var(--bg-main)]" aria-labelledby="home-news-title">
        <div className="shell">
          <SectionHead
            id="home-news-title"
            title={isFa ? 'آخرین اخبار و مقالات' : 'Latest News & Articles'}
            subtitle={t.blog.subtitle}
            action={
              <div className="flex items-center gap-3">
                {newsItems.length > 4 && (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => scrollNews(-1)}
                      className="timeline-nav-btn"
                      aria-label={isFa ? 'مقالات قبلی' : 'Previous articles'}
                    >
                      {isRtl ? <ArrowRight className="h-4 w-4" aria-hidden="true" /> : <ArrowLeft className="h-4 w-4" aria-hidden="true" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollNews(1)}
                      className="timeline-nav-btn"
                      aria-label={isFa ? 'مقالات بعدی' : 'Next articles'}
                    >
                      {isRtl ? <ArrowLeft className="h-4 w-4" aria-hidden="true" /> : <ArrowRight className="h-4 w-4" aria-hidden="true" />}
                    </button>
                  </div>
                )}
                <Link href="/articles/" className="ds-link-inline">
                  <span>{t.blog.allCategoriesLabel}</span>
                  {arrowIcon}
                </Link>
              </div>
            }
          />

          {/* Horizontal snap carousel: card width adapts to the viewport
              (1 / 2 / 3 / 4 visible), arrows scroll one page at a time.
              Only the first 8 ordered articles are ever fetched. */}
          <div
            ref={newsTrackRef}
            className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto pb-1"
            role="list"
            aria-label={isFa ? 'آخرین اخبار و مقالات' : 'Latest news and articles'}
          >
            {newsItems.map((post, index) => (
              <div
                key={post.id || post.slug || `article-${index}`}
                role="listitem"
                className="w-[85%] shrink-0 snap-start sm:w-[46%] lg:w-[31%] xl:w-[calc(25%-0.94rem)]"
              >
                <ArticleCard article={post} index={index} />
              </div>
            ))}
          </div>
        </div>
      </section>

      
    </>
  );
}
