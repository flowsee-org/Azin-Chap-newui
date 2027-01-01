'use client';

import React from 'react';
import Link from 'next/link';
import { useSite } from '@/context/SiteContext';
import { BidiText } from '@/components/shared/BidiText';
import { NAV_ITEMS, SITE_COPY } from '@/data/navigation';
import { withBasePath } from '@/lib/assets';
import { getContactView } from '@/lib/contact';
import { PartnerLogosMarquee } from '@/components/shared/PartnerLogosMarquee';
import { NewsletterForm } from '@/components/shared/NewsletterForm';
import { FloatingContact } from '@/components/layout/FloatingContact';

export function Footer() {
  const { lang, t } = useSite();
  const copy = SITE_COPY[lang];
  const isFa = lang === 'fa';
  const contact = getContactView(t, lang);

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
                <p className="footer-contact-address">{contact.address}</p>
                <ul className="footer-contact-list">
                  <li>
                    <span className="footer-contact-label">{contact.factoryPhone.label}:</span>{' '}
                    <a href={contact.factoryPhone.href} className="footer-contact-link" dir="ltr">
                      {contact.factoryPhone.display}
                    </a>
                  </li>
                  <li>
                    <span className="footer-contact-label">{contact.factoryFax.label}:</span>{' '}
                    <span className="footer-contact-static" dir="ltr">
                      {contact.factoryFax.display}
                    </span>
                  </li>
                  <li>
                    <span className="footer-contact-label">{contact.tehranPhone.label}:</span>{' '}
                    <a href={contact.tehranPhone.href} className="footer-contact-link" dir="ltr">
                      {contact.tehranPhone.display}
                    </a>
                  </li>
                  <li>
                    <span className="footer-contact-label">{contact.salesMobiles[0]?.label}:</span>{' '}
                    <a href={contact.salesMobiles[0]?.href} className="footer-contact-link" dir="ltr">
                      {contact.salesMobiles[0]?.display}
                    </a>
                    <span className="footer-contact-sep" aria-hidden="true">
                      ·
                    </span>
                    <a href={contact.salesMobiles[1]?.href} className="footer-contact-link" dir="ltr">
                      {contact.salesMobiles[1]?.display}
                    </a>
                  </li>
                  <li>
                    <span className="footer-contact-label">{isFa ? 'پست الکترونیک:' : 'Email:'}</span>{' '}
                    <a href={`mailto:${contact.email}`} className="footer-contact-link" dir="ltr">
                      {contact.email}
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
                      <Link href={`/services/#${service.id}`}><BidiText text={service.title} /></Link>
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
