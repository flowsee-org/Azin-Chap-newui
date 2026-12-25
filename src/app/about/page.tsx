'use client';

import React from 'react';
import Link from 'next/link';
import {
  ArrowLeft2 as ArrowUpLeft,
  ArrowRight2 as ArrowUpRight,
  Award,
  Eye,
  Flag,
} from 'iconsax-react';
import { useSite } from '@/context/SiteContext';
import { PageHero } from '@/components/layout/PageHero';
import { SectionHead } from '@/components/shared/SectionHead';
import { ProcessTimeline } from '@/components/shared/ProcessTimeline';
import { withBasePath } from '@/lib/assets';
import { findSectionData, usePageSections } from '@/lib/cms-sections';
import { RichText } from '@/components/shared/RichText';

export default function AboutPage() {
  const { lang, dir, openQuote, t, buttonUrl } = useSite();
  const a = t.about;
  const timeline = t.timeline;
  const certificates = t.certificates;
  const advantages = t.whyUs;

  // Structured per-page content from the CMS (ContentSection), falling back to
  // the static dictionary when no CMS section exists for the key.
  const aboutSections = usePageSections('about');
  const cmsStats = findSectionData(aboutSections, 'about-stats', lang);
  const stats: Array<{ value: string; label: string }> = Array.isArray(cmsStats)
    ? cmsStats
    : a.stats;
  const cmsMissionCards = findSectionData(aboutSections, 'about-mission-cards', lang);
  const missionCards: Array<{ title: string; description: string }> = Array.isArray(cmsMissionCards)
    ? cmsMissionCards
    : a.missionCards;
  const isRtl = dir === 'rtl';
  const isFa = lang === 'fa';

  return (
    <>
      <PageHero
        image={a.heroImage}
        title={a.title}
        subtitle={a.subtitle}
        breadcrumbs={[
          { label: isFa ? 'صفحه اصلی' : 'Home', href: '/' },
          { label: isFa ? 'درباره شرکت' : 'About Company' },
        ]}
        action={
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => openQuote()}
              className="ds-btn ds-btn--lg ds-btn--primary"
            >
              <span>{t.quoteCta}</span>
              {isRtl ? (
                <ArrowUpLeft className="h-4 w-4" aria-hidden="true" />
              ) : (
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
            <Link
              href={buttonUrl('aboutCapabilities', '/services/')}
              className="ds-btn ds-btn--lg ds-btn--on-dark"
            >
              <span>{isFa ? 'ماشین‌آلات و توانمندی‌ها' : 'Capabilities & Machinery'}</span>
            </Link>
          </div>
        }
      />

      <section className="section-space bg-[var(--bg-main)]">
        <div className="shell space-y-10">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-6">
              <h2 className="section-title">{a.storyTitle}</h2>
              <div className="space-y-3 text-sm leading-9 text-[var(--text-muted)] sm:text-base">
                {a.storyParagraphs.map((p, idx) => (
                  <RichText key={idx} value={p} dir={dir} />
                ))}
              </div>
            </div>

            <div className="ds-media-frame lg:col-span-6">
              <img
                src={withBasePath(a.facilityImage)}
                alt={isFa ? 'نمای کارخانه آذین چاپ البرز' : 'Azin Chap Alborz factory'}
                className="h-72 w-full object-cover sm:h-96"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-base font-extrabold text-[var(--text-primary)] sm:text-lg">
              {isFa ? 'آذین چاپ البرز در یک نگاه' : 'Azin Chap Alborz at a Glance'}
            </h3>
            <div className="ds-stats">
              {stats.map((st, idx) => (
                <div key={idx} className="ds-stat">
                  <span className="mb-3 block h-1 w-10 rounded-full bg-[var(--accent)]" aria-hidden="true" />
                  <div className="text-xl font-black leading-tight text-[var(--accent)] sm:text-3xl">
                    {st.value}
                  </div>
                  <div className="ds-stat-label">{st.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-space bg-[var(--bg-soft)]" aria-labelledby="about-mission-title">
        <div className="shell">
          <SectionHead
            id="about-mission-title"
            title={a.missionTitle}
          />

          <div className="home-vision-grid">
            {missionCards.map((card, index) => {
              const Icon = index === 0 ? Flag : Eye;
              return (
                <article
                  key={card.title}
                  className={`vision-card reveal-card ${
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
                  <RichText
                    value={card.description}
                    dir={dir}
                    className="vision-card-text"
                  />
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-space bg-[var(--bg-main)]" aria-labelledby="about-timeline-title">
        <div className="shell">
          <SectionHead
            id="about-timeline-title"
            title={timeline.title}
            subtitle={timeline.subtitle}
          />

          <ProcessTimeline dir={dir} isFa={isFa} steps={timeline.steps} />
        </div>
      </section>

      <section className="section-space bg-[var(--bg-soft)]" aria-labelledby="about-gallery-title">
        <div className="shell">
          <SectionHead
            id="about-gallery-title"
            title={
              isFa
                ? 'نگاهی به خطوط تولید و زیرساخت‌های آذین چاپ البرز'
                : 'A Look Inside Azin Chap Alborz'
            }
            subtitle={
              isFa
                ? 'از ماشین‌آلات چاپ روتوگراور ۷ و ۸ رنگ و سیلندرسازی اروپایی تا آزمایشگاه کنترل کیفیت و تندیس‌های کشوری؛ همه در یک مجموعه یکپارچه در قزوین.'
                : 'From 7 & 8-color rotogravure presses and European cylinder engraving to our QC lab and national awards — all under one roof in Qazvin.'
            }
          />

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {a.gallery.map((item, idx) => (
              <figure
                key={item.image}
                className={`group reveal-card relative overflow-hidden rounded-[var(--radius-card)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-[var(--shadow-card)] ${
                  idx === 0
                    ? 'md:col-span-2'
                    : idx === a.gallery.length - 1
                      ? 'md:col-span-2 lg:col-span-3'
                      : ''
                }`}
              >
                <div className="relative h-64 w-full overflow-hidden sm:h-72">
                  <img
                    src={withBasePath(item.image)}
                    alt={item.title}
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
                      <h3 className="text-base font-extrabold leading-7 sm:text-lg">{item.title}</h3>
                      <p className="text-xs leading-6 text-white/80 sm:text-sm">{item.caption}</p>
                    </figcaption>
                  </div>
                </div>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {certificates.items.length > 0 && (
        <section className="section-space bg-[var(--bg-main)]" aria-labelledby="about-certificates-title">
          <div className="shell">
            <SectionHead
              id="about-certificates-title"
              title={certificates.title}
              subtitle={certificates.subtitle}
            />

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
              {certificates.items.map((cert) => (
                <article
                  key={cert.code}
                  className="ds-card ds-card--interactive reveal-card flex h-full flex-col overflow-hidden"
                >
                  <div className="ds-card-media relative aspect-[4/3]">
                    <img
                      src={withBasePath(cert.image)}
                      alt={cert.title}
                      className="h-full w-full object-cover"
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="ds-badge ds-badge--solid absolute start-3 top-3">
                      <Award className="h-3.5 w-3.5" aria-hidden="true" />
                      {cert.code}
                    </span>
                  </div>
                  <div className="ds-card-pad flex flex-1 flex-col space-y-2">
                    <h3 className="ds-card-title text-base font-extrabold leading-relaxed">{cert.title}</h3>
                    <p className="text-xs leading-6 text-[var(--text-muted)]">{cert.issuer}</p>
                    <div className="mt-auto space-y-1.5 pt-2 text-[11px] leading-6">
                      <div className="font-bold text-[var(--accent)]">{cert.status}</div>
                      <div className="text-[var(--text-muted)]">{cert.scope}</div>
                      {cert.description && (
                        <RichText
                          value={cert.description}
                          dir={dir}
                          className="break-words text-start text-[11px] leading-6 text-[var(--text-muted)]"
                        />
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section-space bg-[var(--bg-main)]" aria-labelledby="about-advantages-title">
        <div className="shell">
          <SectionHead
            id="about-advantages-title"
            eyebrow={advantages.eyebrow}
            title={advantages.title}
            subtitle={advantages.subtitle}
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {advantages.items.map((adv) => (
              <div
                key={adv.num}
                className="ds-card ds-card--interactive reveal-card flex h-full flex-col space-y-4 p-7 sm:p-8"
              >
                <div className="flex items-center justify-between">
                  <span className="ds-icon-box ds-icon-box--solid text-sm font-black">{adv.num}</span>
                  <span className="h-1 w-12 rounded-full bg-[var(--accent-border)]" aria-hidden="true" />
                </div>
                <h3 className="ds-card-title text-lg font-extrabold leading-relaxed sm:text-xl">{adv.title}</h3>
                <RichText
                  value={adv.description}
                  dir={dir}
                  className="break-words text-sm leading-8 text-[var(--text-muted)]"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space bg-[var(--bg-soft)]">
        <div className="shell">
          <SectionHead eyebrow={a.valuesEyebrow} title={a.valuesTitle} />

          <div className="grid gap-5 md:grid-cols-3 lg:gap-6">
            {a.values.map((val) => (
              <div
                key={val.num}
                className="ds-card ds-card--interactive reveal-card space-y-4 p-7 sm:p-8"
              >
                <div className="flex items-center justify-between">
                  <span className="ds-icon-box ds-icon-box--solid text-sm font-black">{val.num}</span>
                  <span className="h-1 w-12 rounded-full bg-[var(--accent-border)]" aria-hidden="true" />
                </div>
                <h3 className="ds-card-title text-lg font-extrabold leading-relaxed sm:text-xl">{val.title}</h3>
                <RichText
                  value={val.description}
                  dir={dir}
                  className="break-words text-sm leading-8 text-[var(--text-muted)]"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
