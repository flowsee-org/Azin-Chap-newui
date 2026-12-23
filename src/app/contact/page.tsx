'use client';

import React, { Suspense, useCallback, useState } from 'react';
import { Clock, Send as Mail, Location as MapPin, Call as Phone } from 'iconsax-react';
import { useSite } from '@/context/SiteContext';
import { PageHero } from '@/components/layout/PageHero';
import { ContactInquiryForm } from '@/components/shared/ContactInquiryForm';
import { SearchParamsBridge } from '@/components/shared/SearchParamsBridge';
import { withBasePath } from '@/lib/assets';

function ContactContent() {
  const { lang, t, buttonUrl } = useSite();
  const [productSlug, setProductSlug] = useState('');
  const isFa = lang === 'fa';

  const handleQueryChange = useCallback((params: URLSearchParams) => {
    setProductSlug(params.get('product') ?? '');
  }, []);

  const tehranOfficePhone = isFa
    ? t.contact.phoneValue.match(/دفتر تهران:\s*([۰-۹0-9]+)/)?.[1] || '۰۲۱۶۶۰۱۶۹۴۴'
    : t.contact.phoneValue.match(/Tehran:\s*([+0-9][+0-9\s-]+)/)?.[1]?.trim() || '+98 21 6601 6944';

  return (
    <>
      <Suspense fallback={null}>
        <SearchParamsBridge onChange={handleQueryChange} />
      </Suspense>
      <PageHero
        image={t.contact.heroImage}
        eyebrow={t.contact.eyebrow}
        title={t.contact.title}
        subtitle={t.contact.subtitle}
        breadcrumbs={[
          { label: isFa ? 'صفحه اصلی' : 'Home', href: '/' },
          { label: isFa ? 'تماس با ما و استعلام' : 'Contact & Inquiry' },
        ]}
      />

      <section className="section-space bg-[var(--bg-main)]">
        <div className="shell">
          <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="space-y-4 lg:col-span-5">
              <div className="reveal-card flex items-start gap-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-card)] sm:gap-4 sm:p-6">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <div className="mb-1 text-xs text-[var(--text-muted)]">{t.contact.addressLabel}</div>
                  <div className="break-words text-xs font-bold leading-7 sm:text-sm">{t.contact.addressValue}</div>
                </div>
              </div>

              <div className="reveal-card flex items-start gap-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-card)] sm:p-6">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="flex-1">
                  <div className="mb-1 text-xs text-[var(--text-muted)]">{t.contact.phoneLabel}</div>
                  <div className="whitespace-pre-line text-sm font-bold leading-7" dir="auto">{t.contact.phoneValue}</div>
                </div>
              </div>

              <div className="reveal-card flex items-start gap-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-card)] sm:p-6">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="flex-1">
                  <div className="mb-1 text-xs text-[var(--text-muted)]">
                    {isFa ? 'شماره تماس کارشناس فروش' : 'Sales Expert Phone'}
                  </div>
                  <div className="text-sm font-bold leading-7" dir="ltr">
                    <a href="tel:+989107513004" className="transition-colors hover:text-[var(--accent)]">09107513004</a>
                    <span> - </span>
                    <a href="tel:+989107512005" className="transition-colors hover:text-[var(--accent)]">09107512005</a>
                  </div>
                </div>
              </div>

              <a
                href={`mailto:${t.contact.emailValue}`}
                className="reveal-card flex items-start gap-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-card)] transition-colors hover:border-[var(--accent)]/50 sm:p-6"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <div className="mb-1 text-xs text-[var(--text-muted)]">{t.contact.emailLabel}</div>
                  <div className="text-sm font-bold" dir="ltr">{t.contact.emailValue}</div>
                </div>
              </a>

              <div className="reveal-card flex items-start gap-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-card)] sm:p-6">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <div className="mb-1 text-xs text-[var(--text-muted)]">{t.contact.hoursLabel}</div>
                  <div className="text-sm font-bold leading-7">{t.contact.hoursValue}</div>
                </div>
              </div>

              <div className="reveal-card flex flex-col items-center justify-center gap-3.5 rounded-lg bg-gradient-to-br from-[var(--accent)] to-[var(--accent-hover)] p-6 text-center text-white shadow-lg sm:p-7">
                <div className="inline-flex items-center gap-2 rounded-sm bg-white/15 px-3 py-1 text-[11px] font-bold tracking-wide text-white/95">
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{isFa ? 'استعلام سریع قیمت — تماس مستقیم کارشناس فروش' : 'Quick Quote — Direct Sales Desk'}</span>
                </div>
                <a
                  href="tel:+982832848164"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-lg bg-white px-6 py-3 text-lg font-black tracking-wide text-[var(--accent)] shadow-md transition hover:scale-[1.02] active:scale-[0.98]"
                  dir="ltr"
                >
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{isFa ? '۰۲۸-۳۲۸۴۸۱۶۴-۷' : '028-32848164-7'}</span>
                </a>
                <div className="text-xs font-bold text-white/90" dir="ltr">
                  {isFa ? `دفتر تهران: ${tehranOfficePhone}` : `Tehran Office: ${tehranOfficePhone}`}
                </div>
                <p className="max-w-sm text-xs leading-6 text-white/85">
                  {isFa
                    ? 'برای دریافت سریع برآورد قیمت فیلم PVC شرینک، لیبل رول و ساخت سیلندر مستقیماً با کارخانه یا دفتر تهران تماس بگیرید.'
                    : 'Call our Qazvin factory or Tehran sales desk directly for fast pricing on PVC shrink film, roll labels, and cylinder engraving.'}
                </p>
              </div>
            </div>

            <div className="reveal-card rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-card)] sm:p-9 lg:col-span-7 lg:p-10">
              <h2 className="section-title section-title--sm mb-7">{t.contact.formTitle}</h2>
              <ContactInquiryForm initialProduct={productSlug} extended />
            </div>
          </div>

          <div className="reveal-card mt-10 overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-[var(--shadow-card)]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] px-5 py-4 sm:px-6">
              <div className="flex items-center gap-2 text-sm font-extrabold">
                <MapPin className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                <span>
                  {isFa
                    ? 'موقعیت کارخانه: شهرک صنعتی کاسپین ۱، میدان دهخدا، خیابان نهم'
                    : 'Factory Location: Caspian Industrial City 1, Dehkhoda Sq., 9th St., Qazvin'}
                </span>
              </div>
              <a
                href={buttonUrl('contactMap', 'https://maps.app.goo.gl/eyqmVhkZWXWiCa399')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center text-xs font-bold text-[var(--accent)] hover:underline"
              >
                {isFa ? 'مسیریابی روی نقشه' : 'Open in Maps'}
              </a>
            </div>
            <div className="relative h-72 w-full overflow-hidden bg-[#edf0ee] sm:h-80">
              <img
                src={withBasePath('/images/azin-factory-map.jpg')}
                alt={isFa ? 'نقشه موقعیت کارخانه آذین چاپ البرز در شهرک صنعتی کاسپین ۱ قزوین' : 'Map location of Azin Chap Alborz factory in Caspian Industrial City 1, Qazvin'}
                className="h-full w-full object-cover"
                loading="lazy"
                decoding="async"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" aria-hidden="true" />
              <div className="pointer-events-none absolute bottom-3 start-3 max-w-[calc(100%-1.5rem)] rounded-md bg-white/95 px-3 py-2 text-[11px] font-bold text-slate-800 shadow-md backdrop-blur sm:text-xs">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                  <span>{isFa ? 'شهرک صنعتی کاسپین ۱، میدان دهخدا، خیابان نهم، قزوین' : 'Caspian Industrial City 1, Dehkhoda Sq., 9th St., Qazvin'}</span>
                </span>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] px-4 py-2.5 text-[11px] text-[var(--text-muted)] sm:px-5">
              <span dir="ltr">36.1942° N, 50.2802° E</span>
              <a
                href="https://www.openstreetmap.org/copyright"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[var(--accent)]"
              >
                © OpenStreetMap contributors
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default function ContactPage() {
  return <ContactContent />;
}
