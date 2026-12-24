'use client';

import React from 'react';
import Link from 'next/link';
import { Call as Phone, Sms as Mail, Whatsapp, Location as MapPin } from 'iconsax-react';
import { useSite } from '@/context/SiteContext';
import { CONTACT_INFO, NAV_ITEMS, SITE_COPY } from '@/data/navigation';
import { CORE_SERVICES } from '@/data/services';
import { withBasePath } from '@/lib/assets';

export function Footer() {
  const { lang, t } = useSite();
  const copy = SITE_COPY[lang];
  const isFa = lang === 'fa';

  const floatingLinks = [
    {
      key: 'email',
      href: `mailto:${CONTACT_INFO.email}`,
      label: isFa ? 'ارسال ایمیل' : 'Email us',
      className: 'floating-contact-email',
      icon: <Mail aria-hidden="true" />,
    },
    {
      key: 'call',
      href: CONTACT_INFO.factoryTel,
      label: isFa ? 'تماس مستقیم' : 'Call us',
      className: 'floating-contact-call',
      icon: <Phone aria-hidden="true" />,
    },
    {
      key: 'whatsapp',
      href: CONTACT_INFO.whatsapp,
      label: isFa ? 'واتساپ' : 'WhatsApp',
      className: 'floating-contact-whatsapp',
      icon: <Whatsapp aria-hidden="true" />,
      external: true,
    },
  ];

  return (
    <>
      <div
        className="floating-contact"
        role="complementary"
        aria-label={isFa ? 'راه‌های ارتباط سریع' : 'Quick contact'}
      >
        {floatingLinks.map((item) => (
          <a
            key={item.key}
            href={item.href}
            aria-label={item.label}
            className={`floating-contact-link ${item.className}`}
            {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          >
            <span className="floating-contact-icon">{item.icon}</span>
            <span className="floating-contact-label">{item.label}</span>
          </a>
        ))}
      </div>

      <footer className="site-footer footer-tooth-texture">
        <div className="site-footer-main">
          <div className="shell">
            <div className="footer-top">
              <Link href="/" aria-label={t.brandName} className="footer-brand">
                <img
                  src={withBasePath(t.brandLogo)}
                  alt={t.brandName}
                  width={190}
                  height={50}
                  className="footer-logo"
                  loading="lazy"
                  decoding="async"
                />
                <span className="brand-nastaliq-word" lang="fa" dir="rtl" aria-hidden="true">
                  آذین چاپ
                </span>
              </Link>
              <p className="footer-tagline">{copy.brandSub}</p>
            </div>

            <div className="grid grid-cols-1 gap-9 md:grid-cols-12 md:gap-6">
              <div className="md:col-span-5">
                <div className="footer-menu-title">{copy.footer.contactTitle}</div>
                <p className="footer-contact-address">{copy.contact.addressValue}</p>
                <ul className="footer-contact-list">
                  <li>
                    <a href={CONTACT_INFO.factoryTel} className="footer-contact-link" dir="ltr">
                      {isFa ? CONTACT_INFO.factoryPhoneDisplayFa : CONTACT_INFO.factoryPhoneDisplayEn}
                    </a>
                    <span className="footer-contact-sep" aria-hidden="true">·</span>
                    <span className="footer-contact-static">
                      {isFa ? CONTACT_INFO.factoryFaxDisplayFa : CONTACT_INFO.factoryFaxDisplayEn}
                    </span>
                  </li>
                  <li>
                    <a href={CONTACT_INFO.tehranTel} className="footer-contact-link" dir="ltr">
                      {isFa
                        ? `دفتر تهران: ${CONTACT_INFO.tehranPhoneDisplayFa}`
                        : `Tehran office: ${CONTACT_INFO.tehranPhoneDisplayEn}`}
                    </a>
                  </li>
                  <li>
                    <a href={CONTACT_INFO.mobileTel1} className="footer-contact-link" dir="ltr">
                      {isFa ? 'کارشناس فروش: ۰۹۱۰۷۵۱۳۰۰۴' : 'Sales: +98 910 751 3004'}
                    </a>
                    <span className="footer-contact-sep" aria-hidden="true">·</span>
                    <a href={CONTACT_INFO.mobileTel2} className="footer-contact-link" dir="ltr">
                      {isFa ? '۰۹۱۰۷۵۱۲۰۰۵' : '+98 910 751 2005'}
                    </a>
                  </li>
                  <li>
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
                    {CORE_SERVICES.map((service) => (
                      <li key={service.id}>
                        <Link href={`/services/#${service.id}`}>
                          {isFa ? service.title.fa : service.title.en}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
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
