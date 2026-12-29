'use client';

import React from 'react';
import Link from 'next/link';
import { Location as MapPin } from 'iconsax-react';
import { useSite } from '@/context/SiteContext';
import { CONTACT_INFO, NAV_ITEMS, SITE_COPY } from '@/data/navigation';
import { withBasePath } from '@/lib/assets';
import { PartnerLogosMarquee } from '@/components/shared/PartnerLogosMarquee';
import { NewsletterForm } from '@/components/shared/NewsletterForm';
import { FloatingContact } from '@/components/layout/FloatingContact';

export function Footer() {
  const { lang, t } = useSite();
  const copy = SITE_COPY[lang];
  const isFa = lang === 'fa';

  return (
    <>
      <FloatingContact />

      <PartnerLogosMarquee lang={lang} />

      <footer className="site-footer">
        <div className="site-footer-main">
          <div className="shell">
            <div className="footer-top">
              <Link href="/" aria-label={t.brandName} className="footer-brand">
                <img
                  src={withBasePath('/images/logo-aca-white.svg')}
                  alt={t.brandName}
                  width={81}
                  height={50}
                  className="footer-logo footer-logo--white"
                  loading="lazy"
                  decoding="async"
                />
                {isFa ? (
                  <span className="brand-nastaliq-word" lang="fa" dir="rtl" aria-hidden="true">
                    آذین چاپ
                  </span>
                ) : (
                  <span className="footer-brand-name" lang="en" dir="ltr">
                    {t.brandName}
                  </span>
                )}
              </Link>
              <p className="footer-tagline">{copy.brandSub}</p>
            </div>

            <div className="grid grid-cols-1 gap-9 md:grid-cols-12 md:gap-6">
              <div className="md:col-span-5">
                <div className="footer-menu-title">{copy.footer.contactTitle}</div>
                <p className="footer-contact-address">{copy.contact.addressValue}</p>
                <ul className="footer-contact-list">
                  <li>
                    <span className="footer-contact-label">{isFa ? 'تلفن کارخانه:' : 'Factory phone:'}</span>{' '}
                    <a href={CONTACT_INFO.factoryTel} className="footer-contact-link" dir="ltr">
                      {isFa ? CONTACT_INFO.factoryPhoneDisplayFa : CONTACT_INFO.factoryPhoneDisplayEn}
                    </a>
                  </li>
                  <li>
                    <span className="footer-contact-label">{isFa ? 'فاکس:' : 'Fax:'}</span>{' '}
                    <span className="footer-contact-static" dir="ltr">
                      {isFa ? CONTACT_INFO.factoryFaxDisplayFa : CONTACT_INFO.factoryFaxDisplayEn}
                    </span>
                  </li>
                  <li>
                    <span className="footer-contact-label">{isFa ? 'دفتر تهران:' : 'Tehran office:'}</span>{' '}
                    <a href={CONTACT_INFO.tehranTel} className="footer-contact-link" dir="ltr">
                      {isFa ? CONTACT_INFO.tehranPhoneDisplayFa : CONTACT_INFO.tehranPhoneDisplayEn}
                    </a>
                  </li>
                  <li>
                    <span className="footer-contact-label">{isFa ? 'کارشناس فروش:' : 'Sales expert:'}</span>{' '}
                    <a href={CONTACT_INFO.mobileTel1} className="footer-contact-link" dir="ltr">
                      {isFa ? '۰۹۱۰۷۵۱۳۰۰۴' : '+98 910 751 3004'}
                    </a>
                  </li>
                  <li>
                    <span className="footer-contact-label">{isFa ? 'کارشناس فروش:' : 'Sales expert:'}</span>{' '}
                    <a href={CONTACT_INFO.mobileTel2} className="footer-contact-link" dir="ltr">
                      {isFa ? '۰۹۱۰۷۵۱۲۰۰۵' : '+98 910 751 2005'}
                    </a>
                  </li>
                  <li>
                    <span className="footer-contact-label">{isFa ? 'ایمیل:' : 'Email:'}</span>{' '}
                    <a href={`mailto:${CONTACT_INFO.email}`} className="footer-contact-link" dir="ltr">
                      {CONTACT_INFO.email}
                    </a>
                  </li>
                </ul>
                <p className="footer-contact-note">{copy.footer.description}</p>
              </div>

              <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 md:col-span-7">
                <div>
                  <div className="footer-menu-title">{copy.footer.quickLinksTitle}</div>
                  <ul className="footer-menu-list">
                    {NAV_ITEMS.map((item) => (
                      <li key={item.id}>
                        <Link href={item.href}>{isFa ? item.labelFa : item.labelEn}</Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="footer-menu-title">{copy.footer.productsTitle}</div>
                  <ul className="footer-menu-list">
                    {t.services.items.map((service) => (
                      <li key={service.id}>
                        <Link href={`/services/#${service.id}`}>{service.title}</Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex h-full flex-col">
                  <div className="footer-menu-title">{isFa ? 'مسیریابی کارخانه' : 'Factory Directions'}</div>
                  <ul className="footer-menu-list">
                    <li>
                      <a href={CONTACT_INFO.mapLinks.google} target="_blank" rel="noopener noreferrer">
                        <MapPin className="footer-inline-icon" aria-hidden="true" />
                        {isFa ? 'گوگل مپ' : 'Google Maps'}
                      </a>
                    </li>
                    <li>
                      <a href={CONTACT_INFO.mapLinks.balad} target="_blank" rel="noopener noreferrer">
                        <MapPin className="footer-inline-icon" aria-hidden="true" />
                        {isFa ? 'بلد' : 'Balad'}
                      </a>
                    </li>
                    <li>
                      <a href={CONTACT_INFO.mapLinks.neshan} target="_blank" rel="noopener noreferrer">
                        <MapPin className="footer-inline-icon" aria-hidden="true" />
                        {isFa ? 'نشان' : 'Neshan'}
                      </a>
                    </li>
                  </ul>
                  <div className="mt-auto pt-10">
                    <NewsletterForm />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="site-footer-bottom">
          <div className="shell flex flex-wrap items-center justify-between gap-2 text-center sm:text-start">
            <p>{copy.footer.copyright}</p>
            <p className="footer-credit">
              {isFa ? 'طراحی و توسعه وب‌سایت توسط شرکت ' : 'Designed & developed by '}
              <a
                href="https://flowsee.ir"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-credit-link"
                aria-label={isFa ? 'وب‌سایت استودیو فلوسی' : 'Flowsee Studio website'}
              >
                {isFa ? 'استودیو فلوسی' : 'Flowsee Studio'}
              </a>
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
