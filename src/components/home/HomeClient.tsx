'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  ArrowLeft2 as ArrowUpLeft,
  ArrowRight2 as ArrowUpRight,
  BoxTick as PackageCheck,
  Cut as Scissors,
  Eye,
  Flag,
  MagicStar as Sparkles,
  MessageText as MessageSquareText,
  Printer,
  RecordCircle as Disc,
  TickCircle as CheckCircle2,
} from 'iconsax-react';
import { useSite } from '@/context/SiteContext';
import { BASE_PATH, withBasePath } from '@/lib/assets';
import { ArticleCard, type ArticleCardItem } from '@/components/shared/ArticleCard';
import { SectionHead } from '@/components/shared/SectionHead';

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

type TimelineCard = {
  step: string;
  title: string;
  duration: string;
  desc: string;
  icon: React.ReactNode;
  pending?: boolean;
};

const HERO_FALLBACK_IMAGE = '/images/machine-gravure.jpg';

const SERVICE_IMAGES: Record<string, string> = {
  rotogravure: '/images/machine-gravure.jpg',
  cylinder: '/images/azin-engraving-line.jpg',
  'sleeve-unit': '/images/azin-shrink-labels.webp',
  'pvc-shrink-production': '/images/azin-film-rolls.webp',
};

function TimelineTrack({
  title,
  badge,
  steps,
  dir,
  isFa,
}: {
  title: string;
  badge: string;
  steps: TimelineCard[];
  dir: 'rtl' | 'ltr';
  isFa: boolean;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const isRtl = dir === 'rtl';

  const scrollTrack = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const amount = Math.max(240, Math.round(track.clientWidth * 0.72));
    track.scrollBy({
      left: isRtl ? -direction * amount : direction * amount,
      behavior: 'smooth',
    });
  };

  const previousIcon = isRtl ? (
    <ArrowRight className="h-4 w-4" aria-hidden="true" />
  ) : (
    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
  );
  const nextIcon = isRtl ? (
    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
  ) : (
    <ArrowRight className="h-4 w-4" aria-hidden="true" />
  );

  return (
    <div className="timeline-phase">
      <div className="timeline-phase-head">
        <div className="timeline-phase-copy">
          <span className="ds-badge ds-badge--solid">{badge}</span>
          <h3 className="timeline-phase-title">{title}</h3>
        </div>
        <div className="timeline-phase-nav">
          <button
            type="button"
            onClick={() => scrollTrack(-1)}
            className="timeline-nav-btn"
            aria-label={isFa ? 'مرحله قبلی' : 'Previous step'}
          >
            {previousIcon}
          </button>
          <button
            type="button"
            onClick={() => scrollTrack(1)}
            className="timeline-nav-btn"
            aria-label={isFa ? 'مرحله بعدی' : 'Next step'}
          >
            {nextIcon}
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        className="timeline-track no-scrollbar"
        role="list"
        aria-label={title}
        tabIndex={0}
      >
        {steps.map((step) => (
          <article
            key={`${step.step}-${step.title}`}
            role="listitem"
            className={`ds-card timeline-card ${step.pending ? 'timeline-card--pending' : ''}`}
          >
            <div className="timeline-card-head">
              <span className="timeline-step-number">{step.step}</span>
              <span className="timeline-step-icon">{step.icon}</span>
            </div>
            <div className="timeline-card-meta">
              <span className="ds-badge ds-badge--accent">{step.duration}</span>
              {step.pending ? (
                <span className="ds-badge ds-badge--muted">
                  {isFa ? 'نیازمند تأیید تیم' : 'Pending confirmation'}
                </span>
              ) : null}
            </div>
            <h4 className="timeline-step-title">{step.title}</h4>
            <p className="timeline-step-desc">{step.desc}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

export function HomeClient() {
  const { lang, dir, openQuote, t, buttonUrl } = useSite();
  const isRtl = dir === 'rtl';
  const isFa = lang === 'fa';

  const [heroSlide, setHeroSlide] = useState(0);
  const heroTouchStartX = useRef<number | null>(null);
  const [newsArticles, setNewsArticles] = useState<PublicArticle[]>([]);
  const [apiProducts, setApiProducts] = useState<PublicProduct[] | null>(null);

  const cmsHeroImages = (t.hero.images || []).filter((src) => typeof src === 'string' && src.trim());
  const customHeroImage =
    t.hero.image && t.hero.image.trim() && t.hero.image !== '/images/hero.jpg' ? t.hero.image : '';
  const heroSources = Array.from(
    new Set(cmsHeroImages.length > 0 ? cmsHeroImages : [customHeroImage || HERO_FALLBACK_IMAGE]),
  );
  const heroSourceKey = heroSources.join('|');

  const serviceItems = t.services.items;
  const visionIcons = [Flag, Eye];

  const productCards = (
    apiProducts && apiProducts.length > 0
      ? apiProducts.slice(0, 8).map((product) => ({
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
      : t.products.items.slice(0, 8).map((product) => ({
          slug: product.slug,
          title: product.title,
          image: product.image,
        }))
  ).filter((product) => product.slug && product.title);

  useEffect(() => {
    setHeroSlide(0);
  }, [heroSourceKey]);

  useEffect(() => {
    let cancelled = false;
    setNewsArticles([]);
    fetch(`${BASE_PATH}/api/public/articles?locale=${lang}&limit=4`, { cache: 'no-store' })
      .then(async (response) => {
        if (!response.ok) throw new Error('Articles unavailable');
        return response.json();
      })
      .then((payload) => {
        if (cancelled) return;
        setNewsArticles(Array.isArray(payload.items) ? payload.items.slice(0, 4) : []);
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
      : t.blog.items.slice(0, 4).map((item) => ({
          id: item.id,
          title: item.title,
          excerpt: item.excerpt,
          category: item.category,
          date: item.date,
          coverImage: item.image,
          featured: item.featured,
        }));

  const arrowIcon = isRtl ? (
    <ArrowUpLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
  ) : (
    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
  );

  const timelinePhaseOne: TimelineCard[] = isFa
    ? [
        {
          step: '۰۱',
          title: 'ارسال فایل و مشاوره مشتری',
          duration: '۱ تا ۲ روز کاری',
          desc: 'بررسی فایل طراحی توسط واحد گرافیک و تأیید ساختار فیلم (PVC / OPP / PET / CPP).',
          icon: <MessageSquareText className="h-7 w-7" aria-hidden="true" />,
        },
        {
          step: '۰۲',
          title: 'ساخت لاشه سیلندر',
          duration: 'مرحله آماده‌سازی',
          desc: 'تولید و بالانس دقیق لاشه فلزی سیلندر متناسب با عرض ماشین چاپ.',
          icon: <Disc className="h-7 w-7" aria-hidden="true" />,
        },
        {
          step: '۰۳',
          title: 'آبکاری و حکاکی سیلندر',
          duration: '۴ تا ۱۰ روز کاری',
          desc: 'مس‌اندازی، حکاکی لیزری/الکترومکانیکی روی خط اروپایی و روکش کروم سخت.',
          icon: <Sparkles className="h-7 w-7" aria-hidden="true" />,
        },
        {
          step: '۰۴',
          title: 'گرفتن پروف و تحویل سیلندر چاپ',
          duration: 'تأیید نهایی رنگ',
          desc: 'گرفتن نمونه پروف رنگ، تأیید مشتری و ارسال سیلندر به سالن چاپ روتوگراور.',
          icon: <CheckCircle2 className="h-7 w-7" aria-hidden="true" />,
        },
      ]
    : [
        {
          step: '01',
          title: 'Artwork & Consultation',
          duration: '1–2 Days',
          desc: 'Pre-press review and optimal film structure selection (PVC / OPP / PET / CPP).',
          icon: <MessageSquareText className="h-7 w-7" aria-hidden="true" />,
        },
        {
          step: '02',
          title: 'Cylinder Base Fabrication',
          duration: 'Base Prep',
          desc: 'Precision steel cylinder base manufacturing and dynamic balancing.',
          icon: <Disc className="h-7 w-7" aria-hidden="true" />,
        },
        {
          step: '03',
          title: 'Plating & Engraving',
          duration: '4–10 Days',
          desc: 'Copper plating, European engraving, and hard chrome finishing.',
          icon: <Sparkles className="h-7 w-7" aria-hidden="true" />,
        },
        {
          step: '04',
          title: 'Color Proof & Cylinder Delivery',
          duration: 'Sign-off',
          desc: 'Color proof approval and cylinder transfer to 7/8-color presses.',
          icon: <CheckCircle2 className="h-7 w-7" aria-hidden="true" />,
        },
      ];

  const timelinePhaseTwo: TimelineCard[] = isFa
    ? [
        {
          step: '۰۵',
          title: 'چاپ و لمینت',
          duration: '۱۰ تا ۱۵ روز کاری',
          desc: 'چاپ روتوگراور ۷ و ۸ رنگ و لمینت چندلایه فیلم‌های BOPP، PET، CPP، PVC و فویل آلومینیوم.',
          icon: <Printer className="h-7 w-7" aria-hidden="true" />,
        },
        {
          step: '۰۶',
          title: 'کات و برش',
          duration: 'کنترل رجیستر و تنش',
          desc: 'برش دقیق رول‌ها برای لیبل‌انداز اتوماتیک یا برش‌خورده برای سیستم دستی و پرفراژ اسلیو.',
          icon: <Scissors className="h-7 w-7" aria-hidden="true" />,
        },
        {
          step: '۰۷',
          title: 'بسته‌بندی و ارسال',
          duration: 'پالت / کیسه پالت / کارتن',
          desc: 'بسته‌بندی سفارش در ۳ حالت درخواستی مشتری (پالت، کیسه پالت و کارتن) و ارسال به خط تولید.',
          icon: <PackageCheck className="h-7 w-7" aria-hidden="true" />,
        },
        {
          step: '۰۸',
          title: 'مرحله تکمیلی',
          duration: 'در انتظار تأیید',
          desc: 'عنوان و شرح این مرحله پس از تأیید تیم فنی تکمیل و اعلام می‌شود.',
          icon: <Flag className="h-7 w-7" aria-hidden="true" />,
          pending: true,
        },
      ]
    : [
        {
          step: '05',
          title: 'Printing & Lamination',
          duration: '10–15 Days',
          desc: '7/8-color rotogravure printing and multi-layer lamination.',
          icon: <Printer className="h-7 w-7" aria-hidden="true" />,
        },
        {
          step: '06',
          title: 'Cutting & Slitting',
          duration: 'Precision Finish',
          desc: 'Automatic roll slitting, sleeve seaming/perforation, or manual sheet cutting.',
          icon: <Scissors className="h-7 w-7" aria-hidden="true" />,
        },
        {
          step: '07',
          title: 'Packaging & Dispatch',
          duration: 'Pallet / Bag / Carton',
          desc: 'Delivered in pallet, pallet-bag, or carton format per client request.',
          icon: <PackageCheck className="h-7 w-7" aria-hidden="true" />,
        },
        {
          step: '08',
          title: 'Additional Step',
          duration: 'Pending',
          desc: 'This step will be completed and announced once confirmed by the technical team.',
          icon: <Flag className="h-7 w-7" aria-hidden="true" />,
          pending: true,
        },
      ];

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
            <p className="home-hero-lede">{t.hero.subtitle}</p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button type="button" onClick={() => openQuote()} className="ds-btn ds-btn--lg ds-btn--primary">
                <span>{t.hero.primaryCta}</span>
                {arrowIcon}
              </button>
              <Link href={buttonUrl('heroPortfolio', '/portfolio/')} className="ds-btn ds-btn--lg ds-btn--on-dark">
                <span>{t.hero.secondaryCta}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SERVICES */}
      <section className="niaar-home-trending" aria-labelledby="home-services-title">
        <div className="shell">
          <h2 id="home-services-title" className="section-title mb-10">
            {t.services.title}
          </h2>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-4 xl:gap-10">
            {serviceItems.map((service) => (
              <Link
                key={service.id}
                href={`/services/#${service.id}`}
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
        </div>
      </section>

      {/* 3. PRODUCTS */}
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

      {/* 4. VISION & MISSIONS */}
      <section className="section-space bg-[var(--bg-soft)]" aria-labelledby="home-vision-title">
        <div className="shell">
          <SectionHead
            id="home-vision-title"
            title={isFa ? 'ماموریت و چشم‌انداز' : 'Mission & Vision'}
          />

          <div className="home-vision-grid">
            {t.about.missionCards.map((card, index) => {
              const Icon = visionIcons[index] || Eye;
              return (
                <article
                  key={card.title}
                  className={`vision-card ${
                    index % 2 === 0 ? 'vision-card--primary' : 'vision-card--secondary'
                  }`}
                >
                  <div className="vision-card-head">
                    <span className="vision-card-icon">
                      <Icon className="h-7 w-7" aria-hidden="true" />
                    </span>
                    <span className="vision-card-index" aria-hidden="true">
                      {isFa ? ['۰۱', '۰۲', '۰۳', '۰۴'][index] : ['01', '02', '03', '04'][index]}
                    </span>
                  </div>
                  <h3 className="vision-card-title">{card.title}</h3>
                  <p className="vision-card-text">{card.description}</p>
                </article>
              );
            })}
          </div>

          <div className="ds-stats mt-6">
            {t.about.stats.map((stat) => (
              <div key={stat.value} className="ds-stat">
                <div className="ds-stat-value">{stat.value}</div>
                <div className="ds-stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. LATEST ARTICLES */}
      <section className="section-space bg-[var(--bg-main)]" aria-labelledby="home-news-title">
        <div className="shell">
          <SectionHead
            id="home-news-title"
            title={isFa ? 'آخرین اخبار و مقالات' : 'Latest News & Articles'}
            subtitle={t.blog.subtitle}
            action={
              <Link href="/articles/" className="ds-link-inline">
                <span>{t.blog.allCategoriesLabel}</span>
                {arrowIcon}
              </Link>
            }
          />

          <div className="grid items-stretch gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {newsItems.map((post, index) => (
              <ArticleCard key={post.id || post.slug || `article-${index}`} article={post} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* 6. TIMELINE / ROADMAP */}
      <section id="timeline" className="section-space scroll-mt-24 bg-[var(--bg-soft)]" aria-labelledby="home-timeline-title">
        <div className="shell">
          <SectionHead
            id="home-timeline-title"
            title={t.timeline.title}
            subtitle={t.timeline.subtitle}
            action={
              <div className="ds-badge ds-badge--accent ds-badge--lg">
                <span>{isFa ? 'جمع کل زمان‌بندی اجرا: ۲۵ تا ۴۵ روز کاری' : 'Total lead time: 25–45 business days'}</span>
              </div>
            }
          />

          <div className="space-y-8">
            <TimelineTrack
              title={isFa ? 'فاز ۱ • پیش از چاپ و سیلندرسازی' : 'Phase 1 • Pre-Press & Cylinder'}
              badge={isFa ? 'گروه اول • ۴ مرحله' : 'Group 1 • 4 Steps'}
              steps={timelinePhaseOne}
              dir={dir}
              isFa={isFa}
            />
            <TimelineTrack
              title={isFa ? 'فاز ۲ • چاپ، لمینت و بسته‌بندی' : 'Phase 2 • Printing, Lamination & Finishing'}
              badge={isFa ? 'گروه دوم • ۴ مرحله' : 'Group 2 • 4 Steps'}
              steps={timelinePhaseTwo}
              dir={dir}
              isFa={isFa}
            />
          </div>
        </div>
      </section>
    </>
  );
}
