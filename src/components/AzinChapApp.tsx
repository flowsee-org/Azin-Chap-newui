"use client";

import React, { useEffect, useState } from "react";
import {
  ArrowUpLeft,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Download,
  FileText,
  Globe,
  Layers,
  Mail,
  MapPin,
  Menu,
  Palette,
  Phone,
  ShieldCheck,
  Sparkles,
  X
} from "lucide-react";
import {
  BlogItem,
  Lang,
  ProjectItem,
  ThemeMode,
  siteContent
} from "@/data/siteContent";
import { PackagingArtwork } from "./PackagingArtwork";

export default function AzinChapApp() {
  const [lang, setLang] = useState<Lang>("fa");
  const [theme, setTheme] = useState<ThemeMode>("monochrome");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const [projectFilter, setProjectFilter] = useState<string>("ALL");
  const [openFaqIdx, setOpenFaqIdx] = useState<number>(0);
  const [hoveredBlogIdx, setHoveredBlogIdx] = useState<number | null>(null);
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [quoteSubmitted, setQuoteSubmitted] = useState(false);
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedBlog, setSelectedBlog] = useState<BlogItem | null>(null);

  const t = siteContent[lang];
  const isRtl = lang === "fa";

  // Sync HTML dir, lang, font, and theme
  useEffect(() => {
    const savedTheme = window.localStorage.getItem("azin_theme") as ThemeMode | null;
    if (savedTheme === "monochrome" || savedTheme === "crimson") {
      setTheme(savedTheme);
      document.documentElement.setAttribute("data-theme", savedTheme);
    }
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("dir", isRtl ? "rtl" : "ltr");
    document.documentElement.setAttribute("lang", lang);
    document.body.className = `${
      isRtl ? "font-fa" : "font-en"
    } antialiased transition-colors duration-300`;
  }, [lang, isRtl]);

  const toggleTheme = () => {
    const next: ThemeMode = theme === "monochrome" ? "crimson" : "monochrome";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    window.localStorage.setItem("azin_theme", next);
  };

  const toggleLang = () => {
    setLang((prev) => (prev === "fa" ? "en" : "fa"));
    setProjectFilter("ALL");
  };

  // Scroll-reveal staggered animation for cards
  useEffect(() => {
    const cards = Array.from(document.querySelectorAll<HTMLElement>(".reveal-card"));
    if (typeof IntersectionObserver === "undefined") {
      cards.forEach((c) => c.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -36px 0px" }
    );

    cards.forEach((card, idx) => {
      card.classList.remove("is-visible");
      card.style.setProperty("--reveal-delay", `${(idx % 4) * 85}ms`);
      observer.observe(card);
    });

    return () => observer.disconnect();
  }, [lang, theme, projectFilter]);

  const filteredProjects =
    projectFilter === "ALL"
      ? t.projects.items
      : t.projects.items.filter((item) => item.category === projectFilter);

  const activeService = t.services.items[activeServiceIdx] || t.services.items[0];
  const DirArrow = isRtl ? ArrowUpLeft : ArrowUpRight;

  return (
    <div className="min-h-screen flex flex-col">
      {/* 1. HEADER */}
      <header className="sticky top-0 z-40 bg-[var(--bg-surface)]/15 backdrop-blur-[24px] border-b border-[var(--border-subtle)] transition-colors">
        <div className="shell h-20 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <a href="#hero" className="flex items-center gap-3 shrink-0 group">
            <div className="w-10 h-10 rounded-2xl bg-[var(--accent)] text-[var(--accent-ink)] flex items-center justify-center font-black text-lg tracking-tighter transition-transform group-hover:scale-105">
              AC
            </div>
            <div>
              <div className="font-extrabold text-base md:text-lg tracking-tight leading-tight">
                {t.brandName}
              </div>
              <div className="text-[11px] text-[var(--text-muted)] hidden sm:block">
                {t.brandSub}
              </div>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium">
            {t.nav.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors py-1"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Pinned Controls (dir="ltr" keeps Language & Design Switcher fixed in the exact same corner) */}
          <div dir="ltr" className="flex items-center gap-2 shrink-0">
            {/* Design / Theme Switcher */}
            <button
              type="button"
              onClick={toggleTheme}
              title="Switch Website Design Theme"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-semibold bg-[var(--bg-ash)] text-[var(--text-primary)] hover:opacity-85 transition"
            >
              <Palette className="w-3.5 h-3.5 text-[var(--accent)]" />
              <span className="hidden sm:inline">
                {theme === "monochrome" ? t.themeLabelMono : t.themeLabelCrimson}
              </span>
            </button>

            {/* Fixed-Position Bilingual Switcher */}
            <button
              type="button"
              onClick={toggleLang}
              aria-label="Toggle Language"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-bold bg-[var(--bg-ash)] text-[var(--text-primary)] hover:opacity-85 transition"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{lang === "fa" ? "EN" : "FA"}</span>
            </button>

            {/* Primary Header CTA */}
            <button
              type="button"
              onClick={() => {
                setQuoteSubmitted(false);
                setQuoteModalOpen(true);
              }}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-bold bg-[var(--accent)] text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] transition shadow-sm"
            >
              <span>{t.quoteCta}</span>
            </button>

            {/* Mobile Drawer Trigger */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Menu"
              className="lg:hidden p-2.5 rounded-full bg-[var(--bg-ash)] text-[var(--text-primary)]"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[var(--bg-surface)] border-t border-[var(--border-subtle)] px-6 py-5 space-y-3">
            {t.nav.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 text-sm font-semibold text-[var(--text-primary)]"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setQuoteSubmitted(false);
                setQuoteModalOpen(true);
              }}
              className="w-full mt-2 py-3 rounded-full text-sm font-bold bg-[var(--accent)] text-[var(--accent-ink)]"
            >
              {t.quoteCta}
            </button>
          </div>
        )}
      </header>

      <main className="flex-1">
        {/* 2. HERO (Full-Width Edge-to-Edge Banner with Natural Full-Color Photography) */}
        <section id="hero" className="w-full relative overflow-hidden">
          <div className="relative w-full min-h-[560px] lg:min-h-[650px] flex flex-col justify-between">
            <img
              src={t.hero.image}
              alt={t.brandName}
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/55 to-black/35" />

            <div className="relative z-10 shell w-full pt-16 pb-10 lg:pt-24 lg:pb-14 flex-1 flex flex-col justify-between gap-12">
              <div className="max-w-3xl space-y-6 text-white">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md text-xs font-mono tracking-wider text-white/90">
                  <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
                  <span>{t.hero.eyebrow}</span>
                </div>

                <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-black leading-[1.2] tracking-tight">
                  {t.hero.title}
                </h1>

                <p className="text-base sm:text-lg text-white/85 leading-8 max-w-2xl">
                  {t.hero.subtitle}
                </p>

                <div className="flex flex-wrap items-center gap-3.5 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setQuoteSubmitted(false);
                      setQuoteModalOpen(true);
                    }}
                    className="inline-flex items-center gap-2 px-7 py-4 rounded-full text-sm font-bold bg-[var(--accent)] text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] transition shadow-lg"
                  >
                    <span>{t.hero.primaryCta}</span>
                    <DirArrow className="w-4 h-4" />
                  </button>

                  <a
                    href="#projects"
                    className="inline-flex items-center gap-2 px-7 py-4 rounded-full text-sm font-bold bg-white/15 hover:bg-white/25 text-white backdrop-blur-md transition"
                  >
                    <span>{t.hero.secondaryCta}</span>
                  </a>
                </div>
              </div>

              {/* Bottom Hero Metrics Strip */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-6 border-t border-white/15">
                {t.hero.metrics.map((metric, i) => (
                  <div
                    key={i}
                    className="rounded-2xl bg-white/10 backdrop-blur-md px-5 py-4 text-white"
                  >
                    <div className="text-xl sm:text-2xl font-black tracking-tight">
                      {metric.value}
                    </div>
                    <div className="text-xs sm:text-sm text-white/80 mt-1">{metric.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 3. SERVICES */}
        <section id="services" className="section-space bg-[var(--bg-main)]">
          <div className="shell">
            <div className="max-w-2xl mb-12 space-y-3">
              <div className="text-xs font-mono uppercase tracking-widest text-[var(--text-muted)]">
                {t.services.eyebrow}
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
                {t.services.title}
              </h2>
              <p className="text-[var(--text-muted)] leading-8">{t.services.subtitle}</p>
            </div>

            <div className="grid lg:grid-cols-12 gap-8 items-start">
              {/* Selector List */}
              <div className="lg:col-span-5 space-y-3">
                {t.services.items.map((service, idx) => {
                  const selected = idx === activeServiceIdx;
                  return (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => setActiveServiceIdx(idx)}
                      className={`w-full text-start p-6 rounded-3xl transition-all ${
                        selected
                          ? "bg-[var(--accent)] text-[var(--accent-ink)] shadow-md"
                          : "bg-[var(--bg-ash)] text-[var(--text-primary)] hover:opacity-90"
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs font-mono opacity-75 mb-2">
                        <span>{service.code}</span>
                        <DirArrow className="w-4 h-4" />
                      </div>
                      <div className="text-lg font-extrabold">{service.title}</div>
                      <div
                        className={`text-sm mt-1 ${
                          selected ? "text-white/80" : "text-[var(--text-muted)]"
                        }`}
                      >
                        {service.subtitle}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Active Service Technical Readout */}
              <div className="lg:col-span-7 reveal-card rounded-3xl bg-[var(--bg-surface)] p-8 sm:p-10 shadow-[0_12px_40px_rgba(0,0,0,0.04)]">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--bg-ash)] text-xs font-mono text-[var(--text-muted)] mb-5">
                  <Layers className="w-3.5 h-3.5 text-[var(--accent)]" />
                  <span>{activeService.code}</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-black mb-3">{activeService.title}</h3>
                <p className="text-[var(--text-muted)] leading-8 mb-8">
                  {activeService.description}
                </p>

                <div className="grid sm:grid-cols-2 gap-4">
                  {activeService.specs.map((spec, idx) => (
                    <div key={idx} className="rounded-2xl bg-[var(--bg-ash)] p-5">
                      <div className="text-xs text-[var(--text-muted)] mb-1">{spec.label}</div>
                      <div className="text-sm font-bold">{spec.value}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. PROJECT (Portfolio) */}
        <section id="projects" className="section-space bg-[var(--bg-ash)]">
          <div className="shell">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl space-y-3">
                <div className="text-xs font-mono uppercase tracking-widest text-[var(--text-muted)]">
                  {t.projects.eyebrow}
                </div>
                <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
                  {t.projects.title}
                </h2>
                <p className="text-[var(--text-muted)] leading-8">{t.projects.subtitle}</p>
              </div>

              {/* Filter Pills */}
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setProjectFilter("ALL")}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition ${
                    projectFilter === "ALL"
                      ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                      : "bg-[var(--bg-surface)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {t.projects.filterAll}
                </button>
                {t.projects.filters.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setProjectFilter(cat)}
                    className={`px-4 py-2 rounded-full text-xs font-bold transition ${
                      projectFilter === cat
                        ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                        : "bg-[var(--bg-surface)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filteredProjects.map((project, idx) => (
                <article
                  key={project.id}
                  onClick={() => setSelectedProject(project)}
                  className={`reveal-card group cursor-pointer rounded-3xl bg-[var(--bg-surface)] overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_18px_45px_rgba(0,0,0,0.08)] transition-all ${
                    idx === 0 && projectFilter === "ALL" ? "md:col-span-2 lg:col-span-2" : ""
                  }`}
                >
                  <div className="relative h-64 sm:h-72 overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <span className="absolute top-4 start-4 px-3.5 py-1.5 rounded-full text-xs font-bold bg-white/90 text-neutral-900 backdrop-blur-sm">
                      {project.category}
                    </span>
                  </div>
                  <div className="p-7 space-y-3">
                    <div className="text-xs font-mono text-[var(--text-muted)]">
                      {project.material}
                    </div>
                    <h3 className="text-xl font-extrabold group-hover:text-[var(--accent)] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-[var(--text-muted)] leading-7">{project.summary}</p>
                    <div className="pt-2 inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent)]">
                      <span>{t.projects.inspectLabel}</span>
                      <DirArrow className="w-4 h-4" />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. WHY US? */}
        <section id="why-us" className="section-space bg-[var(--bg-main)]">
          <div className="shell">
            <div className="max-w-2xl mb-12 space-y-3">
              <div className="text-xs font-mono uppercase tracking-widest text-[var(--text-muted)]">
                {t.whyUs.eyebrow}
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight">{t.whyUs.title}</h2>
              <p className="text-[var(--text-muted)] leading-8">{t.whyUs.subtitle}</p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {t.whyUs.items.map((item) => (
                <div
                  key={item.num}
                  className="reveal-card rounded-3xl bg-[var(--bg-ash)] p-8 space-y-4 hover:-translate-y-1 transition-transform"
                >
                  <div className="w-11 h-11 rounded-2xl bg-[var(--accent)] text-[var(--accent-ink)] flex items-center justify-center font-mono text-sm font-black">
                    {item.num}
                  </div>
                  <h3 className="text-lg font-extrabold">{item.title}</h3>
                  <p className="text-sm text-[var(--text-muted)] leading-7">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. CATALOG DOWNLOAD CTA (Interactive Swatch Card Fan Spread on Hover) */}
        <section id="catalog-cta" className="py-12 bg-[var(--bg-main)]">
          <div className="shell">
            <div className="catalog-banner reveal-card rounded-3xl bg-[var(--bg-ash)] p-8 sm:p-12 lg:p-16 grid lg:grid-cols-12 gap-10 items-center overflow-hidden">
              <div className="lg:col-span-7 space-y-5">
                <div className="text-xs font-mono uppercase tracking-widest text-[var(--text-muted)]">
                  {t.catalog.eyebrow}
                </div>
                <h2 className="text-2xl sm:text-4xl font-black leading-tight">
                  {t.catalog.title}
                </h2>
                <p className="text-[var(--text-muted)] leading-8 max-w-xl">{t.catalog.subtitle}</p>
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setQuoteSubmitted(false);
                      setQuoteModalOpen(true);
                    }}
                    className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full text-sm font-bold bg-[var(--accent)] text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] transition shadow-md"
                  >
                    <Download className="w-4 h-4" />
                    <span>{t.catalog.button}</span>
                  </button>
                  <span className="text-xs font-mono text-[var(--text-muted)]">
                    {t.catalog.fileMeta}
                  </span>
                </div>
              </div>

              {/* 3-Card Specimen Swatch Fan */}
              <div className="lg:col-span-5 flex items-center justify-center py-6">
                <div
                  className="swatch-stage"
                  onClick={() => {
                    setQuoteSubmitted(false);
                    setQuoteModalOpen(true);
                  }}
                >
                  {/* Card 1 */}
                  <div className="swatch-card swatch-card-1 bg-[#E5E7EB] p-6 flex flex-col justify-between shadow-md">
                    <span className="text-[11px] font-mono text-neutral-600">MET-PET 12μ</span>
                    <span className="text-xs font-mono text-neutral-700">BARRIER FILM</span>
                  </div>
                  {/* Card 2 */}
                  <div className="swatch-card swatch-card-2 bg-[#1A1C20] text-white p-6 flex flex-col justify-between shadow-lg">
                    <span className="text-[11px] font-mono text-white/60">BOPP PEARL 35μ</span>
                    <span className="text-xs font-mono text-white/85">ROTOGRAVURE</span>
                  </div>
                  {/* Card 3 (Top Spec Book) */}
                  <div className="swatch-card swatch-card-3 bg-white text-neutral-900 p-7 flex flex-col justify-between shadow-xl">
                    <div className="flex items-center justify-between text-[11px] font-mono text-neutral-500">
                      <span>2026</span>
                      <span>SPEC BOOK</span>
                    </div>
                    <div className="space-y-2 text-end">
                      <div className="w-10 h-1 rounded-full bg-[var(--accent)] ms-auto" />
                      <div className="text-lg font-black">{t.brandName}</div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="w-8 h-8 rounded-full bg-neutral-100 flex items-center justify-center">
                        <Download className="w-3.5 h-3.5 text-neutral-900" />
                      </span>
                      <span className="text-xs font-mono font-bold text-neutral-700">
                        PDF / 4.2MB
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 7. PROJECT TIMELINE */}
        <section id="timeline" className="section-space bg-[var(--bg-main)]">
          <div className="shell">
            <div className="max-w-2xl mb-12 space-y-3">
              <div className="text-xs font-mono uppercase tracking-widest text-[var(--text-muted)]">
                {t.timeline.eyebrow}
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight">{t.timeline.title}</h2>
              <p className="text-[var(--text-muted)] leading-8">{t.timeline.subtitle}</p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {t.timeline.steps.map((st, idx) => (
                <div
                  key={idx}
                  className="reveal-card rounded-3xl bg-[var(--bg-ash)] p-7 flex flex-col justify-between space-y-6"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="px-3.5 py-1 rounded-full text-xs font-mono font-bold bg-[var(--accent)] text-[var(--accent-ink)]">
                        {st.step}
                      </span>
                      <span className="text-xs font-mono text-[var(--text-muted)]">
                        {st.duration}
                      </span>
                    </div>
                    <h3 className="text-lg font-extrabold leading-snug">{st.title}</h3>
                    <p className="text-sm text-[var(--text-muted)] leading-7">{st.description}</p>
                  </div>
                  <div className="h-1 w-full rounded-full bg-black/5 overflow-hidden">
                    <div
                      className="h-full bg-[var(--accent)] rounded-full"
                      style={{ width: `${(idx + 1) * 25}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 8. CONTACT US */}
        <section id="contact" className="section-space bg-[var(--bg-ash)]">
          <div className="shell">
            <div className="grid lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5 space-y-6">
                <div className="text-xs font-mono uppercase tracking-widest text-[var(--text-muted)]">
                  {t.contact.eyebrow}
                </div>
                <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
                  {t.contact.title}
                </h2>
                <p className="text-[var(--text-muted)] leading-8">{t.contact.subtitle}</p>

                <div className="space-y-4 pt-2">
                  <div className="reveal-card rounded-2xl bg-[var(--bg-surface)] p-5 flex items-start gap-4">
                    <MapPin className="w-5 h-5 text-[var(--accent)] shrink-0 mt-1" />
                    <div>
                      <div className="text-xs text-[var(--text-muted)] mb-1">
                        {t.contact.addressLabel}
                      </div>
                      <div className="text-sm font-bold leading-7">{t.contact.addressValue}</div>
                    </div>
                  </div>

                  <div className="reveal-card rounded-2xl bg-[var(--bg-surface)] p-5 flex items-start gap-4">
                    <Phone className="w-5 h-5 text-[var(--accent)] shrink-0 mt-1" />
                    <div>
                      <div className="text-xs text-[var(--text-muted)] mb-1">
                        {t.contact.phoneLabel}
                      </div>
                      <div className="text-sm font-bold" dir="ltr">
                        {t.contact.phoneValue}
                      </div>
                    </div>
                  </div>

                  <div className="reveal-card rounded-2xl bg-[var(--bg-surface)] p-5 flex items-start gap-4">
                    <Mail className="w-5 h-5 text-[var(--accent)] shrink-0 mt-1" />
                    <div>
                      <div className="text-xs text-[var(--text-muted)] mb-1">
                        {t.contact.emailLabel}
                      </div>
                      <div className="text-sm font-bold font-mono">{t.contact.emailValue}</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 reveal-card rounded-3xl bg-[var(--bg-surface)] p-8 sm:p-10 shadow-[0_12px_35px_rgba(0,0,0,0.03)]">
                <h3 className="text-xl font-extrabold mb-6">{t.contact.formTitle}</h3>
                {contactSubmitted ? (
                  <div className="rounded-2xl bg-[var(--bg-ash)] p-8 text-center space-y-3">
                    <CheckCircle2 className="w-10 h-10 text-[var(--accent)] mx-auto" />
                    <p className="font-bold">{t.contact.successMessage}</p>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setContactSubmitted(true);
                    }}
                    className="space-y-4"
                  >
                    <div className="grid sm:grid-cols-2 gap-4">
                      <input
                        required
                        type="text"
                        placeholder={t.contact.namePlaceholder}
                        className="w-full rounded-2xl bg-[var(--bg-ash)] px-4 py-3.5 text-sm outline-none focus:ring-2 focus:ring-[var(--accent)]"
                      />
                      <input
                        required
                        type="text"
                        placeholder={t.contact.companyPlaceholder}
                        className="w-full rounded-2xl bg-[var(--bg-ash)] px-4 py-3.5 text-sm outline-none focus:ring-2 focus:ring-[var(--accent)]"
                      />
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <input
                        required
                        type="tel"
                        placeholder={t.contact.phonePlaceholder}
                        className="w-full rounded-2xl bg-[var(--bg-ash)] px-4 py-3.5 text-sm text-right outline-none focus:ring-2 focus:ring-[var(--accent)]"
                      />
                      <input
                        type="text"
                        placeholder={t.contact.servicePlaceholder}
                        className="w-full rounded-2xl bg-[var(--bg-ash)] px-4 py-3.5 text-sm outline-none focus:ring-2 focus:ring-[var(--accent)]"
                      />
                    </div>
                    <textarea
                      rows={4}
                      placeholder={t.contact.messagePlaceholder}
                      className="w-full rounded-2xl bg-[var(--bg-ash)] px-4 py-3.5 text-sm outline-none focus:ring-2 focus:ring-[var(--accent)]"
                    />
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-sm font-bold bg-[var(--accent)] text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] transition"
                    >
                      <span>{t.contact.submitButton}</span>
                      <DirArrow className="w-4 h-4" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* 9. TESTIMONIAL */}
        <section id="testimonials" className="section-space bg-[var(--bg-main)]">
          <div className="shell">
            <div className="max-w-2xl mb-12 space-y-3">
              <div className="text-xs font-mono uppercase tracking-widest text-[var(--text-muted)]">
                {t.testimonials.eyebrow}
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
                {t.testimonials.title}
              </h2>
              <p className="text-[var(--text-muted)] leading-8">{t.testimonials.subtitle}</p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {t.testimonials.items.map((item) => (
                <div
                  key={item.id}
                  className="reveal-card rounded-3xl bg-[var(--bg-ash)] p-8 flex flex-col justify-between space-y-6"
                >
                  <p className="text-sm sm:text-base leading-8 text-[var(--text-primary)]">
                    “{item.quote}”
                  </p>
                  <div className="pt-4 border-t border-[var(--border-subtle)]">
                    <div className="font-extrabold text-sm">{item.name}</div>
                    <div className="text-xs text-[var(--text-muted)] mt-0.5">
                      {item.role} — {item.company}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 10. PRODUCT CATEGORY */}
        <section id="categories" className="section-space bg-[var(--bg-ash)]">
          <div className="shell">
            <div className="max-w-2xl mb-12 space-y-3">
              <div className="text-xs font-mono uppercase tracking-widest text-[var(--text-muted)]">
                {t.categories.eyebrow}
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
                {t.categories.title}
              </h2>
              <p className="text-[var(--text-muted)] leading-8">{t.categories.subtitle}</p>
            </div>

            <div className="grid md:grid-cols-2 gap-7">
              {t.categories.items.map((cat) => (
                <div
                  key={cat.id}
                  className="reveal-card rounded-3xl bg-[var(--bg-surface)] p-8 space-y-5 shadow-[0_8px_30px_rgba(0,0,0,0.03)]"
                >
                  <div className="flex justify-end">
                    <span className="px-3.5 py-1.5 rounded-full bg-[var(--bg-ash)] text-xs font-mono text-[var(--text-muted)]">
                      {cat.specCode}
                    </span>
                  </div>

                  <div className="rounded-2xl bg-[var(--bg-ash)]/60 py-6">
                    <PackagingArtwork type={cat.type} />
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-xl font-extrabold">{cat.title}</h3>
                    <div className="text-xs font-semibold text-[var(--accent)]">{cat.subtitle}</div>
                    <p className="text-sm text-[var(--text-muted)] leading-7 pt-1">
                      {cat.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-1">
                    {cat.films.map((film) => (
                      <span
                        key={film}
                        className="px-3 py-1 rounded-full bg-[var(--bg-ash)] text-[11px] font-mono font-semibold"
                      >
                        {film}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 11. BRANDS WE WORKS */}
        <section id="brands" className="section-space bg-[var(--bg-main)]">
          <div className="shell">
            <div className="max-w-2xl mb-12 space-y-3">
              <div className="text-xs font-mono uppercase tracking-widest text-[var(--text-muted)]">
                {t.brands.eyebrow}
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight">{t.brands.title}</h2>
              <p className="text-[var(--text-muted)] leading-8">{t.brands.subtitle}</p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {t.brands.list.map((brand, i) => (
                <div
                  key={i}
                  className="reveal-card rounded-3xl bg-[var(--bg-ash)] p-4 text-left hover:bg-[var(--accent)] hover:text-[var(--accent-ink)] transition-colors group relative overflow-hidden"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="font-mono font-black text-base tracking-wider group-hover:text-white">{brand.name}</div>
                      <div className="text-xs text-[var(--text-muted)] group-hover:text-white/80 mt-1">
                        {brand.sector}
                      </div>
                    </div>
                    <div className="w-12 h-12 rounded-2xl border border-[var(--border-subtle)] bg-white/30 flex items-center justify-center text-xs font-mono text-[var(--text-muted)] group-hover:border-white/50">
                      LOGO
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 12. BLOG */}
        <section id="blog" className="section-space bg-[var(--bg-ash)]">
          <div className="shell">
            <div className="max-w-2xl mb-12 space-y-3">
              <div className="text-xs font-mono uppercase tracking-widest text-[var(--text-muted)]">
                {t.blog.eyebrow}
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight">{t.blog.title}</h2>
              <p className="text-[var(--text-muted)] leading-8">{t.blog.subtitle}</p>
            </div>

            <div className="grid lg:grid-cols-12 gap-7">
              {t.blog.items.map((post, idx) => {
                const isBig =
                  idx === 0
                    ? hoveredBlogIdx === null || hoveredBlogIdx === 0
                    : hoveredBlogIdx === idx;
                return (
                  <article
                    key={post.id}
                    onClick={() => setSelectedBlog(post)}
                    onMouseEnter={() => setHoveredBlogIdx(idx)}
                    onMouseLeave={() => {
                      if (hoveredBlogIdx !== null && hoveredBlogIdx !== 0) {
                        setHoveredBlogIdx(null);
                      }
                    }}
                    className={`reveal-card group cursor-pointer rounded-3xl bg-[var(--bg-surface)] overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.03)] transition-all duration-500 ${
                      isBig ? "lg:col-span-6 flex flex-col" : "lg:col-span-3 flex flex-col"
                    }`}
                  >
                    <div className={`${isBig ? "h-64" : "h-48"} overflow-hidden`}>
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                    <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between text-[11px] text-[var(--text-muted)]">
                          <span className="font-bold text-[var(--accent)]">{post.category}</span>
                          <span>{post.readTime}</span>
                        </div>
                        <h3
                          className={`${
                            isBig ? "text-xl" : "text-base"
                          } font-extrabold leading-snug group-hover:text-[var(--accent)] transition-colors`}
                        >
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
                          <DirArrow className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 13. CERTIFICATE */}
        <section id="certificates" className="section-space bg-[var(--bg-main)]">
          <div className="shell">
            <div className="max-w-2xl mb-12 space-y-3">
              <div className="text-xs font-mono uppercase tracking-widest text-[var(--text-muted)]">
                {t.certificates.eyebrow}
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
                {t.certificates.title}
              </h2>
              <p className="text-[var(--text-muted)] leading-8">{t.certificates.subtitle}</p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {t.certificates.items.map((cert, idx) => (
                <div
                  key={idx}
                  className="reveal-card rounded-3xl bg-[var(--bg-ash)] p-7 space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <ShieldCheck className="w-7 h-7 text-[var(--accent)]" />
                    <span className="px-3 py-1 rounded-full bg-[var(--bg-surface)] text-[11px] font-bold">
                      {cert.status}
                    </span>
                  </div>
                  <div className="font-mono font-black text-xl">{cert.code}</div>
                  <div className="font-extrabold text-base">{cert.title}</div>
                  <p className="text-xs text-[var(--text-muted)] leading-6">{cert.issuer}</p>
                </div>
              ))}
            </div>

            <p className="text-xs text-[var(--text-muted)] mt-6">{t.certificates.note}</p>
          </div>
        </section>

        {/* 14. FAQ */}
        <section id="faq" className="section-space bg-[var(--bg-ash)]">
          <div className="shell">
            <div className="grid lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5 space-y-5">
                <div className="text-xs font-mono uppercase tracking-widest text-[var(--text-muted)]">
                  {t.faq.eyebrow}
                </div>
                <h2 className="text-3xl sm:text-4xl font-black tracking-tight">{t.faq.title}</h2>
                <p className="text-[var(--text-muted)] leading-8">{t.faq.subtitle}</p>

                <div className="reveal-card rounded-3xl bg-[var(--accent)] text-[var(--accent-ink)] p-7 space-y-4">
                  <Sparkles className="w-6 h-6" />
                  <h3 className="text-lg font-extrabold">{t.faq.supportTitle}</h3>
                  <p className="text-sm text-white/85 leading-7">{t.faq.supportText}</p>
                  <button
                    type="button"
                    onClick={() => {
                      setQuoteSubmitted(false);
                      setQuoteModalOpen(true);
                    }}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs font-bold bg-white text-neutral-900 hover:bg-neutral-100 transition"
                  >
                    <span>{t.faq.supportCta}</span>
                    <DirArrow className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-3.5">
                {t.faq.items.map((item, idx) => {
                  const isOpen = openFaqIdx === idx;
                  return (
                    <div
                      key={idx}
                      className="reveal-card rounded-3xl bg-[var(--bg-surface)] overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                        className="w-full px-7 py-5 text-start flex items-center justify-between gap-4 font-extrabold text-sm sm:text-base"
                      >
                        <span>{item.q}</span>
                        <ChevronDown
                          className={`w-5 h-5 shrink-0 transition-transform duration-300 ${
                            isOpen ? "rotate-180 text-[var(--accent)]" : ""
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-7 pb-6 text-sm text-[var(--text-muted)] leading-8">
                          {item.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 15. FOOTER */}
      <footer className="bg-[var(--bg-footer)] text-white pt-16 pb-10 overflow-hidden">
        <div className="shell">
          <div className="grid md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-white/10">
            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-[var(--accent)] text-white flex items-center justify-center font-black">
                  AC
                </div>
                <span className="text-lg font-black">{t.brandName}</span>
              </div>
              <p className="text-sm text-white/70 leading-8 max-w-md">{t.footer.description}</p>
            </div>

            <div className="lg:col-span-2 space-y-3">
              <div className="text-xs font-mono uppercase tracking-wider text-white/50">
                {t.footer.quickLinksTitle}
              </div>
              <ul className="space-y-2.5 text-sm text-white/80">
                {t.nav.map((item) => (
                  <li key={item.id}>
                    <a href={`#${item.id}`} className="hover:text-white transition-colors">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-2 space-y-3">
              <div className="text-xs font-mono uppercase tracking-wider text-white/50">
                {t.footer.productsTitle}
              </div>
              <ul className="space-y-2.5 text-sm text-white/80">
                {t.categories.items.map((c) => (
                  <li key={c.id}>
                    <a href="#categories" className="hover:text-white transition-colors">
                      {c.title.split("(")[0]}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3 space-y-3">
              <div className="text-xs font-mono uppercase tracking-wider text-white/50">
                {t.footer.contactTitle}
              </div>
              <p className="text-sm text-white/75 leading-7">{t.contact.addressValue}</p>
              <p className="text-sm font-mono text-white/90" dir="ltr">
                {t.contact.phoneValue}
              </p>
              <p className="text-sm font-mono text-white/75">{t.contact.emailValue}</p>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/55">
            <span>{t.footer.copyright}</span>
            <button
              type="button"
              onClick={toggleLang}
              className="px-4 py-1.5 rounded-full bg-white/10 text-white hover:bg-white/20 transition"
            >
              {lang === "fa" ? "English Version" : "نسخه فارسی"}
            </button>
          </div>

          {/* Architectural Oversized Watermark */}
          <div
            aria-hidden="true"
            className="mt-10 select-none text-center font-black tracking-tighter text-white/[0.04] text-6xl sm:text-8xl lg:text-[132px] leading-none"
          >
            {t.footer.watermark}
          </div>
        </div>
      </footer>

      {/* QUICK QUOTE MODAL */}
      {quoteModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[var(--bg-surface)] text-[var(--text-primary)] rounded-3xl max-w-lg w-full p-7 sm:p-9 shadow-2xl space-y-5 relative">
            <button
              type="button"
              onClick={() => setQuoteModalOpen(false)}
              aria-label={t.modal.close}
              className="p-2 rounded-full bg-[var(--bg-ash)] hover:opacity-80 transition absolute top-5 end-5"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="space-y-1.5 pe-8">
              <h3 className="text-xl font-black">{t.modal.quoteTitle}</h3>
              <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-6">
                {t.modal.quoteSubtitle}
              </p>
            </div>

            {quoteSubmitted ? (
              <div className="rounded-2xl bg-[var(--bg-ash)] p-6 text-center space-y-3">
                <CheckCircle2 className="w-9 h-9 text-[var(--accent)] mx-auto" />
                <p className="text-sm font-bold">{t.contact.successMessage}</p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setQuoteSubmitted(true);
                }}
                className="space-y-3.5"
              >
                <input
                  required
                  type="text"
                  placeholder={t.contact.namePlaceholder}
                  className="w-full rounded-2xl bg-[var(--bg-ash)] px-4 py-3 text-sm outline-none"
                />
                <input
                  required
                  type="text"
                  placeholder={t.contact.companyPlaceholder}
                  className="w-full rounded-2xl bg-[var(--bg-ash)] px-4 py-3 text-sm outline-none"
                />
                <input
                  required
                  type="tel"
                  placeholder={t.contact.phonePlaceholder}
                  className="w-full rounded-2xl bg-[var(--bg-ash)] px-4 py-3 text-sm outline-none"
                />
                <textarea
                  rows={3}
                  placeholder={t.contact.messagePlaceholder}
                  className="w-full rounded-2xl bg-[var(--bg-ash)] px-4 py-3 text-sm outline-none"
                />
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-full text-sm font-bold bg-[var(--accent)] text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] transition"
                >
                  {t.contact.submitButton}
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* PROJECT / BLOG DETAIL MODAL */}
      {(selectedProject || selectedBlog) && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[var(--bg-surface)] text-[var(--text-primary)] rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl relative">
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
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-64 object-cover"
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
                    {selectedProject.client}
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
                  src={selectedBlog.image}
                  alt={selectedBlog.title}
                  className="w-full h-64 object-cover"
                />
                <div className="p-7 sm:p-8 space-y-4">
                  <div className="flex items-center gap-3 text-xs text-[var(--text-muted)]">
                    <FileText className="w-4 h-4 text-[var(--accent)]" />
                    <span className="font-bold text-[var(--accent)]">{selectedBlog.category}</span>
                    <span>•</span>
                    <span>{selectedBlog.date}</span>
                    <span>•</span>
                    <span>{selectedBlog.readTime}</span>
                  </div>
                  <h3 className="text-2xl font-black leading-snug">{selectedBlog.title}</h3>
                  <p className="text-sm text-[var(--text-muted)] leading-8">
                    {selectedBlog.content}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
