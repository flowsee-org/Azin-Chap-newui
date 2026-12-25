'use client';

import React from 'react';
import Link from 'next/link';
import { Call as Phone, Sms as Mail, Whatsapp, Location as MapPin } from 'iconsax-react';
import { useSite } from '@/context/SiteContext';
import { CONTACT_INFO, NAV_ITEMS, SITE_COPY } from '@/data/navigation';
import { withBasePath } from '@/lib/assets';
import { PartnerLogosMarquee } from '@/components/shared/PartnerLogosMarquee';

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

      <PartnerLogosMarquee lang={lang} />

      <footer className="site-footer">
        <div className="site-footer-main">
          <div className="shell">
            <div className="footer-top">
              <Link href="/" aria-label={t.brandName} className="footer-brand">
                <img
                  src={withBasePath(t.brandLogo)}
                  alt={t.brandName}
                  width={190}
                  height={50}
                  className="footer-logo footer-logo--white"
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
                    <span className="footer-contact-label">{isFa ? 'تلفن کارخانه:' : 'Factory phone:'}</span>{' '}
                    <a href={CONTACT_INFO.factoryTel} className="footer-contact-link" dir="ltr">
                      {isFa ? CONTACT_INFO.factoryPhoneDisplayFa : CONTACT_INFO.factoryPhoneDisplayEn}
                    </a>
                  </li>
                  <li>
                    <span className="footer-contact-label">{isFa ? 'فاکس:' : 'Fax:'}</span>{' '}
                    <span className="footer-contact-static" dir="ltr">
                      {isFa ? '۰۲۸-۳۲۸۴۸۱۶۷' : '+98 28 3284 8167'}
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
