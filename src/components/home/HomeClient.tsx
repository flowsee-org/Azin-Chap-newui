'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { withBasePath } from '@/lib/assets';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowUpLeft,
  ArrowUpRight,
  Award,
  CheckCircle2,
  ChevronDown,
  Disc,
  Download,
  FileText,
  Layers,
  Mail,
  MapPin,
  MessageSquareText,
  PackageCheck,
  Phone,
  Printer,
  Scissors,
  Sparkles,
  X,
} from 'lucide-react';
import { useSite } from '@/context/SiteContext';
import { type BlogItem, type ProjectItem, siteData } from '@/data/siteData';
import { PartnerLogosMarquee } from '@/components/shared/PartnerLogosMarquee';

export function HomeClient() {
  const { lang, dir, openQuote } = useSite();
  const t = siteData[lang];
  const isRtl = dir === 'rtl';

  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const [selectedServiceIdx, setSelectedServiceIdx] = useState<number | null>(null);
  const [serviceModalOpen, setServiceModalOpen] = useState(false);
  const [projectFilter, setProjectFilter] = useState<string>('ALL');
  const [openFaqIdx, setOpenFaqIdx] = useState<number>(-1);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedBlog, setSelectedBlog] = useState<BlogItem | null>(null);
  const projectsRowRef = useRef<HTMLDivElement>(null);

  // Reset project filter when language changes so filter labels match
  useEffect(() => {
    setProjectFilter('ALL');
  }, [lang]);

  // Close project/blog modal on Escape
  useEffect(() => {
    if (!selectedProject && !selectedBlog) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
        setSelectedBlog(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject, selectedBlog]);

  const filteredProjects =
    projectFilter === 'ALL'
      ? t.projects.items
      : t.projects.items.filter((item) => item.category === projectFilter);

  const activeService = t.services.items[activeServiceIdx] ?? t.services.items[0];
  const homeBlogs = t.blog.items.slice(0, 3);

  return (
    <>
      {/* 1. HERO */}
      <section id="hero" className="w-full relative overflow-hidden">
        <div className="relative w-full min-h-[520px] lg:min-h-[600px] flex flex-col justify-center">
          <img
            src="/azinchapui/images/machine-heliostar.jpg"
            alt={lang === 'fa' ? 'خط چاپ روتوگراور ۷ و ۸ رنگ آذین چاپ البرز' : 'Azin Chap Alborz Rotogravure Line'}
            className="absolute inset-0 w-full h-full object-cover object-center"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/75 to-black/50" />

          <div className="relative z-10 shell w-full pt-24 pb-16 lg:pt-32 lg:pb-24 flex-1 flex flex-col items-center justify-center text-center">
            <div className="w-full max-w-4xl mx-auto space-y-6 text-white">
              <h1 className="text-xl sm:text-3xl lg:text-[34px] lg:whitespace-nowrap font-black leading-[1.4] tracking-tight text-right sm:text-center">
                {t.hero.title}
              </h1>

              <p className="text-sm sm:text-lg text-white/90 leading-8 text-justify [text-align-last:right] sm:[text-align-last:center] max-w-3xl mx-auto">
                {t.hero.subtitle}
              </p>

              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center gap-3.5 pt-2 w-full">
                <button
                  type="button"
                  onClick={() => openQuote()}
                  className="w-full sm:w-auto justify-center inline-flex items-center gap-2 px-7 py-4 rounded-full text-sm font-bold bg-[var(--accent)] text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] active:scale-[0.98] transition shadow-lg shadow-[#AB052D]/30 min-h-[44px]"
                >
                  <span>{t.hero.primaryCta}</span>
                </button>

                <a
                  href="#projects"
                  className="w-full sm:w-auto justify-center inline-flex items-center gap-2 px-7 py-4 rounded-full text-sm font-bold bg-white/15 hover:bg-white/25 text-white backdrop-blur-md transition min-h-[44px]"
                >
                  <span>{t.hero.secondaryCta}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Hero Metrics Strip (Glassmorphic) */}
      <div className="shell -mt-12 relative z-20">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {t.hero.metrics.map((metric, i) => (
            <div
              key={i}
              className="group relative overflow-hidden rounded-2xl bg-white/85 backdrop-blur-xl border border-white/70 px-5 py-5 text-center shadow-[0_10px_35px_rgba(0,0,0,0.08)] hover:-translate-y-1.5 hover:bg-white/95 hover:border-[#AB052D]/40 hover:shadow-[0_18px_40px_rgba(171,5,45,0.14)] transition-all duration-300"
            >
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#AB052D]/0 via-[#AB052D]/70 to-[#AB052D]/0 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="text-xl sm:text-2xl font-black tracking-tight text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                {metric.value}
              </div>
              <div className="text-xs sm:text-sm text-[var(--text-muted)] mt-1.5 leading-6">{metric.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* 2. SERVICES */}
      <section id="services" className="section-space bg-[var(--bg-main)]">
        <div className="shell">
          {/* Desktop: side-by-side layout */}
          <div className="hidden md:flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="flex-1 space-y-2.5">
              <h2 className="text-xl sm:text-3xl font-black tracking-tight">{t.services.title}</h2>
              <p className="text-[var(--text-muted)] leading-8">{t.services.subtitle}</p>
            </div>
            <Link
              href="/capabilities/"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent)] hover:underline shrink-0"
            >
              <span>{lang === 'fa' ? 'مشاهده کل ماشین‌آلات' : 'Explore All Machinery'}</span>
            </Link>
          </div>

          <div className="hidden md:flex gap-8 items-stretch">
            <div className="lg:col-span-5 space-y-3 lg:space-y-0 lg:h-full lg:flex lg:flex-col lg:justify-between gap-3">
              {t.services.items.map((service, idx) => {
                const selected = idx === activeServiceIdx;
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => setActiveServiceIdx(idx)}
                    className={`w-full text-start p-6 rounded-3xl transition-all duration-300 ${
                      selected
                        ? 'bg-[var(--accent)] text-[var(--accent-ink)] shadow-md scale-[1.01]'
                        : 'bg-[var(--bg-ash)] text-[var(--text-primary)] hover:bg-[var(--accent-soft)]'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs font-mono opacity-75 mb-2">
                      <span>{service.code}</span>
                    </div>
                    <div className="text-lg font-extrabold">{service.title}</div>
                    <div
                      className={`text-sm mt-1 ${
                        selected ? 'text-white/85' : 'text-[var(--text-muted)]'
                      }`}
                    >
                      {service.subtitle}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-8 sm:p-10 shadow-[0_12px_40px_rgba(0,0,0,0.04)] overflow-hidden min-h-[750px] sm:min-h-[540px] lg:min-h-[460px] flex flex-col justify-between">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.22, ease: 'easeOut' }}
                  className="flex flex-col justify-between h-full flex-1"
                >
                  <div>
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--bg-ash)] text-xs font-mono text-[var(--text-muted)] mb-5">
                      <Layers className="w-3.5 h-3.5 text-[var(--accent)]" />
                      <span>{activeService.code}</span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-black mb-3">{activeService.title}</h3>
                    <p className="text-[var(--text-muted)] leading-8 mb-8">{activeService.description}</p>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4 mt-auto">
                    {activeService.specs.map((spec, idx) => (
                      <div key={idx} className="rounded-2xl bg-[var(--bg-ash)] border border-[var(--border-subtle)]/60 p-5">
                        <div className="text-xs text-[var(--text-muted)] mb-1">{spec.label}</div>
                        <div className="text-sm font-bold">{spec.value}</div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Mobile: modal pop-up layout for services */}
          <div className="md:hidden space-y-3">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-6">
              <div className="flex-1 space-y-2.5">
                <h2 className="text-xl sm:text-3xl font-black tracking-tight">{t.services.title}</h2>
                <p className="text-[var(--text-muted)] leading-8">{t.services.subtitle}</p>
              </div>
              <Link
                href="/capabilities/"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent)] hover:underline shrink-0"
              >
                <span>{lang === 'fa' ? 'مشاهده کل ماشین‌آلات' : 'Explore All Machinery'}</span>
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-3">
              {t.services.items.map((service, idx) => (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => {
                    setSelectedServiceIdx(idx);
                    setServiceModalOpen(true);
                  }}
                  className="w-full flex items-start justify-between p-6 rounded-3xl bg-[var(--bg-ash)] border border-[var(--border-subtle)] transition-all duration-300 hover:border-[var(--accent)]/40 text-start"
                >
                  <div className="flex-1">
                    <div className="flex items-center justify-between text-xs font-mono opacity-75 mb-2">
                      <span>{service.code}</span>
                    </div>
                    <div className="text-lg font-extrabold">{service.title}</div>
                    <div className="text-sm mt-1 text-[var(--text-muted)]">{service.subtitle}</div>
                  </div>
                  <span className="text-[11px] font-bold text-[var(--accent)]">
                    {lang === 'fa' ? 'بیشتر' : 'More'}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Service Detail Modal */}
          {serviceModalOpen && selectedServiceIdx !== null && (
            <div
              onClick={(e) => {
                if (e.target === e.currentTarget) setServiceModalOpen(false);
              }}
              className="fixed inset-0 z-50 md:hidden bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
              role="dialog"
              aria-modal="true"
            >
              <div
                className="my-auto w-full max-w-md overflow-hidden rounded-3xl bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-2xl relative max-h-[85dvh] overflow-y-auto"
              >
                <button
                  type="button"
                  onClick={() => setServiceModalOpen(false)}
                  aria-label="بستن"
                  className="p-2.5 rounded-full bg-white/90 text-neutral-900 shadow absolute top-4 end-4 z-10"
                >
                  <X className="w-4 h-4" />
                </button>
                <div className="p-6 sm:p-8 space-y-6">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--bg-ash)] text-xs font-mono text-[var(--text-muted)] mb-5">
                    <Layers className="w-3.5 h-3.5 text-[var(--accent)]" />
                    <span>{t.services.items[selectedServiceIdx]?.code}</span>
                  </div>
                  <h3 className="text-2xl font-black">{t.services.items[selectedServiceIdx]?.title}</h3>
                  <p className="text-[var(--text-muted)] leading-8 mb-6">{t.services.items[selectedServiceIdx]?.description}</p>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {t.services.items[selectedServiceIdx]?.specs.map((spec, sidx) => (
                      <div
                        key={sidx}
                        className="rounded-2xl bg-[var(--bg-ash)] border border-[var(--border-subtle)]/60 p-5"
                      >
                        <div className="text-xs text-[var(--text-muted)] mb-1">{spec.label}</div>
                        <div className="text-sm font-bold">{spec.value}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 3. PROJECTS (PORTFOLIO) */}
      <section id="projects" className="section-space bg-[var(--bg-ash)]">
        <div className="shell">
          {/* Mobile: header with tags scrollable */}
          <div className="md:hidden space-y-3 mb-6">
            <div className="space-y-3">
              <h2 className="text-xl sm:text-3xl font-black tracking-tight text-right">{t.projects.title}</h2>
              <p className="text-[var(--text-muted)] leading-8 text-right">{t.projects.subtitle}</p>
            </div>
            {/* Scrollable tags */}
            <div className="overflow-x-auto no-scrollbar whitespace-nowrap pb-2">
              <div className="inline-flex gap-2">
                <button
                  type="button"
                  onClick={() => setProjectFilter('ALL')}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition min-h-[36px] ${
                    projectFilter === 'ALL'
                      ? 'bg-[var(--accent)] text-[var(--accent-ink)] shadow-sm'
                      : 'bg-[var(--bg-surface)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {t.projects.filterAll}
                </button>
                {t.projects.filters.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setProjectFilter(cat)}
                    className={`px-4 py-2 rounded-full text-xs font-bold transition min-h-[36px] ${
                      projectFilter === cat
                        ? 'bg-[var(--accent)] text-[var(--accent-ink)] shadow-sm'
                        : 'bg-[var(--bg-surface)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="relative overflow-visible">
            <div
              ref={projectsRowRef}
              className="project-carousel flex flex-nowrap overflow-x-auto gap-4 scroll-smooth snap-x no-scrollbar"
            >
              {filteredProjects.map((project) => (
                <Link
                  key={project.id}
                  href={`/portfolio/#${project.id}`}
                  className="reveal-card group flex flex-col justify-between w-[82%] sm:w-[48%] lg:w-[calc((100%-4.5rem)/4)] shrink-0 snap-start rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_18px_45px_rgba(0,0,0,0.08)] hover:border-[var(--accent)]/40 hover:-translate-y-1 transition-all duration-300"
                >
                  <div>
                    <div className="relative aspect-[4/3] overflow-hidden bg-white border-b border-[var(--border-subtle)]">
                      <img
                        src={withBasePath(project.image)}
                        alt={project.title}
                        className="w-full h-full object-contain bg-white p-2 group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                        decoding="async"
                      />
                      <span className="absolute top-3.5 start-3.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-white/95 text-slate-900 border border-[var(--border-subtle)] shadow-sm backdrop-blur-sm">
                        {project.category}
                      </span>
                    </div>
                    <div className="p-5 pb-3 space-y-2">
                      <div className="text-[11px] font-mono text-[var(--text-muted)]">{project.material}</div>
                      <h3 className="text-base font-extrabold leading-snug group-hover:text-[var(--accent)] transition-colors line-clamp-1">
                        {project.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-6 line-clamp-2">{project.summary}</p>
                    </div>
                  </div>
                  <div className="px-5 pb-5 pt-2 inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent)]">
                    <span>{t.projects.inspectLabel}</span>
                  </div>
                </Link>
              ))}
            </div>
            <div className="absolute left-0 top-1/2 -translate-y-1/2">
              <button
                type="button"
                aria-label={lang === 'fa' ? 'اسکرول به چپ' : 'Scroll Left'}
                onClick={() => projectsRowRef.current?.scrollBy({ left: -360, behavior: 'smooth' })}
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-primary)] hover:bg-[var(--accent)] hover:text-white hover:border-[var(--accent)] shadow-lg transition z-10"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            </div>
          </div>
          <Link href="/portfolio/" className="mt-4 w-full inline-flex items-center justify-center px-5 py-3 rounded-full text-sm font-bold bg-[var(--accent)] text-[var(--accent-ink)] shadow-sm min-h-[44px]">
            {lang === 'fa' ? 'همه نمونه‌کارها و برندها' : 'Full Portfolio & Clients'}
          </Link>
        </div>
      </section>
      {/* 4. COMPACT 4-CARD PRODUCT BRANCHES (CYLINDER & LABEL) */}
      <section id="why-us" className="section-space bg-[var(--bg-main)]">
        <div className="shell">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="flex-1 space-y-2">
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
                {lang === 'fa' ? 'ساختار تخصصی سیلندر و لیبل' : 'Cylinder & Label Product Lines'}
              </h2>
              <p className="text-sm text-[var(--text-muted)] leading-7">
                {lang === 'fa'
                  ? 'تفکیک تخصصی خدمات به دو شاخه «سیلندر» و «لیبل» (PVC، OPP، پلی‌استر و CPP) در ضخامت‌های ۳۰ تا ۵۰ میکرون.'
                  : 'Specialized production & rotogravure printing across Cylinder and Label (PVC, OPP, PET, CPP) from 30μ to 50μ.'}
              </p>
            </div>
            <Link
              href="/products/"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent)] hover:underline shrink-0"
            >
              <span>{lang === 'fa' ? 'مشاهده کاتالوگ کامل محصولات' : 'Full Product Catalog'}</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                href: '/products/shrink-sleeve-pvc-360/',
                tag: lang === 'fa' ? 'محصول ویژه • لیبل' : 'FEATURED • LABEL',
                title: lang === 'fa' ? 'تولید فیلم و لیبل PVC شرینک' : 'PVC Shrink Film & Sleeve',
                desc:
                  lang === 'fa'
                    ? 'تنها تولیدکننده فیلم PVC عرض ۱۰۵۰ میلی‌متر در ایران — ۳۰ تا ۵۰ میکرون و شرینک ۵۸٪.'
                    : 'Iran’s sole 1050mm PVC shrink film producer — 30–50μ & 58% shrink rate.',
                featured: true,
              },
              {
                href: '/products/ffs-snack-metallized-roll/',
                tag: lang === 'fa' ? 'لیبل • OPP / BOPP' : 'LABEL • OPP / BOPP',
                title: lang === 'fa' ? 'چاپ لیبل رول OPP و BOPP' : 'OPP & BOPP Roll Printing',
                desc:
                  lang === 'fa'
                    ? 'چاپ روتوگراور ۸ رنگ رول‌های صدفی، متالایز و شفاف برای صنایع غذایی، آرایشی و شوینده.'
                    : '8-color rotogravure on pearlized, metallized & clear OPP/BOPP.',
                featured: false,
              },
              {
                href: '/products/stand-up-zipper-pouch/',
                tag: lang === 'fa' ? 'لیبل • پلی‌استر و CPP' : 'LABEL • PET & CPP',
                title: lang === 'fa' ? 'چاپ پلی‌استر ۷۰٪ شرینک و CPP' : 'PET 70% Shrink & CPP',
                desc:
                  lang === 'fa'
                    ? 'اسلیو شرینک ۷۰ درصد شرینک، لفاف چندلایه ۳۰ و ۳۵ میکرون با آلومینیوم و محافظ داخلی.'
                    : '70% shrink PET sleeves & multi-layer 30μ/35μ CPP foil laminates.',
                featured: false,
              },
              {
                href: '/capabilities/',
                tag: lang === 'fa' ? 'سیلندر • حکاکی' : 'CYLINDER • ENGRAVING',
                title: lang === 'fa' ? 'ساخت و حکاکی سیلندر چاپ' : 'Cylinder Manufacturing',
                desc:
                  lang === 'fa'
                    ? 'خط کامل سیلندرسازی اروپایی با حداقل ۲۰٪ کاهش قیمت تمام‌شده سیلندر برای مشتریان.'
                    : 'In-house European cylinder engraving line cutting cylinder cost by 20%.',
                featured: false,
              },
            ].map((card, i) => (
              <Link
                key={i}
                href={card.href}
                className={`reveal-card group rounded-3xl p-6 flex flex-col justify-between space-y-4 transition-all hover:-translate-y-1 ${
                  card.featured
                    ? 'bg-[var(--accent)] text-white shadow-lg shadow-[#AB052D]/25 ring-2 ring-[#AB052D]'
                    : 'bg-[var(--bg-ash)] text-[var(--text-primary)] border border-[var(--border-subtle)] hover:border-[var(--accent)]'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`px-2.5 py-1 rounded-full text-[10px] font-mono font-bold ${
                        card.featured
                          ? 'bg-white text-[var(--accent)]'
                          : 'bg-[var(--bg-surface)] text-[var(--accent)]'
                      }`}
                    >
                      {card.tag}
                    </span>
                  </div>
                  <h3 className="text-base font-black leading-snug">{card.title}</h3>
                  <p className={`text-xs leading-6 ${card.featured ? 'text-white/90' : 'text-[var(--text-muted)]'}`}>
                    {card.desc}
                  </p>
                </div>
                <div className={`text-[11px] font-bold ${card.featured ? 'text-white' : 'text-[var(--accent)]'}`}>
                  {lang === 'fa' ? 'مشاهده جزئیات ←' : 'View Details →'}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CATALOG CTA */}
      <section id="catalog-cta" className="py-12 bg-[var(--bg-main)]">
        <div className="shell">
          {/* Mobile: stacked layout */}
          <div className="md:hidden space-y-6">
            <h2 className="text-xl sm:text-3xl font-black leading-tight text-right">{t.catalog.title}</h2>
            <img
              src="/images/awards/trophy-1.jpg"
              alt="Catalog"
              className="w-full h-48 object-cover rounded-3xl border border-[var(--border-subtle)] mx-auto mb-4"
            />
            <p className="text-[var(--text-muted)] leading-8 text-right">{t.catalog.subtitle}</p>
            <button
              type="button"
              onClick={() => openQuote(lang === 'fa' ? 'کاتالوگ فنی ۲۰۲۶' : '2026 Technical Spec Book')}
              className="w-full inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full text-sm font-bold bg-[var(--accent)] text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] transition shadow-md min-h-[44px]"
            >
              <Download className="w-4 h-4" />
              <span>{t.catalog.button}</span>
            </button>
          </div>

          {/* Desktop: side-by-side layout */}
          <div className="hidden md:flex flex-col md:flex-row md:items-end justify-between gap-10">
            <div className="flex-1">
              <h2 className="text-xl sm:text-3xl font-black leading-tight">{t.catalog.title}</h2>
              <p className="text-[var(--text-muted)] leading-8 max-w-xl">{t.catalog.subtitle}</p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => openQuote(lang === 'fa' ? 'کاتالوگ فنی ۲۰۲۶' : '2026 Technical Spec Book')}
                  className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full text-sm font-bold bg-[var(--accent)] text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] transition shadow-md min-h-[44px]"
                >
                  <Download className="w-4 h-4" />
                  <span>{t.catalog.button}</span>
                </button>
              </div>
            </div>
            <div className="flex items-center justify-center py-6">
              <div
                className="swatch-stage"
                role="button"
                tabIndex={0}
                aria-label={t.catalog.button}
                onClick={() => openQuote(lang === 'fa' ? 'کاتالوگ فنی ۲۰۲۶' : '2026 Technical Spec Book')}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openQuote(lang === 'fa' ? 'کاتالوگ فنی ۲۰۲۶' : '2026 Technical Spec Book');
                  }
                }}
              >
                <div className="swatch-card swatch-card-1 bg-[#E5E7EB] p-6 flex flex-col justify-between shadow-md">
                  <span className="text-[11px] font-mono text-neutral-600">MET-PET 12μ</span>
                  <span className="text-xs font-mono text-neutral-700">BARRIER FILM</span>
                </div>
                <div className="swatch-card swatch-card-2 bg-[#AB052D] text-white p-6 flex flex-col justify-between shadow-lg">
                  <span className="text-[11px] font-mono text-white/75">BOPP PEARL 35μ</span>
                  <span className="text-xs font-mono text-white/95">ROTOGRAVURE</span>
                </div>
                <div className="swatch-card swatch-card-3 bg-white text-[var(--text-primary)] p-7 flex flex-col justify-between shadow-xl border border-[var(--border-subtle)]">
                  <div className="flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)]">
                    <span>2026</span>
                    <span>SPEC BOOK</span>
                  </div>
                  <div className="space-y-2 text-end">
                    <div className="w-10 h-1 rounded-full bg-[var(--accent)] ms-auto" />
                    <div className="text-lg font-black">{t.brandName}</div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="w-8 h-8 rounded-full bg-[var(--accent-soft)] flex items-center justify-center">
                      <Download className="w-3.5 h-3.5 text-[var(--accent)]" />
                    </span>
                    <span className="text-xs font-mono font-bold text-[var(--text-primary)]">PDF / 4.2MB</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. EXECUTION TIMELINE - Mobile: 2 columns for first 6 cards, last one full width */}
      <section id="timeline" className="section-space bg-[var(--bg-main)]">
        <div className="shell space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex-1 space-y-2.5">
              <h2 className="text-xl sm:text-3xl font-black tracking-tight text-right">{t.timeline.title}</h2>
              <p className="text-[var(--text-muted)] leading-8 text-right">{t.timeline.subtitle}</p>
            </div>
            <div className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-[var(--accent-soft)] border border-[var(--accent-border)] text-xs font-extrabold text-[var(--accent)] shrink-0">
              <span>{lang === 'fa' ? 'جمع کل زمان‌بندی اجرا: ۲۵ تا ۳۵ روز کاری' : 'Total Lead Time: 25–35 Business Days'}</span>
            </div>
          </div>

          {/* Mobile: 2 columns for first 6 cards, last one full width */}
          <div className="md:hidden grid grid-cols-2 gap-3">
            {(() => {
              const timelineSteps =
                lang === 'fa'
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
              return timelineSteps.map((st, idx) => (
                <motion.div
                  key={st.step}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className={idx === 6 ? 'col-span-2 min-w-0' : 'min-w-0'}
                >
                  <div className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-3.5 sm:p-5 shadow-[0_8px_28px_rgba(0,0,0,0.03)] flex flex-col gap-2 h-full">
                    <div className="flex flex-col items-start gap-1.5 text-[10px] text-[var(--text-muted)]">
                      <span className="font-bold text-[var(--accent)]">{st.phase}</span>
                      <span className="px-2 py-1 rounded-full text-[10px] font-bold bg-[var(--bg-ash)] text-[var(--accent)] border border-[var(--accent-border)]">
                        {st.duration}
                      </span>
                    </div>
                    <h3 className="text-sm sm:text-base font-black text-[var(--text-primary)]">{st.title}</h3>
                    <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-6">{st.desc}</p>
                  </div>
                </motion.div>
              ));
            })()
          </div>

          {/* Desktop: original timeline layout */}
          <div className="hidden md:block relative max-w-6xl mx-auto py-4">
            <motion.div
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.9, ease: 'easeOut' }}
              style={{ originY: 0 }}
              className="absolute left-1/2 -translate-x-1/2 top-6 bottom-6 w-0.5 bg-gradient-to-b from-[var(--accent)] via-[var(--accent)]/40 to-[var(--border-subtle)]"
            />

            <div className="space-y-4 md:space-y-5">
              {steps.map((st, idx) => {
                const IconComp = st.icon;
                const textOnRight = idx % 2 === 0;
                return (
                  <motion.div
                    key={st.step}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4, delay: idx * 0.06 }}
                    className="relative grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-16 items-center"
                  >
                    <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-[var(--accent)] text-white items-center justify-center text-xs font-black ring-8 ring-[var(--bg-main)] shadow-md shadow-[#AB052D]/25">
                      {st.step}
                    </div>

                    <div
                      className={`${
                        textOnRight ? 'md:order-1 md:text-start' : 'md:order-2 md:text-start'
                      } rounded-3xl bg-[var(--bg-ash)] border border-[var(--border-subtle)] p-6 sm:p-7 space-y-2.5 hover:border-[var(--accent)]/50 hover:shadow-md transition-all`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[11px] font-bold text-[var(--accent)]">{st.phase}</span>
                        <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-[var(--bg-surface)] text-[var(--accent)] border border-[var(--accent-border)]">
                          {st.duration}
                        </span>
                      </div>
                      <h3 className="text-lg font-black text-[var(--text-primary)]">{st.title}</h3>
                      <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-7">{st.desc}</p>
                    </div>

                    <div
                      className={`${
                        textOnRight ? 'md:order-2 md:justify-start' : 'md:order-1 md:justify-end'
                      } hidden md:flex items-center`}
                    >
                      <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-[#AB052D]/10 to-[#AB052D]/5 border border-[#AB052D]/20 flex items-center justify-center shadow-sm group hover:scale-105 transition-transform">
                        <IconComp className="w-11 h-11 text-[var(--accent)] stroke-[1.75]" />
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
      {/* 7. QUICK QUOTE DIRECT CALL BOX */}
      <section id="contact" className="section-space bg-[var(--bg-ash)]">
        <div className="shell">
          <div className="reveal-card rounded-[28px] bg-[#730620] text-white p-6 sm:p-10 lg:p-12 grid lg:grid-cols-12 gap-8 items-stretch shadow-xl">
            <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
              <div className="space-y-2">
                <h2 className="text-xl sm:text-2xl lg:text-[28px] font-black leading-[1.5] tracking-tight text-white">
                  {lang === 'fa'
                    ? 'استعلام قیمت و تماس مستقیم با کارشناس فروش'
                    : 'Price Inquiry & Direct Sales Consultation'}
                </h2>
                <p className="text-sm text-white/80 leading-7">
                  {lang === 'fa'
                    ? 'پاسخگویی مستقیم شنبه تا چهارشنبه ۸ الی ۱۶:۳۰'
                    : 'Sat–Wed 08:00–16:30 Direct Response'}
                </p>
              </div>

              <div className="space-y-3.5">
                <div className="rounded-2xl bg-white/10 border border-white/10 px-5 py-4 flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1 flex flex-wrap items-center justify-between gap-2 text-sm">
                    <div className="font-semibold text-white">
                      {lang === 'fa' ? 'قزوین، کاسپین ۱، میدان دهخدا، خیابان نهم' : 'Caspian 1, 9th St., Qazvin'}
                    </div>
                    <div className="text-base font-mono font-bold text-white" dir="ltr">
                      {lang === 'fa' ? 'صندوق پستی: ۳۱۴۱-۳۴۱۸۵' : 'P.O. Box: 34185-3141'}
                    </div>
                  </div>
                </div>

                <a
                  href="tel:+982832848164"
                  className="rounded-2xl bg-white/10 hover:bg-white/15 border border-white/10 px-5 py-4 flex items-center gap-4 transition-colors"
                >
                  <div className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1 flex flex-wrap items-center justify-between gap-2 text-sm">
                    <div className="font-bold text-white">
                      {lang === 'fa' ? 'شماره تماس' : 'Phone Number'}
                    </div>
                    <div className="font-mono font-bold text-white text-base" dir="ltr">
                      {lang === 'fa' ? '۰۲۸ - ۳۲ ۸۴ ۸۱۶۴' : '028 - 32 84 8164'}
                    </div>
                  </div>
                </a>

                <a
                  href={`mailto:${t.contact.emailValue}`}
                  className="rounded-2xl bg-white/10 hover:bg-white/15 border border-white/10 px-5 py-4 flex items-center gap-4 transition-colors"
                >
                  <div className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1 flex flex-wrap items-center justify-between gap-2 text-sm">
                    <div className="font-bold text-white">
                      {lang === 'fa' ? 'آدرس ایمیل' : 'Email Address'}
                    </div>
                    <div className="font-mono font-bold text-white text-base" dir="ltr">
                      {t.contact.emailValue}
                    </div>
                  </div>
                </a>
              </div>
            </div>

            <a
              href="https://maps.google.com/maps?q=36.1786,50.3247"
              target="_blank"
              rel="noopener noreferrer"
              className="lg:col-span-5 min-h-[260px] rounded-2xl overflow-hidden border border-white/15 bg-[#f4f5f7] relative flex flex-col items-center justify-center p-6 text-center group hover:border-white/40 transition-colors"
            >
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-35"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, #cbd5e1 1px, transparent 1px), linear-gradient(to bottom, #cbd5e1 1px, transparent 1px)',
                  backgroundSize: '28px 28px',
                }}
              />
              <div className="relative z-10 flex flex-col items-center gap-3">
                <div className="w-14 h-14 rounded-full bg-[#AB052D] text-white flex items-center justify-center shadow-lg shadow-[#AB052D]/35 group-hover:scale-110 transition-transform">
                  <MapPin className="w-7 h-7" />
                </div>
                <div className="bg-white/95 backdrop-blur-sm px-4 py-2 rounded-xl shadow-sm border border-slate-200">
                  <div className="text-xs font-black text-slate-900">
                    {lang === 'fa' ? 'کارخانه آذین چاپ البرز' : 'Azin Chap Alborz Factory'}
                  </div>
                  <div className="text-[11px] text-slate-500 mt-0.5">
                    {lang === 'fa' ? 'شهرک صنعتی کاسپین ۱، قزوین' : 'Caspian 1 Industrial Park, Qazvin'}
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#AB052D] text-white text-xs font-bold shadow-md">
                  <span>{lang === 'fa' ? 'مسیریابی روی نقشه گوگل' : 'Open in Google Maps'}</span>
                </span>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* 8. PARTNER BRANDS WITH LOGO BADGES */}
      <section id="partners" className="section-space bg-[var(--bg-main)]">
        <div className="shell">
          <div className="mb-8 md:mb-10 space-y-2.5 text-right md:text-center max-w-3xl mx-auto">
            <h2 className="text-xl sm:text-4xl font-black tracking-tight text-right md:text-center">
              {lang === 'fa' ? 'برندهای معتبر تحت همکاری آذین چاپ البرز' : 'Trusted by Leading Food, Cosmetic & Detergent Brands'}
            </h2>
            <p className="text-[var(--text-muted)] leading-8">
              {lang === 'fa'
                ? 'تأمین‌کننده اصلی لیبل و لفاف بسته‌بندی برندهای برتر صنایع غذایی، آرایشی و بهداشتی و شوینده کشور و منطقه.'
                : 'Primary supplier of shrink sleeves, roll labels, and flexible laminates across food, cosmetics, and detergents.'}
            </p>
          </div>

          <PartnerLogosMarquee lang={lang} />
        </div>
      </section>

      {/* 9. BLOG (Smooth 3-Col Grid without Text Reflow) */}
      <section id="blog" className="section-space bg-[var(--bg-ash)]">
        <div className="shell">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="flex-1 space-y-2.5">
              <h2 className="text-xl sm:text-3xl font-black tracking-tight">{t.blog.title}</h2>
              <p className="text-[var(--text-muted)] leading-8">{t.blog.subtitle}</p>
            </div>
            <Link
              href="/articles/"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent)] hover:underline shrink-0"
            >
              <span>{lang === 'fa' ? 'آرشیو مقالات و اخبار' : 'All Articles & News'}</span>
            </Link>
          </div>

          <div className="flex md:grid md:grid-cols-3 gap-4 md:gap-7 overflow-x-auto md:overflow-visible snap-x no-scrollbar pb-4 md:pb-0">
            {homeBlogs.map((post) => (
              <article
                key={post.id}
                onClick={() => setSelectedBlog(post)}
                className="group flex flex-col cursor-pointer shrink-0 w-[82%] md:w-auto snap-start rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.03)] hover:-translate-y-1.5 hover:shadow-[0_20px_45px_rgba(171,5,45,0.1)] hover:border-[var(--accent)]/40 transition-all duration-300"
              >
                <div className="h-56 overflow-hidden">
                    <img
                      src={withBasePath(post.image)}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      loading="lazy"
                      decoding="async"
                    />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between text-[11px] text-[var(--text-muted)]">
                      <span className="font-bold text-[var(--accent)]">{post.category}</span>
                      <span>{post.readTime}</span>
                    </div>
                    <h3 className="text-lg font-extrabold leading-snug group-hover:text-[var(--accent)] transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-7">
                      {post.excerpt}
                    </p>
                  </div>
                  <div className="pt-2 flex items-center justify-between text-xs font-bold">
                    <span className="text-[var(--text-muted)] font-normal">{post.date}</span>
                    <span className="inline-flex items-center gap-1 text-[var(--accent)]">
                      {t.blog.readMore}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 10. CERTIFICATES */}
      <section id="certificates" className="section-space bg-[var(--bg-main)]">
        <div className="shell">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="flex-1 space-y-2.5">
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
                {lang === 'fa' ? 'گواهینامه‌ها، استانداردها و افتخارات' : t.certificates.title}
              </h2>
              <p className="text-[var(--text-muted)] leading-8">{t.certificates.subtitle}</p>
            </div>
            <Link
              href="/certifications/"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent)] hover:underline shrink-0"
            >
              <span>{lang === 'fa' ? 'مشاهده افتخارات و ممیزی‌ها' : 'Honors & Audit Scope'}</span>
              {isRtl ? <ArrowUpLeft className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
            </Link>
          </div>

          <div className="flex md:grid md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 overflow-x-auto md:overflow-visible snap-x no-scrollbar pb-4 md:pb-0 items-stretch">
            {t.certificates.items.map((cert, idx) => {
              const cardImages = [
                '/images/awards/trophy-1.jpg',
                '/images/awards/trophy-2.jpg',
                '/images/awards/trophy-3.jpg',
                '/images/awards/trophy-4.jpg',
              ];
              return (
                <div
                  key={idx}
                  className="reveal-card group shrink-0 w-[82%] md:w-auto snap-start rounded-3xl bg-[var(--bg-surface)] overflow-hidden border border-[var(--border-subtle)] flex flex-col justify-between shadow-[0_8px_28px_rgba(0,0,0,0.03)] hover:shadow-[0_16px_40px_rgba(171,5,45,0.08)] hover:border-[var(--accent)]/40 hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="aspect-[4/3] overflow-hidden relative bg-white border-b border-[var(--border-subtle)] flex items-center justify-center p-4">
                    <img
                      src={withBasePath(cardImages[idx % cardImages.length])}
                      alt={cert.title}
                      className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="absolute top-3 start-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-extrabold bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent-border)] shadow-sm">
                      <Award className="w-3.5 h-3.5" />
                      <span>{cert.code}</span>
                    </span>
                  </div>
                  <div className="p-6 space-y-2 text-center flex-1 flex flex-col justify-center">
                    <h3 className="font-extrabold text-base text-[var(--text-primary)] leading-snug">
                      {cert.title}
                    </h3>
                    <p className="text-xs text-[var(--text-muted)] leading-6">{cert.issuer}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 11. FAQ (Two-Column Sticky Support + Numbered Accordion) */}
      <section id="faq" className="section-space bg-[var(--bg-ash)]">
        <div className="shell">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
              <div className="space-y-3">
                <h2 className="text-xl sm:text-3xl font-black leading-[1.4] tracking-tight">
                  {t.faq.title}
                </h2>
                <p className="text-sm text-[var(--text-muted)] leading-7">{t.faq.subtitle}</p>
              </div>

              <div className="rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-6 space-y-4 shadow-sm">
                <h3 className="text-base font-extrabold text-[var(--text-primary)]">
                  {t.faq.supportTitle}
                </h3>
                <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-7">
                  {t.faq.supportText}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => openQuote()}
                    className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-full text-xs font-bold bg-[var(--accent)] text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] transition shadow-sm min-h-[44px]"
                  >
                    <span>{t.faq.supportCta}</span>
                    {isRtl ? (
                      <ArrowUpLeft className="w-3.5 h-3.5" />
                    ) : (
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    )}
                  </button>
                  <a
                    href="tel:+982832848164"
                    dir="ltr"
                    className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-full text-xs font-bold bg-[var(--bg-ash)] text-[var(--text-primary)] hover:text-[var(--accent)] transition min-h-[44px]"
                  >
                    <Phone className="w-3.5 h-3.5 text-[var(--accent)]" />
                    <span>{lang === 'fa' ? '۰۲۸-۳۲۸۴۸۱۶۴' : '028-32848164'}</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-5 md:space-y-3">
              {t.faq.items.map((item, idx) => {
                const isOpen = openFaqIdx === idx;
                const numLabel = String(idx + 1).padStart(2, '0');
                return (
                  <div
                    key={idx}
                    className={`rounded-2xl bg-[var(--bg-surface)] border transition-all duration-200 overflow-hidden ${
                      isOpen
                        ? 'border-[var(--accent)]/50 shadow-[0_8px_24px_rgba(171,5,45,0.06)]'
                        : 'border-[var(--border-subtle)] hover:border-[var(--accent)]/30'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="w-full px-5 sm:px-6 py-4.5 sm:py-5 text-start flex items-center justify-between gap-4 font-extrabold text-sm sm:text-base min-h-[56px]"
                    >
                      <span className="flex items-center gap-3.5">
                        <span
                          className={`w-8 h-8 rounded-xl text-xs font-mono font-black flex items-center justify-center shrink-0 transition-colors ${
                            isOpen
                              ? 'bg-[var(--accent)] text-white'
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
                        className={`w-5 h-5 shrink-0 transition-transform duration-300 ${
                          isOpen ? 'rotate-180 text-[var(--accent)]' : 'text-[var(--text-muted)]'
                        }`}
                      />
                    </button>
                    <div
                      className={`grid transition-[grid-template-rows] duration-200 ease-out ${
                        isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="px-5 sm:px-6 pb-5 ps-16 sm:ps-[4.25rem] text-sm text-[var(--text-muted)] leading-8 border-t border-[var(--border-subtle)]/50 pt-3">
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


      {/* PROJECT / BLOG INSPECTION MODAL */}
      {(selectedProject || selectedBlog) && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setSelectedProject(null);
              setSelectedBlog(null);
            }
          }}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            role="dialog"
            aria-modal="true"
            className="bg-[var(--bg-surface)] text-[var(--text-primary)] rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl relative max-h-[90vh] overflow-y-auto"
          >
            <button
              type="button"
              onClick={() => {
                setSelectedProject(null);
                setSelectedBlog(null);
              }}
              aria-label={t.modal.close}
              className="p-2.5 rounded-full bg-white/90 text-neutral-900 shadow absolute top-4 end-4 z-10"
            >
              <X className="w-4 h-4" />
            </button>

            {selectedProject && (
              <div>
                <img
                  src={withBasePath(selectedProject.image)}
                  alt={selectedProject.title}
                  className="w-full h-72 sm:h-96 object-contain bg-white p-4 border-b border-[var(--border-subtle)]"
                />
                <div className="p-7 sm:p-8 space-y-4">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[var(--text-muted)]">
                    <span className="px-3 py-1 rounded-full bg-[var(--bg-ash)] font-bold text-[var(--text-primary)]">
                      {selectedProject.category}
                    </span>
                    <span>{selectedProject.material}</span>
                  </div>
                  <h3 className="text-2xl font-black">{selectedProject.title}</h3>
                  <div className="text-xs font-bold text-[var(--accent)]">
                    {t.projects.clientLabel}: {selectedProject.client}
                  </div>
                  <p className="text-sm text-[var(--text-muted)] leading-8">
                    {selectedProject.summary}
                  </p>
                </div>
              </div>
            )}

            {selectedBlog && (
              <div>
                <img
                  src={withBasePath(selectedBlog.image)}
                  alt={selectedBlog.title}
                  className="w-full h-72 sm:h-96 object-cover"
                />
                <div className="p-7 sm:p-8 space-y-4">
                  <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--text-muted)]">
                    <FileText className="w-4 h-4 text-[var(--accent)]" />
                    <span className="font-bold text-[var(--accent)]">{selectedBlog.category}</span>
                    <span>•</span>
                    <span>{selectedBlog.date}</span>
                    <span>•</span>
                    <span>{selectedBlog.readTime}</span>
                  </div>
                  <h3 className="text-2xl font-black leading-snug">{selectedBlog.title}</h3>
                  <p className="text-sm text-[var(--text-muted)] leading-8">{selectedBlog.content}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
