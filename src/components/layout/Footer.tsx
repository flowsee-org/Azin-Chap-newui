'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Send as Mail, MessageCircle, Call as Phone } from 'iconsax-react';
import { useSite } from '@/context/SiteContext';
import { FOOTER_PRODUCT_LINKS, NAV_ITEMS, SITE_COPY } from '@/data/navigation';
import { withBasePath } from '@/lib/assets';
import { PartnerLogosMarquee } from '@/components/shared/PartnerLogosMarquee';

const CATEGORY_HREFS: Record<string, string> = {
  pouch: '/products/stand-up-zipper-pouch/',
  sleeve: '/products/shrink-sleeve-pvc-360/',
  roll: '/products/ffs-snack-metallized-roll/',
  laminate: '/products/high-barrier-alu-laminate/',
};

export function Footer() {
  const { lang, t } = useSite();
  const pathname = usePathname();

  if (pathname?.startsWith('/admin')) return null;

  const copy = SITE_COPY[lang];
  const contact = t.contact;
  const isFa = lang === 'fa';
  const telHref = 'tel:+982832848164';
  const mobileHref = 'tel:+989107513004';
  const whatsappHref = 'https://wa.me/989107513004';

  const floatingLinks = [
    {
      key: 'email',
      href: `mailto:${contact.emailValue}`,
      label: isFa ? 'ارسال ایمیل' : 'Email us',
      className: 'floating-contact-email',
      icon: <Mail aria-hidden="true" />,
    },
    {
      key: 'call',
      href: telHref,
      label: isFa ? 'تماس مستقیم' : 'Call us',
      className: 'floating-contact-call',
      icon: <Phone aria-hidden="true" />,
    },
    {
      key: 'whatsapp',
      href: whatsappHref,
      label: isFa ? 'واتساپ' : 'WhatsApp',
      className: 'floating-contact-whatsapp',
      icon: <MessageCircle aria-hidden="true" />,
      external: true,
    },
  ];

  const productCategoryLinks = [
    ...t.categories.items.map((category) => ({
      id: `category-${category.id}`,
      href: CATEGORY_HREFS[category.id] || '/products/#product-catalog',
      label: category.shortLabel,
    })),
    ...FOOTER_PRODUCT_LINKS.map((item) => ({
      id: item.id,
      href: item.href,
      label: lang === 'fa' ? item.labelFa : item.labelEn,
    })),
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

      <PartnerLogosMarquee lang={lang} variant="strip" />

      <footer className="site-footer">
        <div className="site-footer-main">
          <div className="shell">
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

            <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-6">
              <div className="md:col-span-4">
                <div className="footer-contact">
                  <div className="footer-contact-address">{contact.addressValue}</div>
                  <div className="footer-contact-line">
                    <a href={telHref} className="footer-contact-link" dir="ltr">
                      {isFa ? '۰۲۸-۳۲۸۴۸۱۶۴-۷' : '+98 28 3284 8164-7'}
                    </a>
                  </div>
                  <div className="footer-contact-line">
                    <a href={mobileHref} className="footer-contact-link" dir="ltr">
                      {isFa ? '۰۹۱۰۷۵۱۳۰۰۴' : '+98 910 751 3004'}
                    </a>
                  </div>
                  <div className="footer-contact-line">
                    <a href={`mailto:${contact.emailValue}`} className="footer-contact-link" dir="ltr">
                      {contact.emailValue}
                    </a>
                  </div>
                  <p className="footer-contact-note">{t.footer.description}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 md:col-span-8">
                <div>
                  <div className="footer-menu-title">{t.footer.quickLinksTitle}</div>
                  <ul className="footer-menu-list">
                    {NAV_ITEMS.map((item) => (
                      <li key={item.id}>
                        <Link href={item.href}>{lang === 'fa' ? item.labelFa : item.labelEn}</Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="footer-menu-title">
                    {isFa ? 'خطوط تولید' : 'Production Lines'}
                  </div>
                  <ul className="footer-menu-list">
                    {t.capabilities.lines.slice(0, 5).map((line) => (
                      <li key={line.id}>
                        <Link href="/capabilities/#capability-lines">{line.title}</Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="footer-menu-title">
                    {isFa ? 'دسته‌بندی محصولات' : 'Product Categories'}
                  </div>
                  <ul className="footer-menu-list">
                    {productCategoryLinks.map((item) => (
                      <li key={item.id}>
                        <Link href={item.href}>{item.label}</Link>
                      </li>
                    ))}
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
            <span className="footer-bottom-tag">{t.brandSub}</span>
          </div>
        </div>
      </footer>
    </>
  );
}
