'use client';

import React from 'react';
import Link from 'next/link';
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
            </div>

            <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-12">
              <div className="col-span-2 lg:col-span-4">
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
                    <span className="footer-contact-sep" aria-hidden="true">
                      ·
                    </span>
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
              </div>

              <div className="lg:col-span-2">
                <div className="footer-menu-title">{copy.footer.quickLinksTitle}</div>
                <ul className="footer-menu-list">
                  {NAV_ITEMS.map((item) => (
                    <li key={item.id}>
                      <Link href={item.href}>{isFa ? item.labelFa : item.labelEn}</Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-3">
                <div className="footer-menu-title">{copy.footer.productsTitle}</div>
                <ul className="footer-menu-list">
                  {t.services.items.map((service) => (
                    <li key={service.id}>
                      <Link href={`/services/#${service.id}`}>{service.title}</Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="col-span-2 lg:col-span-3">
                <NewsletterForm />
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
