'use client';

import React, { Suspense, useCallback, useState } from 'react';
import { Clock, Send as Mail, Location as MapPin, Call as Phone } from 'iconsax-react';
import { useSite } from '@/context/SiteContext';
import { PageHero } from '@/components/layout/PageHero';
import { ContactInquiryForm } from '@/components/shared/ContactInquiryForm';
import { SearchParamsBridge } from '@/components/shared/SearchParamsBridge';
import { CONTACT_INFO } from '@/data/navigation';
import { withBasePath } from '@/lib/assets';

function ContactContent() {
  const { lang, t } = useSite();
  const [productSlug, setProductSlug] = useState('');
  const isFa = lang === 'fa';

  const handleQueryChange = useCallback((params: URLSearchParams) => {
    setProductSlug(params.get('product') ?? '');
  }, []);

  const phoneLines = [
    {
      labelFa: 'تلفن کارخانه',
      labelEn: 'Factory phone',
      href: CONTACT_INFO.factoryTel,
      display: isFa ? CONTACT_INFO.factoryPhoneDisplayFa : CONTACT_INFO.factoryPhoneDisplayEn,
    },
    {
      labelFa: 'فاکس کارخانه',
      labelEn: 'Factory fax',
      display: isFa ? '۰۲۸-۳۲۸۴۸۱۶۷' : '+98 28 3284 8167',
    },
    {
      labelFa: 'دفتر تهران',
      labelEn: 'Tehran office',
      href: CONTACT_INFO.tehranTel,
      display: isFa ? CONTACT_INFO.tehranPhoneDisplayFa : CONTACT_INFO.tehranPhoneDisplayEn,
    },
    {
      labelFa: 'کارشناس فروش',
      labelEn: 'Sales expert',
      href: CONTACT_INFO.mobileTel1,
      display: isFa ? '۰۹۱۰۷۵۱۳۰۰۴' : '0910 751 3004',
    },
    {
      labelFa: 'کارشناس فروش',
      labelEn: 'Sales expert',
      href: CONTACT_INFO.mobileTel2,
      display: isFa ? '۰۹۱۰۷۵۱۲۰۰۵' : '0910 751 2005',
    },
  ];

  const mapButtons = [
    {
      label: isFa ? 'گوگل مپ' : 'Google Maps',
      href: CONTACT_INFO.mapLinks.google,
    },
    {
      label: isFa ? 'بلد' : 'Balad',
      href: CONTACT_INFO.mapLinks.balad,
    },
    {
      label: isFa ? 'نشان' : 'Neshan',
      href: CONTACT_INFO.mapLinks.neshan,
    },
  ];

  return (
    <>
      <Suspense fallback={null}>
        <SearchParamsBridge onChange={handleQueryChange} />
      </Suspense>
      <PageHero
        image={t.contact.heroImage}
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
              <div className="ds-card reveal-card flex items-start gap-3 p-5 sm:gap-4 sm:p-6">
                <span className="ds-icon-box">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <div className="mb-1 text-xs text-[var(--text-muted)]">{t.contact.addressLabel}</div>
                  <div className="break-words text-xs font-bold leading-7 sm:text-sm">
                    {t.contact.addressValue}
                  </div>
                </div>
              </div>

              <div className="ds-card reveal-card flex items-start gap-4 p-5 sm:p-6">
                <span className="ds-icon-box">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="mb-2 text-xs text-[var(--text-muted)]">
                    {isFa ? 'شماره‌های تماس' : 'Phone numbers'}
                  </div>
                  <ul className="space-y-2.5">
                    {phoneLines.map((line, index) => (
                      <li
                        key={`${line.labelEn}-${index}`}
                        className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 text-xs sm:text-sm"
                      >
                        <span className="text-[var(--text-muted)]">{isFa ? line.labelFa : line.labelEn}:</span>
                        {line.href ? (
                          <a
                            href={line.href}
                            dir="ltr"
                            className="font-bold text-[var(--text-primary)] transition-colors hover:text-[var(--accent)]"
                          >
                            {line.display}
                          </a>
                        ) : (
                          <span dir="ltr" className="font-bold text-[var(--text-primary)]">
                            {line.display}
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <a
                href={`mailto:${t.contact.emailValue}`}
                className="ds-card ds-card--interactive reveal-card flex items-start gap-4 p-5 sm:p-6"
              >
                <span className="ds-icon-box">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <div className="mb-1 text-xs text-[var(--text-muted)]">{t.contact.emailLabel}</div>
                  <div className="text-sm font-bold" dir="ltr">
                    {t.contact.emailValue}
                  </div>
                </div>
              </a>

              <div className="ds-card reveal-card flex items-start gap-4 p-5 sm:p-6">
                <span className="ds-icon-box">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <div className="mb-1 text-xs text-[var(--text-muted)]">{t.contact.hoursLabel}</div>
                  <div className="text-sm font-bold leading-7">{t.contact.hoursValue}</div>
                </div>
              </div>

              <div className="ds-callout ds-callout--accent reveal-card flex flex-col items-center justify-center gap-3.5 p-6 text-center sm:p-7">
                <span className="ds-badge border-white/25 bg-white/15 text-white/95">
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {isFa
                      ? 'استعلام سریع قیمت — تماس مستقیم کارشناس فروش'
                      : 'Quick Quote — Direct Sales Desk'}
                  </span>
                </span>
                <a
                  href={CONTACT_INFO.factoryTel}
                  className="ds-btn ds-btn--lg border-transparent bg-white text-lg font-black text-[var(--accent)] shadow-md hover:bg-white/90"
                  dir="ltr"
                >
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    {isFa ? CONTACT_INFO.factoryPhoneDisplayFa : CONTACT_INFO.factoryPhoneDisplayEn}
                  </span>
                </a>
                <a
                  href={CONTACT_INFO.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-white/90 underline underline-offset-4 transition hover:text-white"
                  dir="ltr"
                >
                  {isFa ? 'واتساپ: ۰۹۱۰۷۵۱۳۰۰۴' : 'WhatsApp: +98 910 751 3004'}
                </a>
              </div>
            </div>

            <div className="ds-card ds-card--panel reveal-card p-6 sm:p-9 lg:col-span-7 lg:p-10">
              <h2 className="section-title section-title--sm mb-7">{t.contact.formTitle}</h2>
              <ContactInquiryForm initialProduct={productSlug} extended />
            </div>
          </div>

          <div className="ds-card ds-card--panel reveal-card mt-10 overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] px-5 py-4 sm:px-6">
              <div className="flex items-center gap-2 text-sm font-extrabold">
                <MapPin className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                <span>
                  {isFa
                    ? 'موقعیت کارخانه: شهرک صنعتی کاسپین ۱، میدان دهخدا، خیابان نهم'
                    : 'Factory Location: Caspian Industrial City 1, Dehkhoda Sq., 9th St., Qazvin'}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {mapButtons.map((button) => (
                  <a
                    key={button.label}
                    href={button.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ds-btn ds-btn--sm ds-btn--secondary"
                  >
                    {button.label}
                  </a>
                ))}
              </div>
            </div>
            <div className="relative h-72 w-full overflow-hidden bg-[#edf0ee] sm:h-80">
              <img
                src={withBasePath('/images/azin-factory-map.jpg')}
                alt={
                  isFa
                    ? 'نقشه موقعیت کارخانه آذین چاپ البرز در شهرک صنعتی کاسپین ۱ قزوین'
                    : 'Map location of Azin Chap Alborz factory in Caspian Industrial City 1, Qazvin'
                }
                className="h-full w-full object-cover"
                loading="lazy"
                decoding="async"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"
                aria-hidden="true"
              />
              <div className="ds-badge ds-badge--overlay pointer-events-none absolute bottom-3 start-3 max-w-[calc(100%-1.5rem)] py-2 text-slate-800 sm:text-xs">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                  <span>
                    {isFa
                      ? 'شهرک صنعتی کاسپین ۱، میدان دهخدا، خیابان نهم، قزوین'
                      : 'Caspian Industrial City 1, Dehkhoda Sq., 9th St., Qazvin'}
                  </span>
                </span>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] px-4 py-2.5 text-[11px] text-[var(--text-muted)] sm:px-5">
              <span>{isFa ? 'برای مسیریابی، یکی از سرویس‌های نقشه را انتخاب کنید.' : 'Choose a map service for directions.'}</span>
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
