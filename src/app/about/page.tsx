'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft2 as ArrowUpLeft, ArrowRight2 as ArrowUpRight, Building3 as Factory, ShieldTick as ShieldCheck } from 'iconsax-react';
import { useSite } from '@/context/SiteContext';
import { PageHero } from '@/components/layout/PageHero';
import { withBasePath } from '@/lib/assets';

export default function AboutPage() {
  const { lang, dir, openQuote, t, buttonUrl } = useSite();
  const a = t.about;
  const isRtl = dir === 'rtl';
  const isFa = lang === 'fa';

  return (
    <>
      <PageHero
        image={a.heroImage}
        eyebrow={a.eyebrow}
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
              className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-[var(--accent)] px-6 py-3 text-sm font-bold text-[var(--accent-ink)] transition hover:bg-[var(--accent-hover)]"
            >
              <span>{t.quoteCta}</span>
              {isRtl ? <ArrowUpLeft className="h-4 w-4" aria-hidden="true" /> : <ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
            </button>
            <Link
              href={buttonUrl('aboutCapabilities', '/capabilities/')}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-lg border border-white/70 bg-white/10 px-6 py-3 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white hover:text-[var(--text-primary)]"
            >
              <span>{isFa ? 'ماشین‌آلات و توانمندی‌ها' : 'Capabilities & Machinery'}</span>
            </Link>
          </div>
        }
      />

      <section className="section-space bg-[var(--bg-main)]">
        <div className="shell space-y-12">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-6">
              <div className="section-eyebrow">{a.storyEyebrow}</div>
              <h2 className="section-title">{a.storyTitle}</h2>
              <div className="space-y-3 text-justify text-sm leading-9 text-[var(--text-muted)] sm:text-base">
                {a.storyParagraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </div>

            <div className="overflow-hidden rounded-lg border border-[var(--border-subtle)] shadow-[var(--shadow-card)] lg:col-span-6">
              <img
                src={withBasePath(a.facilityImage)}
                alt={isFa ? 'نمای کارخانه آذین چاپ البرز' : 'Azin Chap Alborz factory'}
                className="h-72 w-full object-cover sm:h-96"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
            {a.stats.map((st, idx) => (
              <div
                key={idx}
                className="hover-lift-card reveal-card space-y-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-card)] sm:p-7"
              >
                <div className="text-xl font-black text-[var(--accent)] sm:text-3xl">{st.value}</div>
                <div className="text-xs leading-6 text-[var(--text-muted)] sm:text-sm">{st.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space bg-[var(--bg-ash)]">
        <div className="shell">
          <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div className="space-y-3">
              <div className="section-eyebrow">{isFa ? 'Azin Chap // نمای کارخانه' : 'Azin Chap // Inside the Plant'}</div>
              <h2 className="section-title">{isFa ? 'نگاهی به خطوط تولید و زیرساخت‌های آذین چاپ البرز' : 'A Look Inside Azin Chap Alborz'}</h2>
            </div>
            <p className="max-w-xl text-sm leading-8 text-[var(--text-muted)]">
              {isFa
                ? 'از ماشین‌آلات چاپ روتوگراور ۷ و ۸ رنگ و سیلندرسازی اروپایی تا آزمایشگاه کنترل کیفیت و تندیس‌های کشوری؛ همه در یک مجموعه یکپارچه در قزوین.'
                : 'From 7 & 8-color rotogravure presses and European cylinder engraving to our QC lab and national awards — all under one roof in Qazvin.'}
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {a.gallery.map((item, idx) => (
              <figure
                key={item.image}
                className={`group reveal-card relative overflow-hidden rounded-lg border border-[var(--border-subtle)] shadow-[var(--shadow-card)] ${idx === 0 ? 'md:col-span-2' : idx === a.gallery.length - 1 ? 'md:col-span-2 lg:col-span-3' : ''}`}
              >
                <div className="relative h-64 w-full overflow-hidden sm:h-72">
                  <img
                    src={withBasePath(item.image)}
                    alt={item.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent" aria-hidden="true" />
                  <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-6">
                    <span className="mb-2 inline-flex items-center gap-1.5 rounded-md bg-[var(--accent)] px-2.5 py-1 text-[10px] font-bold text-[var(--accent-ink)]">
                      {isFa ? `تصویر ${String(idx + 1).padStart(2, '۰')}` : `Photo ${String(idx + 1).padStart(2, '0')}`}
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

      <section className="section-space bg-[var(--bg-soft)]">
        <div className="shell">
          <div className="mb-10 space-y-3">
            <div className="section-eyebrow">{a.missionEyebrow}</div>
            <h2 className="section-title">{a.missionTitle}</h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:gap-7">
            {a.missionCards.map((card, idx) => (
              <div
                key={idx}
                className="hover-lift-card reveal-card space-y-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-7 shadow-[var(--shadow-card)] sm:p-9"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                  {idx === 0 ? <Factory className="h-6 w-6" aria-hidden="true" /> : <ShieldCheck className="h-6 w-6" aria-hidden="true" />}
                </div>
                <h3 className="text-xl font-extrabold leading-relaxed">{card.title}</h3>
                <p className="text-sm leading-8 text-[var(--text-muted)] sm:text-base">{card.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space bg-[var(--bg-main)]">
        <div className="shell">
          <div className="mb-10 space-y-3">
            <div className="section-eyebrow">{a.valuesEyebrow}</div>
            <h2 className="section-title">{a.valuesTitle}</h2>
          </div>

          <div className="grid gap-5 md:grid-cols-3 lg:gap-6">
            {a.values.map((val) => (
              <div
                key={val.num}
                className="hover-lift-card reveal-card space-y-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-ash)] p-7"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[var(--accent)] text-sm font-black text-[var(--accent-ink)]">
                  {val.num}
                </div>
                <h3 className="text-lg font-extrabold leading-relaxed">{val.title}</h3>
                <p className="text-sm leading-7 text-[var(--text-muted)]">{val.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
