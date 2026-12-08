'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSite } from '@/context/SiteContext';
import { FOOTER_PRODUCT_LINKS, NAV_ITEMS } from '@/data/navigation';
import { withBasePath } from '@/lib/assets';

export function Footer() {
  const { lang, t } = useSite();
  const pathname = usePathname();
  const copy = { brandName: t.brandName, footer: t.footer, contact: t.contact };

  if (pathname?.startsWith('/admin')) return null;

  return (
    <footer className="relative bg-[var(--bg-footer)] text-white pt-16 pb-10 overflow-hidden">
      <div
        aria-hidden="true"
        className="honeycomb-texture pointer-events-none absolute inset-0 opacity-[0.025]"
      />

      <div className="shell relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-12 lg:pb-14 border-b border-white/10">
          <div className="col-span-2 lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src={withBasePath(t.brandLogo)}
                alt={copy.brandName}
                width={44}
                height={44}
                className="w-11 h-11 rounded-xl bg-white p-1 object-contain"
              />
              <span className="text-lg font-black">{copy.brandName}</span>
            </div>
            <p className="text-sm text-white/70 leading-8 max-w-md text-justify">{copy.footer.description}</p>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <div className="text-xs font-mono uppercase tracking-wider text-white/50">
              {copy.footer.quickLinksTitle}
            </div>
            <ul className="space-y-2.5 text-sm text-white/80">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <Link href={item.href} className="hover:text-white transition-colors">
                    {lang === 'fa' ? item.labelFa : item.labelEn}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <div className="text-xs font-mono uppercase tracking-wider text-white/50">
              {copy.footer.productsTitle}
            </div>
            <ul className="space-y-2.5 text-sm text-white/80">
              {FOOTER_PRODUCT_LINKS.map((item) => (
                <li key={item.id}>
                  <Link href={item.href} className="hover:text-white transition-colors">
                    {lang === 'fa' ? item.labelFa : item.labelEn}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 lg:col-span-3 space-y-3">
            <div className="text-xs font-mono uppercase tracking-wider text-white/50">
              {copy.footer.contactTitle}
            </div>
            <p className="text-sm text-white/75 leading-7">{copy.contact.addressValue}</p>
            <p className="text-sm font-mono text-white/90 text-right" dir="rtl">
              {copy.contact.phoneValue}
            </p>
            <a href={`mailto:${copy.contact.emailValue}`} className="block text-sm font-mono text-white/75 hover:text-white" dir="ltr">{copy.contact.emailValue}</a>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="mt-10 select-none text-center font-fa font-black tracking-[0.22em] text-white/[0.06] text-5xl sm:text-7xl lg:text-[116px] leading-none"
        >
          {copy.footer.watermark}
        </div>
      </div>
    </footer>
  );
}
