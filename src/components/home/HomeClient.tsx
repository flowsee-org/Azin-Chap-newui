'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { withBasePath } from '@/lib/assets';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowLeft2 as ArrowUpLeft,
  ArrowRight2 as ArrowUpRight,
  Award,
  TickCircle as CheckCircle2,
  ArrowDown2 as ChevronDown,
  RecordCircle as Disc,
  Import as Download,
  Layer as Layers,
  Send as Mail,
  Location as MapPin,
  MessageText as MessageSquareText,
  BoxTick as PackageCheck,
  Call as Phone,
  Printer,
  Cut as Scissors,
  MagicStar as Sparkles,
  CloseSquare as X,
} from 'iconsax-react';
import { useSite } from '@/context/SiteContext';
import { type BlogItem } from '@/data/siteData';
import { resolveArticleCategory, resolveArticleCover } from '@/lib/articleMedia';
import { PartnerLogosMarquee } from '@/components/shared/PartnerLogosMarquee';
import { BASE_PATH } from '@/lib/assets';

export function HomeClient() {
  const { lang, dir, openQuote, t, buttonUrl, siteContentReady } = useSite();
  const isRtl = dir === 'rtl';
  const isFa = lang === 'fa';

  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const [heroSlide, setHeroSlide] = useState(0);
  const [isMobileServiceModalOpen, setIsMobileServiceModalOpen] = useState(false);
  const [projectFilter, setProjectFilter] = useState<string>('ALL');
  const [openFaqIdx, setOpenFaqIdx] = useState<number>(-1);
  const [publishedBlogs, setPublishedBlogs] = useState<Array<BlogItem & { slug: string }> | null>(null);
  const projectsRowRef = useRef<HTMLDivElement>(null);
  const heroTouchStartX = useRef<number | null>(null);
  const [projectScrollEdges, setProjectScrollEdges] = useState({ canScrollLeft: false, canScrollRight: false });

  useEffect(() => {
    setProjectFilter('ALL');
  }, [lang]);

  const filteredProjects =
    projectFilter === 'ALL'
      ? t.projects.items
      : t.projects.items.filter((item) => item.category === projectFilter);

  const homeServices = t.services.items;
  const activeService = homeServices[activeServiceIdx] ?? homeServices[0];

  useEffect(() => {
    let cancelled = false;
    setPublishedBlogs(null);
    fetch(`${BASE_PATH}/api/public/articles?locale=${lang}`, { cache: 'no-store' })
      .then(async (response) => {
        if (!response.ok) throw new Error('Published articles could not be loaded');
        return response.json();
      })
      .then((payload) => {
        if (cancelled) return;
        const items = (Array.isArray(payload.items) ? payload.items : []).map((item: any, index: number) => ({
          id: String(item.id),
          slug: String(item.slug || item.id),
          category: String(item.category || resolveArticleCategory(item, lang === 'fa')),
          date: new Date(item.publishedAt).toLocaleDateString(lang === 'fa' ? 'fa-IR' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
          readTime: `${item.readTimeMinutes || 3} ${lang === 'fa' ? 'دقیقه' : 'min'}`,
          title: String(item.title || ''),
          excerpt: String(item.excerpt || ''),
          content: String(item.content || ''),
          image: String(item.coverImage || resolveArticleCover(item, index)),
        }));
        setPublishedBlogs(items);
      })
      .catch(() => { if (!cancelled) setPublishedBlogs([]); });
    return () => { cancelled = true; };
  }, [lang]);

  const staticBlogs: Array<BlogItem & { slug: string }> = t.blog.items.map((post, index) => ({
    ...post,
    category: post.category || resolveArticleCategory(post, isFa),
    image: post.image || resolveArticleCover(post, index),
    slug: (post as BlogItem & { slug?: string }).slug || post.id,
  }));
  const homeBlogs = (publishedBlogs && publishedBlogs.length > 0 ? publishedBlogs : staticBlogs).slice(0, 3);

  const visibleCertificates = (Array.isArray(t.certificates.items) ? t.certificates.items : [])
    .map((cert) => ({
      image: typeof cert.image === 'string' ? cert.image.trim() : '',
      code: typeof cert.code === 'string' ? cert.code.trim() : '',
      title: typeof cert.title === 'string' ? cert.title.trim() : '',
      issuer: typeof cert.issuer === 'string' ? cert.issuer.trim() : '',
    }))
    .filter((cert) => cert.image || cert.code || cert.title || cert.issuer);

  const heroImages = (t.hero.images || []).filter((src) => typeof src === 'string' && src.trim());
  const heroSources = Array.from(new Set([t.hero.image || '/images/machine-heliostar.jpg', ...heroImages]));
  const heroSourceKey = heroSources.join('|');

  useEffect(() => { setHeroSlide(0); }, [heroSourceKey]);

  const onHeroTouchStart = (event: React.TouchEvent<HTMLElement>) => {
    heroTouchStartX.current = event.changedTouches[0]?.clientX ?? null;
  };
  const onHeroTouchEnd = (event: React.TouchEvent<HTMLElement>) => {
    if (heroTouchStartX.current === null) return;
    const delta = event.changedTouches[0].clientX - heroTouchStartX.current;
    heroTouchStartX.current = null;
    if (Math.abs(delta) < 40 || heroSources.length < 2) return;
    setHeroSlide((v) => (v + (delta < 0 ? 1 : -1) + heroSources.length) % heroSources.length);
  };

  useEffect(() => {
    const row = projectsRowRef.current;
    if (!row) return;

    const updateEdges = () => {
      const maxScroll = Math.max(0, row.scrollWidth - row.clientWidth);
      if (dir === 'rtl') {
        const offset = Math.min(maxScroll, Math.max(0, -row.scrollLeft));
        setProjectScrollEdges({
          canScrollLeft: offset < maxScroll - 2,
          canScrollRight: offset > 2,
        });
      } else {
        const offset = Math.min(maxScroll, Math.max(0, row.scrollLeft));
        setProjectScrollEdges({
          canScrollLeft: offset > 2,
          canScrollRight: offset < maxScroll - 2,
        });
      }
    };

    updateEdges();
    row.addEventListener('scroll', updateEdges, { passive: true });
    window.addEventListener('resize', updateEdges);
    return () => {
      row.removeEventListener('scroll', updateEdges);
      window.removeEventListener('resize', updateEdges);
    };
  }, [dir, filteredProjects.length, projectFilter, lang]);

  const categoryVisuals: Record<string, { image: string; href: string }> = {
    pouch: { image: '/images/project-coffee.jpg', href: '/products/stand-up-zipper-pouch/' },
    sleeve: { image: '/images/project-shrink.jpg', href: '/products/shrink-sleeve-pvc-360/' },
    roll: { image: '/images/project-snacks.jpg', href: '/products/ffs-snack-metallized-roll/' },
    laminate: { image: '/images/project-dairy.jpg', href: '/products/high-barrier-alu-laminate/' },
  };

  const divisions = [
    {
      image: '/images/machine-gravure.jpg',
      title: isFa ? 'سالن چاپ روتوگراور' : 'Rotogravure Press Hall',
      caption: isFa ? 'خطوط تمام‌اتوماتیک با ثبت دقیق رنگ' : 'Fully automated lines with precision register',
      href: '/capabilities/#printing',
    },
    {
      image: '/images/facility-drupa.jpg',
      title: isFa ? 'واحد سیلندرسازی و حکاکی' : 'Cylinder-Making & Engraving Unit',
      caption: isFa ? 'خط کامل سیلندرسازی اروپایی' : 'Complete European engraving line',
      href: '/capabilities/#capability-lines',
    },
    {
      image: '/images/machine-heliostar.jpg',
      title: isFa ? 'سالن لمینت و پاکت‌سازی' : 'Lamination & Pouching Hall',
      caption: isFa ? 'ساختارهای چندلایه با مانعیت بالا' : 'High-barrier multi-layer structures',
      href: '/capabilities/#lamination',
    },
  ];

  const whyUsIcons = [Layers, Disc, Printer, Sparkles, PackageCheck, Award];

  return (
    <>
      {/* 1. HERO */}
      <section
        id="hero"
        onTouchStart={onHeroTouchStart}
        onTouchEnd={onHeroTouchEnd}
        className="hero-banner touch-pan-y"
      >
        {heroSources.map((src, index) => (
          <img
            key={src + index}
            src={withBasePath(src)}
            alt={isFa ? 'خط چاپ روتوگراور ۷ و ۸ رنگ آذین چاپ البرز' : 'Azin Chap Alborz Rotogravure Line'}
            className={`hero-media ${siteContentReady && index === heroSlide ? 'opacity-100' : 'opacity-0'}`}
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
                onClick={() => setHeroSlide((v) => (v + 1) % heroSources.length)}
                aria-label={isFa ? 'تصویر بعدی' : 'Next hero image'}
                className="grid h-11 w-11 place-items-center rounded-full border border-white/40 bg-black/25 text-white backdrop-blur-sm transition hover:bg-black/50"
              >
                <ArrowRight className="h-6 w-6" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setHeroSlide((v) => (v - 1 + heroSources.length) % heroSources.length)}
                aria-label={isFa ? 'تصویر قبلی' : 'Previous hero image'}
                className="grid h-11 w-11 place-items-center rounded-full border border-white/40 bg-black/25 text-white backdrop-blur-sm transition hover:bg-black/50"
              >
                <ArrowLeft className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>
            <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2">
              {heroSources.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setHeroSlide(index)}
                  aria-label={isFa ? `نمایش تصویر ${index + 1}` : `Show hero image ${index + 1}`}
                  className={`h-2 rounded-full transition-all ${
                    index === heroSlide ? 'w-7 bg-white' : 'w-2 bg-white/55 hover:bg-white'
                  }`}
                />
              ))}
            </div>
          </>
        )}

        <div className="shell relative z-10 w-full pb-20 pt-14 md:pb-24 lg:pb-28 lg:pt-20">
          <div className="max-w-3xl">
            {t.hero.eyebrow && (
              <div className="mb-4 text-xs font-extrabold uppercase tracking-[0.16em] text-[var(--accent-on-dark)]">
                {t.hero.eyebrow}
              </div>
            )}
            <h1 className="hero-title-shadow text-2xl font-black leading-[1.55] text-white sm:text-4xl sm:leading-[1.35] lg:text-[54px] lg:leading-[1.3]">
              {t.hero.title}
            </h1>
            <p className="mt-5 max-w-2xl text-sm leading-8 text-white/85 sm:text-base sm:leading-9">
              {t.hero.subtitle}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => openQuote()}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[var(--accent)] px-6 py-3 text-sm font-extrabold text-[var(--accent-ink)] shadow-lg transition hover:bg-[var(--accent-hover)] active:scale-[0.98]"
              >
                <span>{t.hero.primaryCta}</span>
                {isRtl ? <ArrowUpLeft className="h-4 w-4" aria-hidden="true" /> : <ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
              </button>
              <Link
                href={buttonUrl('heroPortfolio', '/portfolio/')}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border-2 border-white/70 bg-white/10 px-6 py-3 text-sm font-extrabold text-white backdrop-blur-sm transition hover:bg-white hover:text-[var(--text-primary)]"
              >
                <span>{t.hero.secondaryCta}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* HERO METRICS */}
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]" aria-label={isFa ? 'شاخص‌های کلیدی' : 'Key figures'}>
        <div className="shell">
          <div className="grid grid-cols-2 divide-x divide-x-reverse divide-[var(--border-subtle)] lg:grid-cols-4 rtl:divide-x-reverse ltr:divide-x">
            {t.hero.metrics.map((metric, i) => (
              <div key={i} className="px-4 py-6 sm:px-6 sm:py-7">
                <div className="text-lg font-black text-[var(--accent)] sm:text-2xl">{metric.value}</div>
                <div className="mt-1.5 text-xs leading-6 text-[var(--text-muted)] sm:text-sm">{metric.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. CLIENT LOGO STRIP */}
      <div className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] py-4" aria-label={isFa ? 'برندهای همکار' : 'Partner brands'}>
        <PartnerLogosMarquee lang={lang} variant="strip" />
      </div>

      {/* 3. LEAD PARAGRAPH */}
      <section className="section-space bg-[var(--bg-main)]">
        <div className="shell">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <div className="section-eyebrow">{t.whyUs.eyebrow}</div>
              <h2 className="section-title mt-4">{t.whyUs.title}</h2>
            </div>
            <div className="lg:col-span-7">
              <p className="text-lg font-bold leading-[2] text-[var(--text-primary)] sm:text-2xl sm:leading-[1.9]">
                {t.whyUs.subtitle}
              </p>
              {t.about.storyParagraphs[0] && (
                <p className="mt-5 text-sm leading-8 text-[var(--text-muted)] sm:text-base sm:leading-9">
                  {t.about.storyParagraphs[0]}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 4. TRENDING CATEGORIES + BRAND MARQUEE */}
      <section id="categories" className="section-space bg-[var(--bg-soft)]">
        <div className="shell">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="section-eyebrow">{t.categories.eyebrow}</div>
              <h2 className="section-title mt-3">{t.categories.title}</h2>
              <p className="mt-3 max-w-2xl text-sm leading-8 text-[var(--text-muted)]">{t.categories.subtitle}</p>
            </div>
            <Link
              href="/products/#product-catalog"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-[var(--accent)] hover:underline"
            >
              <span>{t.categories.allLabel}</span>
              {isRtl ? <ArrowUpLeft className="h-4 w-4" aria-hidden="true" /> : <ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {t.categories.items.map((category) => {
              const visual = categoryVisuals[category.id] || categoryVisuals.pouch;
              return (
                <Link
                  key={category.id}
                  href={visual.href}
                  className="trending-card group flex h-full flex-col"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[var(--bg-ash)]">
                    <img
                      src={withBasePath(visual.image)}
                      alt={category.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="absolute top-3 start-3 rounded-md bg-[var(--bg-overlay)]/80 px-2.5 py-1 text-[11px] font-bold text-[var(--on-dark)] backdrop-blur-sm">
                      {category.specCode}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col gap-2 p-5">
                    <h3 className="text-base font-extrabold leading-7 text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent)]">
                      {category.shortLabel}
                    </h3>
                    <p className="text-xs leading-6 text-[var(--text-muted)] sm:text-sm">{category.subtitle}</p>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-xs font-bold text-[var(--accent)]">
                      <span>{isFa ? 'مشاهده محصولات' : 'View products'}</span>
                      {isRtl ? <ArrowUpLeft className="h-3.5 w-3.5" aria-hidden="true" /> : <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          <div id="partners" className="mt-14 border-t border-[var(--border-subtle)] pt-10">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <h3 className="text-xl font-extrabold text-[var(--text-primary)] sm:text-2xl">{t.brands.title}</h3>
                <p className="mt-2 text-sm leading-7 text-[var(--text-muted)]">{t.brands.subtitle}</p>
              </div>
              <Link href="/portfolio/" className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-[var(--accent)] hover:underline">
                <span>{isFa ? 'همه مشتریان و نمونه‌کارها' : 'All clients & projects'}</span>
                {isRtl ? <ArrowUpLeft className="h-4 w-4" aria-hidden="true" /> : <ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
              </Link>
            </div>
            <PartnerLogosMarquee lang={lang} />
          </div>
        </div>
      </section>

      {/* 5. VISION / WHY US SPLIT */}
      <section id="why-us" className="section-space bg-[var(--bg-main)]">
        <div className="shell">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <div className="section-eyebrow">{isFa ? 'چشم‌انداز و ماموریت' : 'Vision & Mission'}</div>
              <h2 className="section-title mt-4">{t.about.missionTitle}</h2>
              <p className="mt-4 text-sm font-medium leading-8 text-[var(--text-muted)] sm:text-base sm:leading-9">
                {t.about.missionCards?.[0]?.description || t.whyUs.subtitle}
              </p>
              <Link
                href={buttonUrl('homeAbout', '/about/')}
                className="mt-6 inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] px-5 py-3 text-sm font-bold text-[var(--text-primary)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <span>{isFa ? 'درباره آذین چاپ البرز' : 'About Azin Chap Alborz'}</span>
                {isRtl ? <ArrowUpLeft className="h-4 w-4" aria-hidden="true" /> : <ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
              </Link>
            </div>
            <div className="lg:col-span-8">
              <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
                {t.whyUs.items.map((item, idx) => {
                  const Icon = whyUsIcons[idx % whyUsIcons.length];
                  return (
                    <div key={item.num} className="flex flex-col gap-3">
                      <div className="flex items-center gap-3">
                        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span className="text-sm font-black text-[var(--accent)]">{item.num}</span>
                      </div>
                      <h3 className="text-base font-extrabold leading-7 text-[var(--text-primary)]">{item.title}</h3>
                      <p className="text-xs leading-7 text-[var(--text-muted)] sm:text-sm">{item.description}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. PRODUCT GRID */}
      <section id="products" className="section-space bg-[var(--bg-ash)]">
        <div className="shell">
          <div className="mb-9 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="section-eyebrow">{t.products.eyebrow}</div>
              <h2 className="section-title mt-3">{t.products.title}</h2>
              <p className="mt-3 max-w-2xl text-sm leading-8 text-[var(--text-muted)]">{t.products.subtitle}</p>
            </div>
            <Link
              href={buttonUrl('homeProducts', '/products/')}
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-[var(--accent)] hover:underline"
            >
              <span>{isFa ? 'کاتالوگ کامل محصولات' : 'Full product catalog'}</span>
              {isRtl ? <ArrowUpLeft className="h-4 w-4" aria-hidden="true" /> : <ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {t.products.items.slice(0, 8).map((product) => (
              <Link
                key={product.slug}
                href={`/products/${product.slug}/`}
                className="reveal-card group flex h-full flex-col overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-[var(--shadow-card)] transition duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/50 hover:shadow-[var(--shadow-card-hover)]"
              >
                <div className="relative aspect-[4/3] overflow-hidden border-b border-[var(--border-subtle)] bg-white">
                  <img
                    src={withBasePath(product.image)}
                    alt={product.title}
                    className="h-full w-full object-contain p-4 transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="absolute top-3 start-3 rounded-md bg-[var(--bg-ash)] px-2.5 py-1 text-[11px] font-bold text-[var(--accent)]">
                    {product.specCode}
                  </span>
                </div>
                <div className="flex flex-1 flex-col gap-2 p-5">
                  <div className="text-[11px] font-bold text-[var(--accent)]">{product.categoryLabel}</div>
                  <h3 className="text-base font-extrabold leading-7 text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent)]">
                    {product.title}
                  </h3>
                  <p className="line-clamp-2 text-xs leading-6 text-[var(--text-muted)] sm:text-sm">{product.summary}</p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-3 text-xs font-bold text-[var(--accent)]">
                    <span>{t.products.viewDetailLabel}</span>
                    {isRtl ? <ArrowUpLeft className="h-3.5 w-3.5" aria-hidden="true" /> : <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />}
                  </span>
                </div>
              </Link>
            ))}

            <Link
              href="/products/#product-catalog"
              className="group flex min-h-[320px] flex-col items-center justify-center gap-4 rounded-lg bg-[var(--accent)] p-8 text-center text-[var(--accent-ink)] shadow-[var(--shadow-card)] transition hover:bg-[var(--accent-hover)]"
            >
              <span className="grid h-14 w-14 place-items-center rounded-full bg-white/15">
                <PackageCheck className="h-7 w-7" aria-hidden="true" />
              </span>
              <span className="text-lg font-black leading-8">{isFa ? 'مشاهده همه محصولات و ساختارها' : 'Browse all products & structures'}</span>
              <span className="text-xs leading-6 text-white/85">
                {isFa ? 'پاکت‌ها، شرینک اسلیو، رول‌های FFS و لفاف‌های مانعیت بالا' : 'Pouches, shrink sleeves, FFS rolls and high-barrier laminates'}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-white px-4 py-2.5 text-xs font-extrabold text-[var(--accent)]">
                {isFa ? 'ورود به کاتالوگ' : 'Open catalog'}
                {isRtl ? <ArrowUpLeft className="h-4 w-4" aria-hidden="true" /> : <ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* 7. SERVICES / CAPABILITIES */}
      <section id="services" className="section-space bg-[var(--bg-main)]">
        <div className="shell">
          <div className="mb-9 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="section-eyebrow">{t.services.eyebrow}</div>
              <h2 className="section-title mt-3">{t.services.title}</h2>
              <p className="mt-3 max-w-2xl text-sm leading-8 text-[var(--text-muted)]">{t.services.subtitle}</p>
            </div>
            <Link
              href={buttonUrl('homeCapabilities', '/capabilities/')}
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-[var(--accent)] hover:underline"
            >
              <span>{isFa ? 'مشاهده کل ماشین‌آلات' : 'Explore all machinery'}</span>
              {isRtl ? <ArrowUpLeft className="h-4 w-4" aria-hidden="true" /> : <ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
            </Link>
          </div>

          <div className="hidden items-stretch gap-6 md:flex">
            <div className="flex w-[38%] shrink-0 flex-col justify-between gap-3">
              {homeServices.map((service, idx) => {
                const selected = idx === activeServiceIdx;
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => setActiveServiceIdx(idx)}
                    className={`w-full rounded-lg border p-5 text-start transition-all duration-300 ${
                      selected
                        ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)] shadow-md'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-ash)] text-[var(--text-primary)] hover:border-[var(--accent)]/40 hover:bg-[var(--accent-soft)]'
                    }`}
                  >
                    <div className="mb-2 flex items-center justify-between text-xs font-bold opacity-75">
                      <span>{service.code}</span>
                      {isRtl ? <ArrowUpLeft className="h-4 w-4" aria-hidden="true" /> : <ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
                    </div>
                    <div className="text-lg font-extrabold">{service.title}</div>
                    <div className={`mt-1 text-sm ${selected ? 'text-white/85' : 'text-[var(--text-muted)]'}`}>
                      {service.subtitle}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="min-h-[460px] min-w-0 flex-1 overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-ash)] p-8 sm:p-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.22, ease: 'easeOut' }}
                  className="flex h-full flex-1 flex-col justify-between"
                >
                  <div>
                    <div className="mb-5 inline-flex items-center gap-2 rounded-md bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-bold text-[var(--text-muted)]">
                      <Layers className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                      <span>{activeService.code}</span>
                    </div>
                    <h3 className="mb-3 text-2xl font-black leading-relaxed sm:text-3xl">{activeService.title}</h3>
                    <p className="mb-8 text-sm leading-8 text-[var(--text-muted)] sm:text-base">{activeService.description}</p>
                  </div>

                  <div className="mt-auto grid gap-4 sm:grid-cols-2">
                    {activeService.specs.map((spec, idx) => (
                      <div key={idx} className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
                        <div className="mb-1 text-xs text-[var(--text-muted)]">{spec.label}</div>
                        <div className="text-sm font-bold">{spec.value}</div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="space-y-3 md:hidden">
            {homeServices.map((service, idx) => (
              <button
                key={service.id}
                type="button"
                onClick={() => {
                  setActiveServiceIdx(idx);
                  setIsMobileServiceModalOpen(true);
                }}
                className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-ash)] p-5 text-start transition-colors hover:border-[var(--accent)]/50"
              >
                <div className="mb-2 text-[11px] font-bold text-[var(--accent)]">{service.code}</div>
                <div className="text-base font-extrabold">{service.title}</div>
                <div className="mt-1 text-sm leading-7 text-[var(--text-muted)]">{service.subtitle}</div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 8. DIVISIONS */}
      <section id="divisions" className="section-space bg-[var(--bg-soft)]">
        <div className="shell">
          <div className="mb-8">
            <div className="section-eyebrow">{isFa ? 'واحدهای تخصصی' : 'Specialized Units'}</div>
            <h2 className="section-title mt-3">{isFa ? 'حوزه‌های تخصصی تولید' : 'Production Divisions'}</h2>
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {divisions.map((division) => (
              <Link key={division.href + division.title} href={division.href} className="division-card group aspect-square">
                <img
                  src={withBasePath(division.image)}
                  alt={division.title}
                  className="h-full w-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 z-10 bg-[var(--bg-overlay)]/25 transition duration-300 group-hover:bg-[var(--bg-overlay)]/45"
                />
                <div className="absolute start-5 top-5 z-20 pe-5 lg:start-7 lg:top-7">
                  <span className="division-title block text-xl font-black leading-8 lg:text-2xl">{division.title}</span>
                  <span className="mt-1 block text-xs font-medium text-white/85 lg:text-sm">{division.caption}</span>
                </div>
                <span className="absolute bottom-5 end-5 z-20 inline-flex items-center gap-1.5 rounded-lg bg-white/90 px-3.5 py-2 text-xs font-extrabold text-[var(--text-primary)] transition group-hover:bg-[var(--accent)] group-hover:text-[var(--accent-ink)]">
                  <span>{isFa ? 'مشاهده جزئیات' : 'Explore'}</span>
                  {isRtl ? <ArrowUpLeft className="h-3.5 w-3.5" aria-hidden="true" /> : <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 9. PROJECTS (PORTFOLIO) */}
      <section id="projects" className="section-space bg-[var(--bg-main)]">
        <div className="shell">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="section-eyebrow">{t.projects.eyebrow}</div>
              <h2 className="section-title mt-3">{t.projects.title}</h2>
              <p className="mt-3 max-w-2xl text-sm leading-8 text-[var(--text-muted)]">{t.projects.subtitle}</p>
            </div>
            <Link
              href={buttonUrl('homePortfolio', '/portfolio/')}
              className="hidden shrink-0 items-center gap-1.5 text-sm font-bold text-[var(--accent)] hover:underline md:inline-flex"
            >
              <span>{isFa ? 'همه نمونه‌کارها و برندها' : 'Full portfolio & clients'}</span>
              {isRtl ? <ArrowUpLeft className="h-4 w-4" aria-hidden="true" /> : <ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
            </Link>
          </div>

          <div className="no-scrollbar -mx-1 mb-6 flex max-w-full flex-nowrap gap-2 overflow-x-auto overscroll-x-contain px-1 pb-2">
            <button
              type="button"
              onClick={() => setProjectFilter('ALL')}
              className={`min-h-[44px] rounded-lg px-4 py-2.5 text-xs font-bold transition ${
                projectFilter === 'ALL'
                  ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                  : 'bg-[var(--bg-ash)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              }`}
            >
              {t.projects.filterAll}
            </button>
            {t.projects.filters.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setProjectFilter(cat)}
                className={`min-h-[44px] max-w-[190px] shrink-0 whitespace-normal break-words rounded-lg px-3 py-2.5 text-center text-xs font-bold leading-5 transition sm:px-4 ${
                  projectFilter === cat
                    ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                    : 'bg-[var(--bg-ash)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative overflow-visible">
            <div
              ref={projectsRowRef}
              className="no-scrollbar -my-2 flex flex-nowrap gap-6 overflow-x-auto scroll-smooth py-5 pb-8"
            >
              {filteredProjects.map((project) => (
                <Link
                  key={project.id}
                  href={`/portfolio/${project.slug}/`}
                  className="reveal-card group flex w-[82%] shrink-0 flex-col justify-between overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/50 hover:shadow-[var(--shadow-card-hover)] sm:w-[48%] lg:w-[calc((100%-4.5rem)/4)]"
                >
                  <div>
                    <div className="relative aspect-[4/3] overflow-hidden border-b border-[var(--border-subtle)] bg-white">
                      <img
                        src={withBasePath(project.image)}
                        alt={project.title}
                        className="h-full w-full bg-white object-contain p-3 transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                        decoding="async"
                      />
                      <span className="absolute top-3 start-3 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)]/95 px-3 py-1 text-[11px] font-bold text-[var(--text-primary)] shadow-sm backdrop-blur-sm">
                        {project.category}
                      </span>
                    </div>
                    <div className="space-y-2 p-5 pb-3">
                      <div className="text-[11px] font-bold text-[var(--text-muted)]">{project.material}</div>
                      <h3 className="line-clamp-1 text-base font-extrabold leading-snug transition-colors group-hover:text-[var(--accent)]">
                        {project.title}
                      </h3>
                      <p className="line-clamp-2 text-xs leading-6 text-[var(--text-muted)] sm:text-sm">{project.summary}</p>
                    </div>
                  </div>
                  <div className="inline-flex items-center gap-1.5 px-5 pb-5 pt-2 text-xs font-bold text-[var(--accent)]">
                    <span>{t.projects.inspectLabel}</span>
                    {isRtl ? <ArrowUpLeft className="h-4 w-4" aria-hidden="true" /> : <ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
                  </div>
                </Link>
              ))}
            </div>
            {projectScrollEdges.canScrollLeft && (
              <button
                type="button"
                aria-label={isFa ? 'اسکرول به چپ' : 'Scroll left'}
                onClick={() => projectsRowRef.current?.scrollBy({ left: -360, behavior: 'smooth' })}
                className="absolute start-0 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-lg transition hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-white"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
            {projectScrollEdges.canScrollRight && (
              <button
                type="button"
                aria-label={isFa ? 'اسکرول به راست' : 'Scroll right'}
                onClick={() => projectsRowRef.current?.scrollBy({ left: 360, behavior: 'smooth' })}
                className="absolute end-0 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-lg transition hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-white"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
          <Link
            href="/portfolio/"
            className="mt-6 flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-[var(--accent)] px-5 py-3 text-center text-sm font-bold text-[var(--accent-ink)] shadow-sm transition hover:bg-[var(--accent-hover)] md:hidden"
          >
            <span>{isFa ? 'همه نمونه‌کارها و برندها' : 'Full portfolio & clients'}</span>
            {isRtl ? <ArrowUpLeft className="h-4 w-4" aria-hidden="true" /> : <ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
          </Link>
        </div>
      </section>

      {/* 10. LATEST NEWS */}
      <section id="blog" className="section-space bg-[var(--bg-main)]">
        <div className="shell">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="section-eyebrow">{t.blog.eyebrow}</div>
              <h2 className="section-title mt-3">{t.blog.title}</h2>
              <p className="mt-3 max-w-2xl text-sm leading-8 text-[var(--text-muted)]">{t.blog.subtitle}</p>
            </div>
            <Link
              href="/articles/"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-[var(--accent)] hover:underline"
            >
              <span>{isFa ? 'آرشیو مقالات و اخبار' : 'All articles & news'}</span>
              {isRtl ? <ArrowUpLeft className="h-4 w-4" aria-hidden="true" /> : <ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
            </Link>
          </div>

          <div className="no-scrollbar flex snap-x gap-5 overflow-x-auto pb-3 md:grid md:grid-cols-3 md:overflow-visible md:pb-0">
            {homeBlogs.map((post) => (
              <Link
                key={post.id}
                href={`/articles/${post.slug}/`}
                className="news-card group flex w-[84%] shrink-0 snap-start flex-col sm:w-[60%] md:w-auto"
              >
                <div className="aspect-[16/10] overflow-hidden rounded-lg bg-[var(--bg-ash)]">
                  <img
                    src={withBasePath(post.image || '/images/blog-rotogravure.jpg')}
                    alt={post.title || (isFa ? 'تصویر مقاله آذین چاپ' : 'Azin Chap article image')}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="news-card-box relative z-10 -mt-10 ms-3 me-3 flex flex-1 flex-col gap-2.5 p-5 shadow-sm sm:ms-4 sm:me-4 sm:p-6">
                  <div className="flex items-center justify-between gap-2 text-[11px] text-[var(--text-muted)]">
                    <span className="font-bold text-[var(--accent)]">{post.category}</span>
                    <span>{post.date}</span>
                  </div>
                  <h3 className="line-clamp-2 text-base font-extrabold leading-7 text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent)] sm:text-lg sm:leading-8">
                    {post.title}
                  </h3>
                  <p className="line-clamp-2 text-xs leading-6 text-[var(--text-muted)] sm:text-sm">{post.excerpt}</p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-xs font-bold text-[var(--accent)]">
                    <span>{t.blog.readMore}</span>
                    {isRtl ? <ArrowUpLeft className="h-3.5 w-3.5" aria-hidden="true" /> : <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 11. CATALOG CTA */}
      <section id="catalog-cta" className="bg-[var(--bg-main)] py-12">
        <div className="shell">
          <div className="catalog-banner reveal-card flex flex-col items-center gap-6 overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-ash)] p-6 sm:p-10 lg:grid lg:grid-cols-12 lg:gap-10 lg:p-14">
            <div className="order-1 w-full text-start lg:col-span-7">
              <div className="section-eyebrow">{t.catalog.eyebrow}</div>
              <h2 className="mt-3 text-xl font-black leading-tight sm:text-3xl">{t.catalog.title}</h2>
            </div>
            <div className="order-2 items-center justify-center py-2 lg:col-span-5 lg:row-span-2 lg:flex lg:py-6">
              <div className="swatch-stage scale-[0.82] sm:scale-100">
                <div className="swatch-card swatch-card-1 flex flex-col justify-between bg-[var(--bg-ash)] p-6 shadow-md">
                  <span className="text-[11px] text-[var(--text-muted)]">MET-PET 12μ</span>
                  <span className="text-xs font-bold text-[var(--text-primary)]">BARRIER FILM</span>
                </div>
                <div className="swatch-card swatch-card-2 flex flex-col justify-between bg-[var(--accent)] p-6 text-white shadow-lg">
                  <span className="text-[11px] text-white/75">BOPP PEARL 35μ</span>
                  <span className="text-xs font-bold text-white/95">ROTOGRAVURE</span>
                </div>
                <div className="swatch-card swatch-card-3 flex flex-col justify-between border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-7 text-[var(--text-primary)] shadow-xl">
                  <div className="flex items-center justify-between text-[11px] text-[var(--text-muted)]">
                    <span>2026</span>
                    <span>SPEC BOOK</span>
                  </div>
                  <div className="space-y-2 text-end">
                    <div className="ms-auto h-1 w-10 rounded-full bg-[var(--accent)]" />
                    <div className="text-lg font-black">{t.brandName}</div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--accent-soft)]">
                      <Download className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-bold text-[var(--text-primary)]">PDF / 4.2MB</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="order-3 w-full space-y-4 text-start lg:col-span-7">
              <p className="max-w-xl text-sm leading-8 text-[var(--text-muted)]">
                {t.catalog.subtitle}
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href={withBasePath('/docs/azin-chap-catalog-2026.pdf')}
                  download="azin-chap-catalog-2026.pdf"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-lg bg-[var(--accent)] px-7 py-4 text-sm font-bold text-[var(--accent-ink)] shadow-md transition hover:bg-[var(--accent-hover)] lg:w-auto"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>{t.catalog.downloadPdfLabel || t.catalog.button}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 12. TIMELINE */}
      <section id="timeline" className="section-space bg-[var(--bg-ash)]">
        <div className="shell">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="section-eyebrow">{t.timeline.eyebrow}</div>
              <h2 className="section-title mt-3">{t.timeline.title}</h2>
              <p className="mt-3 max-w-2xl text-sm leading-8 text-[var(--text-muted)]">{t.timeline.subtitle}</p>
            </div>
            <div className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] px-5 py-3 text-xs font-extrabold text-[var(--accent)]">
              <span>{isFa ? 'جمع کل زمان‌بندی اجرا: ۲۵ تا ۴۵ روز کاری' : 'Total lead time: 25–45 business days'}</span>
            </div>
          </div>

          {(() => {
            const steps = isFa
              ? [
                  { step: '۰۱', phase: 'فاز ۱ • سیلندرسازی', title: 'ارسال فایل و مشاوره مشتری', duration: '۱ تا ۲ روز کاری', desc: 'بررسی فایل طراحی توسط واحد گرافیک و تایید ساختار فیلم (PVC / OPP / PET / CPP).', icon: MessageSquareText },
                  { step: '۰۲', phase: 'فاز ۱ • سیلندرسازی', title: 'ساخت لاشه سیلندر', duration: 'مرحله آماده‌سازی', desc: 'تولید و بالانس دقیق لاشه فلزی سیلندر متناسب با عرض ماشین چاپ.', icon: Disc },
                  { step: '۰۳', phase: 'فاز ۱ • سیلندرسازی', title: 'آبکاری و حکاکی سیلندر', duration: '۴ تا ۱۰ روز کاری', desc: 'مس‌اندازی، حکاکی لیزری/الکترومکانیکی روی خط اروپایی و روکش کروم سخت.', icon: Sparkles },
                  { step: '۰۴', phase: 'فاز ۱ • سیلندرسازی', title: 'گرفتن پروف و تحویل سیلندر چاپ', duration: 'تایید نهایی رنگ', desc: 'گرفتن نمونه پروف رنگ تاییدیه مشتری و ارسال سیلندر به سالن چاپ روتوگراور.', icon: CheckCircle2 },
                  { step: '۰۵', phase: 'فاز ۲ • چاپ و بسته‌بندی', title: 'چاپ و لمینت', duration: '۱۰ تا ۱۵ روز کاری', desc: 'چاپ روتوگراور ۷ و ۸ رنگ و لمینت چندلایه فیلم‌های BOPP، PET، CPP، PVC و فویل آلومینیوم.', icon: Printer },
                  { step: '۰۶', phase: 'فاز ۲ • چاپ و بسته‌بندی', title: 'کات و برش', duration: 'کنترل رجیستر و تنش', desc: 'برش دقیق رول‌ها برای لیبل‌انداز اتوماتیک یا برش‌خورده برای سیستم دستی و پرفراژ اسلیو.', icon: Scissors },
                  { step: '۰۷', phase: 'فاز ۲ • چاپ و بسته‌بندی', title: 'بسته‌بندی و ارسال', duration: 'پالت / کیسه پالت / کارتن', desc: 'بسته‌بندی سفارش در ۳ حالت درخواستی مشتری (پالت، کیسه پالت و کارتن) و ارسال به خط تولید.', icon: PackageCheck },
                ]
              : [
                  { step: '01', phase: 'Phase 1 • Cylinder', title: 'Artwork & Consultation', duration: '1–2 Days', desc: 'Pre-press review and optimal film structure selection (PVC / OPP / PET / CPP).', icon: MessageSquareText },
                  { step: '02', phase: 'Phase 1 • Cylinder', title: 'Cylinder Base Fabrication', duration: 'Base Prep', desc: 'Precision steel cylinder base manufacturing and dynamic balancing.', icon: Disc },
                  { step: '03', phase: 'Phase 1 • Cylinder', title: 'Plating & Engraving', duration: '4–10 Days', desc: 'Copper plating, European engraving, and hard chrome finishing.', icon: Sparkles },
                  { step: '04', phase: 'Phase 1 • Cylinder', title: 'Color Proof & Cylinder Delivery', duration: 'Sign-off', desc: 'Color proof approval and cylinder transfer to 7/8-color presses.', icon: CheckCircle2 },
                  { step: '05', phase: 'Phase 2 • Production', title: 'Printing & Lamination', duration: '10–15 Days', desc: '7/8-color rotogravure printing and multi-layer lamination.', icon: Printer },
                  { step: '06', phase: 'Phase 2 • Production', title: 'Cutting & Slitting', duration: 'Precision Finish', desc: 'Automatic roll slitting, sleeve seaming/perforation, or manual sheet cutting.', icon: Scissors },
                  { step: '07', phase: 'Phase 2 • Production', title: 'Packaging & Dispatch', duration: 'Pallet / Bag / Carton', desc: 'Delivered in pallet, pallet-bag, or carton format per client request.', icon: PackageCheck },
                ];

            return (
              <div className="relative mx-auto max-w-6xl py-4">
                <motion.div
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.9, ease: 'easeOut' }}
                  style={{ originY: 0 }}
                  className="absolute bottom-6 left-1/2 top-6 hidden w-0.5 -translate-x-1/2 bg-gradient-to-b from-[var(--accent)] via-[var(--accent)]/40 to-[var(--border-subtle)] md:block"
                />

                <div className="space-y-4 md:space-y-6">
                  {steps.map((st, idx) => {
                    const IconComp = st.icon;
                    const textOnLeft = idx % 2 === 0;
                    return (
                      <motion.div
                        key={st.step}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.4, delay: idx * 0.06 }}
                        className="relative grid grid-cols-1 items-stretch gap-3 md:grid-cols-2 md:gap-16"
                      >
                        <div className="absolute left-1/2 top-1/2 z-10 hidden h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[var(--accent)] text-xs font-black text-white shadow-md ring-8 ring-[var(--bg-ash)] md:flex">
                          {st.step}
                        </div>

                        <div
                          className={`space-y-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 transition-all hover:border-[var(--accent)]/50 hover:shadow-md sm:p-7 ${
                            textOnLeft ? 'md:order-1' : 'md:order-2'
                          }`}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-[11px] font-bold text-[var(--accent)]">{st.phase}</span>
                            <span className="rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-1 text-[11px] font-bold text-[var(--accent)]">
                              {st.duration}
                            </span>
                          </div>
                          <h3 className="text-lg font-black text-[var(--text-primary)]">{st.title}</h3>
                          <p className="text-xs leading-7 text-[var(--text-muted)] sm:text-sm">{st.desc}</p>
                        </div>

                        <div className={`hidden items-center md:flex ${textOnLeft ? 'md:order-2 md:justify-start' : 'md:order-1 md:justify-end'}`}>
                          <div className="flex h-24 w-24 items-center justify-center rounded-lg border border-[var(--accent)]/20 bg-[var(--accent-soft)] shadow-sm transition-transform hover:scale-105">
                            <IconComp className="h-11 w-11 text-[var(--accent)]" aria-hidden="true" />
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            );
          })()}
        </div>
      </section>

      {/* 13. CONTACT BOX */}
      <section id="contact" className="section-space bg-[var(--bg-main)]">
        <div className="shell">
          <div className="grid items-stretch gap-8 overflow-hidden rounded-lg bg-[var(--bg-overlay)] p-6 text-[var(--on-dark)] shadow-xl sm:p-10 lg:grid-cols-12 lg:p-12">
            <div className="flex flex-col justify-between space-y-6 lg:col-span-7">
              <div className="space-y-2">
                <h2 className="text-xl font-black leading-[1.5] tracking-tight text-white sm:text-2xl lg:text-[28px]">
                  {isFa ? 'استعلام قیمت و تماس مستقیم با کارشناس فروش' : 'Price Inquiry & Direct Sales Consultation'}
                </h2>
                <p className="text-sm leading-7 text-white/80">
                  {isFa ? 'پاسخگویی مستقیم شنبه تا چهارشنبه ۸ الی ۱۶:۳۰' : 'Sat–Wed 08:00–16:30 Direct Response'}
                </p>
              </div>

              <div className="space-y-3.5">
                <div className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/5 px-4 py-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-white/10">
                    <MapPin className="h-5 w-5 text-white" aria-hidden="true" />
                  </div>
                  <div className="flex flex-1 flex-wrap items-center justify-between gap-1.5 text-sm">
                    <div className="font-bold text-white">
                      {isFa ? 'قزوین، کاسپین ۱، میدان دهخدا، خیابان نهم' : 'Caspian 1, 9th St., Qazvin'}
                    </div>
                    <div className="text-sm font-bold text-white/80" dir="ltr">
                      {isFa ? 'صندوق پستی: ۳۱۴۱-۳۴۱۸۵' : 'P.O. Box: 34185-3141'}
                    </div>
                  </div>
                </div>

                <a href="tel:+982832848164" className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/5 px-4 py-3 transition-colors hover:bg-white/10">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-white/10">
                    <Phone className="h-5 w-5 text-white" aria-hidden="true" />
                  </div>
                  <div className="flex flex-1 flex-wrap items-center justify-between gap-2 text-sm">
                    <div className="font-bold text-white">{isFa ? 'شماره تماس شرکت' : 'Company Phone'}</div>
                    <div className="text-base font-bold text-white" dir="ltr">
                      {isFa ? '۰۲۸ - ۳۲ ۸۴ ۸۱۶۴' : '028 - 32 84 8164'}
                    </div>
                  </div>
                </a>

                <div className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/5 px-4 py-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-white/10">
                    <Phone className="h-4 w-4 text-white" aria-hidden="true" />
                  </div>
                  <div className="flex flex-1 flex-wrap items-center justify-between gap-2 text-sm">
                    <span className="font-bold text-white">{isFa ? 'شماره تماس کارشناس فروش' : 'Sales Expert Mobile'}</span>
                    <span className="text-sm font-bold text-white" dir="ltr">
                      <a href="tel:+989107513004" className="hover:underline">09107513004</a>
                      {' - '}
                      <a href="tel:+989107512005" className="hover:underline">09107512005</a>
                    </span>
                  </div>
                </div>

                <a href={`mailto:${t.contact.emailValue}`} className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/5 px-4 py-3 transition-colors hover:bg-white/10">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-white/10">
                    <Mail className="h-5 w-5 text-white" aria-hidden="true" />
                  </div>
                  <div className="flex flex-1 flex-wrap items-center justify-between gap-2 text-sm">
                    <div className="font-bold text-white">{isFa ? 'آدرس ایمیل' : 'Email Address'}</div>
                    <div className="text-base font-bold text-white" dir="ltr">{t.contact.emailValue}</div>
                  </div>
                </a>
              </div>
            </div>

            <a
              href="https://maps.app.goo.gl/eyqmVhkZWXWiCa399"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex min-h-[260px] flex-col items-center justify-center overflow-hidden rounded-lg border border-white/15 bg-[var(--bg-ash)] p-6 text-center transition-colors hover:border-white/40 lg:col-span-5"
            >
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-50"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, var(--border-subtle) 1px, transparent 1px), linear-gradient(to bottom, var(--border-subtle) 1px, transparent 1px)',
                  backgroundSize: '28px 28px',
                }}
              />
              <div className="relative z-10 flex flex-col items-center gap-3">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--accent-ink)] shadow-lg transition-transform group-hover:scale-110">
                  <MapPin className="h-7 w-7" aria-hidden="true" />
                </div>
                <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)]/95 px-4 py-2 shadow-sm backdrop-blur-sm">
                  <div className="text-xs font-black text-[var(--text-primary)]">
                    {isFa ? 'کارخانه آذین چاپ البرز' : 'Azin Chap Alborz Factory'}
                  </div>
                  <div className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                    {isFa ? 'شهرک صنعتی کاسپین ۱، قزوین' : 'Caspian 1 Industrial Park, Qazvin'}
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-4 py-2 text-xs font-bold text-[var(--accent-ink)] shadow-md">
                  {isRtl ? <ArrowUpLeft className="h-3.5 w-3.5" aria-hidden="true" /> : <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />}
                  <span>{isFa ? 'مسیریابی روی نقشه گوگل' : 'Open in Google Maps'}</span>
                </span>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* 14. CERTIFICATES */}
      {visibleCertificates.length > 0 && (
        <section id="certificates" className="section-space bg-[var(--bg-ash)]">
          <div className="shell">
            <div className="mb-9 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <div className="section-eyebrow">{t.certificates.eyebrow}</div>
                <h2 className="section-title mt-3">{t.certificates.title}</h2>
                <p className="mt-3 max-w-2xl text-sm leading-8 text-[var(--text-muted)]">{t.certificates.subtitle}</p>
              </div>
              <Link
                href="/certifications/"
                className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-[var(--accent)] hover:underline"
              >
                <span>{isFa ? 'مشاهده افتخارات و ممیزی‌ها' : 'Honors & certifications'}</span>
                {isRtl ? <ArrowUpLeft className="h-4 w-4" aria-hidden="true" /> : <ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {visibleCertificates.map((cert, idx) => {
                const cardImage = cert.image;
                const hasBody = Boolean(cert.title || cert.issuer || (!cardImage && cert.code));
                return (
                  <div
                    key={idx}
                    className="reveal-card group flex flex-col justify-between overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/50 hover:shadow-[var(--shadow-card-hover)]"
                  >
                    {cardImage && (
                      <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden border-b border-[var(--border-subtle)] bg-white p-4">
                        <img
                          src={withBasePath(cardImage)}
                          alt={cert.title || cert.code || (isFa ? 'گواهینامه آذین چاپ' : 'Azin Chap certification')}
                          className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                          loading="lazy"
                          decoding="async"
                        />
                        {cert.code && (
                          <span className="absolute start-3 top-3 inline-flex items-center gap-1.5 rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 py-1 text-[11px] font-extrabold text-[var(--accent)] shadow-sm">
                            <Award className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{cert.code}</span>
                          </span>
                        )}
                      </div>
                    )}
                    {hasBody && (
                      <div className="flex flex-1 flex-col justify-center gap-2 p-5 text-center">
                        {!cardImage && cert.code && (
                          <div className="flex justify-center">
                            <span className="inline-flex items-center gap-1.5 rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 py-1 text-[11px] font-extrabold text-[var(--accent)] shadow-sm">
                              <Award className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>{cert.code}</span>
                            </span>
                          </div>
                        )}
                        {cert.title && (
                          <h3 className="text-base font-extrabold leading-snug text-[var(--text-primary)]">{cert.title}</h3>
                        )}
                        {cert.issuer && <p className="text-xs leading-6 text-[var(--text-muted)]">{cert.issuer}</p>}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 15. FAQ */}
      <section id="faq" className="section-space bg-[var(--bg-main)]">
        <div className="shell">
          <div className="grid items-start gap-6 lg:grid-cols-12 lg:gap-10">
            <div className="space-y-6 lg:sticky lg:top-24 lg:col-span-4">
              <div>
                <div className="section-eyebrow">{t.faq.eyebrow}</div>
                <h2 className="section-title mt-4">{t.faq.title}</h2>
                <p className="mt-3 text-sm leading-7 text-[var(--text-muted)]">{t.faq.subtitle}</p>
              </div>

              <div className="space-y-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-ash)] p-6 shadow-sm">
                <h3 className="text-base font-extrabold text-[var(--text-primary)]">{t.faq.supportTitle}</h3>
                <p className="text-xs leading-7 text-[var(--text-muted)] sm:text-sm">{t.faq.supportText}</p>
                <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-2">
                  <a
                    href="tel:+989107513004"
                    aria-label={isFa ? 'تماس با کارشناس فروش: 09107513004' : 'Call sales expert: 09107513004'}
                    dir="ltr"
                    className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-3.5 text-sm font-extrabold text-[var(--accent-ink)] shadow-sm transition hover:bg-[var(--accent-hover)]"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span>09107513004</span>
                  </a>
                  <a
                    href="tel:+989107512005"
                    aria-label={isFa ? 'تماس با کارشناس فروش: 09107512005' : 'Call sales expert: 09107512005'}
                    dir="ltr"
                    className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-3.5 text-sm font-extrabold text-[var(--accent-ink)] shadow-sm transition hover:bg-[var(--accent-hover)]"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span>09107512005</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="space-y-3 lg:col-span-8">
              {t.faq.items.map((item, idx) => {
                const isOpen = openFaqIdx === idx;
                const numLabel = String(idx + 1).padStart(2, '0');
                return (
                  <div
                    key={idx}
                    className={`overflow-hidden rounded-lg border bg-[var(--bg-surface)] transition-all duration-200 ${
                      isOpen
                        ? 'border-[var(--accent)]/50 shadow-[var(--shadow-card)]'
                        : 'border-[var(--border-subtle)] hover:border-[var(--accent)]/30'
                    }`}
                  >
                    <button
                      type="button"
                      id={`faq-button-${idx}`}
                      onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${idx}`}
                      className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-start text-sm font-extrabold sm:px-6 sm:py-5 sm:text-base"
                    >
                      <span className="flex items-center gap-3.5">
                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-xs font-black transition-colors ${
                            isOpen
                              ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                              : 'bg-[var(--bg-ash)] text-[var(--text-muted)]'
                          }`}
                        >
                          {numLabel}
                        </span>
                        <span className={isOpen ? 'text-[var(--accent)]' : 'text-[var(--text-primary)]'}>
                          {item.q}
                        </span>
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 transition-transform duration-300 ${
                          isOpen ? 'rotate-180 text-[var(--accent)]' : 'text-[var(--text-muted)]'
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    <div
                      id={`faq-panel-${idx}`}
                      role="region"
                      aria-labelledby={`faq-button-${idx}`}
                      className={`grid transition-[grid-template-rows] duration-200 ease-out ${
                        isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="border-t border-[var(--border-subtle)]/60 px-5 pb-5 pt-3 text-sm leading-8 text-[var(--text-muted)] sm:px-6 sm:ps-[4.25rem]">
                          {item.a}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* MOBILE SERVICE DETAIL MODAL */}
      {isMobileServiceModalOpen && activeService && (
        <div
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsMobileServiceModalOpen(false);
          }}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-[rgba(var(--overlay-rgb)/0.65)] p-3 backdrop-blur-sm md:hidden"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="mobile-service-title"
            className="relative max-h-[85vh] w-full overflow-y-auto rounded-lg bg-[var(--bg-surface)] p-6 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setIsMobileServiceModalOpen(false)}
              aria-label={t.modal.close}
              className="absolute end-4 top-4 rounded-full bg-[var(--bg-ash)] p-2 text-[var(--text-primary)]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
            <div className="mb-4 pe-12 text-xs font-bold text-[var(--accent)]">{activeService.code}</div>
            <h3 id="mobile-service-title" className="mb-3 text-start text-xl font-black">{activeService.title}</h3>
            <p className="mb-6 text-start text-sm leading-8 text-[var(--text-muted)]">{activeService.description}</p>
            <div className="grid grid-cols-1 gap-3">
              {activeService.specs.map((spec, idx) => (
                <div key={idx} className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-ash)] p-4 text-start">
                  <div className="mb-1 text-xs text-[var(--text-muted)]">{spec.label}</div>
                  <div className="text-sm font-bold">{spec.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
