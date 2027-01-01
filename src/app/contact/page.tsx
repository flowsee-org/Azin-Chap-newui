'use client';

import React, { Suspense, useCallback, useState } from 'react';
import { Clock, Send as Mail, Location as MapPin, Call as Phone } from 'iconsax-react';
import { useSite } from '@/context/SiteContext';
import { PageHero } from '@/components/layout/PageHero';
import { ContactInquiryForm } from '@/components/shared/ContactInquiryForm';
import { SearchParamsBridge } from '@/components/shared/SearchParamsBridge';
import { FactoryMap } from '@/components/shared/FactoryMap';
import { getContactView } from '@/lib/contact';

function ContactContent() {
  const { lang, t } = useSite();
  const [productSlug, setProductSlug] = useState('');
  const isFa = lang === 'fa';
  const contact = getContactView(t, lang);

  const handleQueryChange = useCallback((params: URLSearchParams) => {
    setProductSlug(params.get('product') ?? '');
  }, []);

  const phoneLines = contact.phoneLines;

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
                        key={`${line.label}-${index}`}
                        className="flex items-baseline gap-x-2 whitespace-nowrap text-xs sm:text-sm"
                      >
                        <span className="text-[var(--text-muted)]">{line.label}:</span>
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
                href={`mailto:${contact.email}`}
                className="ds-card ds-card--interactive reveal-card flex items-start gap-4 p-5 sm:p-6"
              >
                <span className="ds-icon-box">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <div className="mb-1 text-xs text-[var(--text-muted)]">{t.contact.emailLabel}</div>
                  <div className="text-sm font-bold" dir="ltr">
                    {contact.email}
                  </div>
                </div>
              </a>

              <div className="ds-card reveal-card flex items-start gap-4 p-5 sm:p-6">
                <span className="ds-icon-box">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <div className="mb-1 text-xs text-[var(--text-muted)]">{t.contact.hoursLabel}</div>
                  <div className="text-sm font-bold leading-7">{t.contact.hoursValue.split('|').map((part) => part.trim()).filter(Boolean).map((part) => (
                  <span key={part} className="block">{part}</span>
                ))}</div>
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
                  href={contact.factoryPhone.href}
                  className="ds-btn ds-btn--lg border-transparent bg-white text-lg font-black text-[var(--accent)] shadow-md hover:bg-white/90"
                  dir="ltr"
                >
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{contact.factoryPhone.display}</span>
                </a>
                <a
                  href={contact.whatsapp.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-white/90 underline underline-offset-4 transition hover:text-white"
                >
                  {contact.whatsapp.label}: <bdi dir="ltr">{contact.whatsapp.display}</bdi>
                </a>
              </div>
            </div>

            <div className="ds-card ds-card--panel reveal-card p-6 sm:p-9 lg:col-span-7 lg:p-10">
              <h2 className="section-title section-title--sm mb-7">{t.contact.formTitle}</h2>
              <ContactInquiryForm initialProduct={productSlug} extended />
            </div>
          </div>

          <FactoryMap />
        </div>
      </section>
    </>
  );
}

export default function ContactPage() {
  return <ContactContent />;
}
