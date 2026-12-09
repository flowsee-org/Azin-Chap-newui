'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ArrowUpLeft, ArrowUpRight, Building2, Layers, PackageCheck } from 'lucide-react';
import { useSite } from '@/context/SiteContext';
import { PageHero } from '@/components/layout/PageHero';
import { PartnerLogosMarquee } from '@/components/shared/PartnerLogosMarquee';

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

  const project = t.projects.items.find((item) => item.slug === slug) ?? t.projects.items[0];
  const related = t.projects.items.filter((item) => item.slug !== project.slug).slice(0, 3);

  return (
    <>
      <PageHero
        image={t.projects.heroImage}
        eyebrow={`${t.projects.eyebrow} // ${project.category}`}
        title={project.title}
        subtitle={project.summary}
        breadcrumbs={[
          { label: lang === 'fa' ? 'صفحه اصلی' : 'Home', href: '/' },
          { label: lang === 'fa' ? 'نمونه‌کارها' : 'Portfolio', href: '/portfolio/' },
          { label: project.title },
        ]}
        action={
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => openQuote(project.title)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold bg-[var(--accent)] text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] transition min-h-[44px]"
            >
              <span>{t.quoteCta}</span>
              {isRtl ? <ArrowUpLeft className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
            </button>
            <Link
              href="/portfolio/"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-subtle)] hover:opacity-85 transition min-h-[44px]"
            >
              {isRtl ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
              <span>{lang === 'fa' ? 'بازگشت به نمونه‌کارها' : 'Back to Portfolio'}</span>
            </Link>
          </div>
        }
      />

      <section className="section-space bg-[var(--bg-main)]">
        <div className="shell space-y-12">
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-6">
              <div className="rounded-3xl overflow-hidden border border-[var(--border-subtle)] bg-white shadow-sm aspect-[4/3] flex items-center justify-center p-6">
                <img src={project.image} alt={project.title} className="w-full h-full object-contain" loading="lazy" decoding="async" />
              </div>
              {project.gallery?.filter(Boolean).length ? <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">{project.gallery.filter(Boolean).map((src, index) => <div key={index} className="aspect-square overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-white"><img src={src} alt={project.title} className="h-full w-full object-cover" loading="lazy" /></div>)}</div> : null}
              {project.videos?.filter(Boolean).length ? <div className="grid gap-4">{project.videos.filter(Boolean).map((src, index) => <div key={index} className="aspect-video overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-black"><video src={src} controls playsInline className="h-full w-full" /></div>)}</div> : null}

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-[var(--bg-ash)] p-5 space-y-1.5">
                  <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
                    <Building2 className="w-3.5 h-3.5 text-[var(--accent)]" />
                    <span>{t.projects.clientLabel}</span>
                  </div>
                  <div className="text-sm font-bold leading-6">{project.client}</div>
                </div>
                <div className="rounded-2xl bg-[var(--bg-ash)] p-5 space-y-1.5">
                  <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
                    <Layers className="w-3.5 h-3.5 text-[var(--accent)]" />
                    <span>{t.projects.materialLabel}</span>
                  </div>
                  <div className="text-sm font-bold font-mono leading-6" dir="ltr">
                    {project.material}
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-7 sm:p-9 space-y-6">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--bg-ash)] text-xs font-mono text-[var(--text-muted)]">
                  <PackageCheck className="w-3.5 h-3.5 text-[var(--accent)]" />
                  <span>{project.category}</span>
                </div>

                <div className="space-y-3">
                  <h2 className="text-base font-extrabold">
                    {lang === 'fa' ? 'شرح پروژه' : 'Project Overview'}
                  </h2>
                  <p className="text-sm sm:text-base text-[var(--text-muted)] leading-9 text-justify">{project.summary}</p>
                  {project.content && <div className="rich-content text-sm sm:text-base text-[var(--text-muted)] leading-9" dangerouslySetInnerHTML={{ __html: sanitizeRichHtml(project.content) }} />}
                </div>

                <div className="space-y-3 pt-4 border-t border-[var(--border-subtle)]">
                  <h2 className="text-base font-extrabold">
                    {lang === 'fa' ? 'مشخصات فنی' : 'Technical Specifications'}
                  </h2>
                  <div className="grid sm:grid-cols-2 gap-3">
                    <div className="rounded-2xl bg-[var(--bg-ash)] p-4 space-y-1">
                      <div className="text-xs text-[var(--text-muted)]">{t.projects.materialLabel}</div>
                      <div className="text-sm font-bold font-mono" dir="ltr">{project.material}</div>
                    </div>
                    <div className="rounded-2xl bg-[var(--bg-ash)] p-4 space-y-1">
                      <div className="text-xs text-[var(--text-muted)]">{t.projects.clientLabel}</div>
                      <div className="text-sm font-bold">{project.client}</div>
                    </div>
                    <div className="rounded-2xl bg-[var(--bg-ash)] p-4 space-y-1">
                      <div className="text-xs text-[var(--text-muted)]">
                        {lang === 'fa' ? 'دسته‌بندی' : 'Category'}
                      </div>
                      <div className="text-sm font-bold">{project.category}</div>
                    </div>
                    <div className="rounded-2xl bg-[var(--bg-ash)] p-4 space-y-1">
                      <div className="text-xs text-[var(--text-muted)]">
                        {lang === 'fa' ? 'کد پروژه' : 'Project Code'}
                      </div>
                      <div className="text-sm font-bold font-mono" dir="ltr">{project.id}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6 space-y-6">
            <h2 className="text-2xl font-black">
              {lang === 'fa' ? 'سایر نمونه‌کارهای مرتبط' : 'Related Case Studies'}
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/portfolio/${item.slug}/`}
                  className="group rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] overflow-hidden hover:border-[var(--accent)]/40 hover:shadow-md hover:-translate-y-1 transition"
                >
                  <div className="aspect-[4/3] bg-white p-4 border-b border-[var(--border-subtle)]">
                    <img src={item.image} alt={item.title} className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500" loading="lazy" decoding="async" />
                  </div>
                  <div className="p-6 space-y-2">
                    <div className="text-xs font-mono text-[var(--accent)] font-bold">{item.category}</div>
                    <div className="text-base font-extrabold leading-snug">{item.title}</div>
                    <div className="text-xs text-[var(--text-muted)] leading-6 line-clamp-2">{item.summary}</div>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-[var(--bg-ash)] p-8 sm:p-10 space-y-5">
            <div className="text-xs font-mono uppercase tracking-widest text-[var(--text-muted)]">
              {t.brands.eyebrow}
            </div>
            <h2 className="text-2xl font-black">{t.brands.title}</h2>
            <PartnerLogosMarquee lang={lang} fadeFrom="var(--bg-ash)" />
          </div>
        </div>
      </section>
    </>
  );
}
