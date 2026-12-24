'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Global as Globe, Menu, CloseSquare as X, Call as Phone, Send as Mail } from 'iconsax-react';
import { useSite } from '@/context/SiteContext';
import { CONTACT_INFO, NAV_ITEMS } from '@/data/navigation';
import { withBasePath } from '@/lib/assets';

function normalizePath(path: string | null): string {
  if (!path || path === '/') return '/';
  return path.endsWith('/') ? path : `${path}/`;
}

export function Header() {
  const { lang, toggleLang, openQuote, t } = useSite();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setScrolled(window.scrollY > 20);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileOpen]);

  const isFa = lang === 'fa';
  const normPath = normalizePath(pathname);
  const isHome = normPath === '/';
  const overlay = isHome && !scrolled;

  const checkActive = (href: string): boolean => {
    if (href === '/') return normPath === '/';
    return normPath.startsWith(href.replace(/\/$/, ''));
  };

  return (
    <header
      className={`site-header ${isHome ? 'is-home' : ''} ${overlay ? 'is-overlay' : ''} ${
        scrolled ? 'is-scrolled' : ''
      }`}
    >
      <div className="shell">
        <div className="header-bar flex items-center justify-between gap-3">
          <Link href="/" className="header-brand" aria-label={t.brandName}>
            {t.brandLogo ? (
              <>
                <img
                  src={withBasePath(t.brandLogo)}
                  alt={t.brandName}
                  className="header-logo"
                />
                <span className="brand-nastaliq-word" lang="fa" dir="rtl" aria-hidden="true">
                  آذین چاپ
                </span>
              </>
            ) : (
              <span className="px-2 text-lg font-black">{t.brandName}</span>
            )}
          </Link>

          <nav
            aria-label={isFa ? 'منوی اصلی' : 'Primary Navigation'}
            className="hidden min-w-0 flex-1 items-center justify-center gap-5 lg:flex xl:gap-8"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = checkActive(item.href);
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`header-nav-link text-[13px] xl:text-[14px] ${
                    isActive ? 'is-active' : ''
                  }`}
                >
                  {isFa ? item.labelFa : item.labelEn}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <div dir="ltr" className="flex items-center gap-2">
              <button
                type="button"
                onClick={toggleLang}
                aria-label={isFa ? 'تغییر زبان به انگلیسی' : 'Switch language to Persian'}
                className="header-lang-btn"
              >
                <Globe className="h-4 w-4" aria-hidden="true" />
                <span>{t.langSwitchLabel}</span>
              </button>

              <button
                type="button"
                onClick={() => openQuote()}
                className="header-cta"
              >
                <span>{t.quoteCta}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label={isFa ? 'باز کردن منو' : 'Open menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu-panel"
              className="header-menu-btn"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-menu-panel"
          role="dialog"
          aria-modal="true"
          aria-label={isFa ? 'منوی موبایل' : 'Mobile menu'}
          className="mobile-menu-panel fixed inset-0 z-[70] flex flex-col overflow-y-auto lg:hidden"
        >
          <div className="shell flex h-[74px] shrink-0 items-center justify-between border-b border-[var(--border-on-dark)]">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center rounded-md bg-white px-3 py-2"
              aria-label={t.brandName}
            >
              {t.brandLogo ? (
                <>
                  <img
                    src={withBasePath(t.brandLogo)}
                    alt={t.brandName}
                    className="h-9 w-auto max-w-[150px] object-contain"
                  />
                  <span className="brand-nastaliq-word" lang="fa" dir="rtl" aria-hidden="true">
                    آذین چاپ
                  </span>
                </>
              ) : (
                <span className="text-base font-black text-[var(--text-primary)]">{t.brandName}</span>
              )}
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label={isFa ? 'بستن منو' : 'Close menu'}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[var(--border-on-dark)] p-2.5 text-[var(--on-dark)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <X className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>

          <div className="shell flex flex-1 flex-col py-8">
            <nav aria-label={isFa ? 'منوی موبایل' : 'Mobile navigation'}>
              <ul className="space-y-1">
                {NAV_ITEMS.map((item) => {
                  const isActive = checkActive(item.href);
                  return (
                    <li key={item.id}>
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        aria-current={isActive ? 'page' : undefined}
                        className={`mobile-menu-link ${isActive ? 'is-active' : ''}`}
                      >
                        {isFa ? item.labelFa : item.labelEn}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="mt-auto space-y-4 border-t border-[var(--border-on-dark)] pt-7">
              <div className="space-y-2.5 text-sm leading-7 text-[var(--on-dark-muted)]">
                <p className="max-w-md">{t.contact.addressValue}</p>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  dir="ltr"
                  className="inline-flex items-center gap-2 font-bold text-[var(--on-dark)] transition hover:text-[var(--accent-on-dark)]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>{CONTACT_INFO.email}</span>
                </a>
                <a
                  href={CONTACT_INFO.factoryTel}
                  dir="ltr"
                  className="flex items-center gap-2 font-bold text-[var(--on-dark)] transition hover:text-[var(--accent-on-dark)]"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>{isFa ? CONTACT_INFO.factoryPhoneDisplayFa : CONTACT_INFO.factoryPhoneDisplayEn}</span>
                </a>
              </div>

              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openQuote();
                }}
                className="inline-flex min-h-[48px] w-full items-center justify-center rounded-sm bg-[var(--accent)] px-6 py-3 text-sm font-bold text-[var(--accent-ink)] transition hover:bg-[var(--accent-hover)]"
              >
                {t.quoteCta}
              </button>
              <button
                type="button"
                onClick={toggleLang}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-sm border border-[var(--border-on-dark)] px-6 py-3 text-sm font-bold text-[var(--on-dark)] transition hover:border-[var(--accent)] hover:text-[var(--accent-on-dark)]"
              >
                <Globe className="h-4 w-4" aria-hidden="true" />
                <span>{t.langSwitchLabel}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
