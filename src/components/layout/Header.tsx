'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowDown2 as ChevronDown, Global as Globe, Menu, CloseSquare as X, Call as Phone, Send as Mail } from 'iconsax-react';
import { useSite } from '@/context/SiteContext';
import { NAV_ITEMS } from '@/data/navigation';
import { BASE_PATH, withBasePath } from '@/lib/assets';

function normalizePath(path: string | null): string {
  if (!path || path === '/') return '/';
  return path.endsWith('/') ? path : `${path}/`;
}

export function Header() {
  const { lang, toggleLang, openQuote, t } = useSite();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileGroup, setMobileGroup] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [openDesktopDropdown, setOpenDesktopDropdown] = useState<string | null>(null);
  const [productCategories, setProductCategories] = useState<Array<{ slug: string; label: string }>>([]);

  useEffect(() => {
    let cancelled = false;
    fetch(`${BASE_PATH}/api/public/content?type=products`, { cache: 'no-store' })
      .then((response) => (response.ok ? response.json() : Promise.reject(new Error('products unavailable'))))
      .then((payload) => {
        if (cancelled) return;
        const unique = new Map<string, string>();
        for (const product of Array.isArray(payload.items) ? payload.items : []) {
          const label = typeof product.categoryName === 'object'
            ? product.categoryName?.[lang] || product.categoryName?.fa || ''
            : product.categoryName || '';
          if (label && product.category && product.category !== 'cylinder' && product.category !== 'label') {
            unique.set(String(product.category), String(label));
          }
        }
        setProductCategories(Array.from(unique, ([slug, label]) => ({ slug, label })));
      })
      .catch(() => {
        if (!cancelled) setProductCategories([]);
      });
    return () => {
      cancelled = true;
    };
  }, [lang, pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMobileGroup(null);
    setOpenDesktopDropdown(null);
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

  const copy = {
    brandName: t.brandName,
    brandSub: t.brandSub,
    langSwitchLabel: t.langSwitchLabel,
    quoteCta: t.quoteCta,
  };

  const normPath = normalizePath(pathname);
  const isHome = normPath === '/';
  const navItems = NAV_ITEMS.map((item) => {
    if (item.id === 'capabilities') {
      const categories = Array.from(new Set(t.capabilities.lines.map((line) => line.category).filter(Boolean)));
      return {
        ...item,
        children: categories.map((category) => ({
          href: `/capabilities/?category=${encodeURIComponent(category)}#capability-lines`,
          labelFa: category,
          labelEn: category,
        })),
      };
    }
    if (item.id === 'portfolio') {
      return {
        ...item,
        children: t.projects.filters.map((category) => ({
          href: `/portfolio/?filter=${encodeURIComponent(category)}#portfolio-cases`,
          labelFa: category,
          labelEn: category,
        })),
      };
    }
    if (item.id === 'products') {
      return {
        ...item,
        children: [
          { href: '/products/?category=cylinder#product-catalog', labelFa: 'سیلندر', labelEn: 'Cylinder' },
          { href: '/products/?category=label#product-catalog', labelFa: 'لیبل', labelEn: 'Labels' },
          ...productCategories.map((category) => ({
            href: `/products/?category=label&subcategory=${encodeURIComponent(category.slug)}#product-catalog`,
            labelFa: category.label,
            labelEn: category.label,
          })),
        ],
      };
    }
    return item;
  });

  if (pathname?.startsWith('/admin')) return null;

  const overlay = isHome && !scrolled;

  const checkActive = (href: string): boolean => {
    if (href === '/') return normPath === '/';
    return normPath.startsWith(href);
  };

  return (
    <header
      className={`site-header ${isHome ? 'is-home' : ''} ${overlay ? 'is-overlay' : ''} ${
        scrolled ? 'is-scrolled' : ''
      }`}
    >
      <div className="shell">
        <div className="header-bar flex items-center justify-between gap-3">
          <Link
            href="/"
            className="header-brand"
            aria-label={copy.brandName}
          >
            {t.brandLogo ? (
              <>
                <img
                  src={withBasePath(t.brandLogo)}
                  alt={copy.brandName}
                  className="header-logo"
                />
                <span className="brand-nastaliq-word" lang="fa" dir="rtl" aria-hidden="true">
                  آذین چاپ
                </span>
              </>
            ) : (
              <span className="px-2 text-lg font-black">{copy.brandName}</span>
            )}
          </Link>

          <nav
            aria-label={lang === 'fa' ? 'منوی اصلی' : 'Primary Navigation'}
            className="hidden min-w-0 flex-1 items-center justify-center gap-3 lg:flex xl:gap-6"
          >
            {navItems.map((item) => {
              const isActive = checkActive(item.href);
              return item.children?.length ? (
                <div
                  key={item.id}
                  className="relative"
                  onMouseEnter={() => setOpenDesktopDropdown(item.id)}
                  onMouseLeave={() =>
                    setOpenDesktopDropdown((current) => (current === item.id ? null : current))
                  }
                  onFocusCapture={() => setOpenDesktopDropdown(item.id)}
                  onBlurCapture={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                      setOpenDesktopDropdown((current) => (current === item.id ? null : current));
                    }
                  }}
                >
                  <div className="flex items-center gap-0.5">
                    <Link
                      href={item.href}
                      onClick={() => setOpenDesktopDropdown(null)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`header-nav-link text-[12px] xl:text-[14px] 2xl:text-[15px] ${
                        isActive ? 'is-active' : ''
                      }`}
                    >
                      {lang === 'fa' ? item.labelFa : item.labelEn}
                    </Link>
                    <button
                      type="button"
                      aria-label={lang === 'fa' ? `باز کردن زیرمنوی ${item.labelFa}` : `Toggle ${item.labelEn} submenu`}
                      aria-expanded={openDesktopDropdown === item.id}
                      onClick={(event) => {
                        // Mouse hover already opened this dropdown before the click landed.
                        // Keyboard activation (detail === 0) should still toggle it.
                        setOpenDesktopDropdown((current) => {
                          if (event.detail === 0 && current === item.id) return null;
                          return item.id;
                        });
                      }}
                      className="header-nav-toggle"
                    >
                      <ChevronDown
                        aria-hidden="true"
                        className={`h-3.5 w-3.5 transition-transform ${
                          openDesktopDropdown === item.id ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </div>
                  <div
                    className={`absolute top-full start-0 z-50 min-w-60 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2 text-start shadow-xl transition-all duration-150 ${
                      openDesktopDropdown === item.id
                        ? 'visible pointer-events-auto translate-y-1 opacity-100'
                        : 'invisible pointer-events-none translate-y-3 opacity-0'
                    }`}
                  >
                    {item.children.map((child) => (
                      <Link
                        key={child.href + child.labelFa}
                        href={child.href}
                        onClick={() => setOpenDesktopDropdown(null)}
                        className="block rounded-md px-3.5 py-2.5 text-[13.5px] font-medium text-[var(--text-primary)] transition hover:bg-[var(--accent-soft)] hover:text-[var(--accent)]"
                      >
                        {lang === 'fa' ? child.labelFa : child.labelEn}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <Link
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`header-nav-link text-[12px] xl:text-[14px] 2xl:text-[15px] ${
                    isActive ? 'is-active' : ''
                  }`}
                >
                  {lang === 'fa' ? item.labelFa : item.labelEn}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <div dir="ltr" className="flex items-center gap-2">
              <button
                type="button"
                onClick={toggleLang}
                aria-label="Toggle Language"
                className="header-lang-btn"
              >
                <Globe className="h-4 w-4" aria-hidden="true" />
                <span>{copy.langSwitchLabel}</span>
              </button>

              <button
                type="button"
                onClick={() => openQuote()}
                className="header-cta"
              >
                <span>{copy.quoteCta}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label={lang === 'fa' ? 'باز کردن منو' : 'Open menu'}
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
          aria-label={lang === 'fa' ? 'منوی موبایل' : 'Mobile menu'}
          className="mobile-menu-panel fixed inset-0 z-[70] flex flex-col overflow-y-auto lg:hidden"
        >
          <div className="shell flex h-[78px] shrink-0 items-center justify-between border-b border-[var(--border-on-dark)] sm:h-[88px]">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center rounded-md bg-white px-3 py-2"
              aria-label={copy.brandName}
            >
              {t.brandLogo ? (
                <>
                  <img
                    src={withBasePath(t.brandLogo)}
                    alt={copy.brandName}
                    className="h-9 w-auto max-w-[150px] object-contain"
                  />
                  <span className="brand-nastaliq-word" lang="fa" dir="rtl" aria-hidden="true">
                    آذین چاپ
                  </span>
                </>
              ) : (
                <span className="text-base font-black text-[var(--text-primary)]">{copy.brandName}</span>
              )}
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label={lang === 'fa' ? 'بستن منو' : 'Close menu'}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[var(--border-on-dark)] p-2.5 text-[var(--on-dark)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <X className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>

          <div className="shell flex flex-1 flex-col py-10">
            <nav aria-label={lang === 'fa' ? 'منوی موبایل' : 'Mobile navigation'}>
              <ul className="space-y-2">
                {navItems.map((item) => {
                  const isActive = checkActive(item.href);
                  const expanded = mobileGroup === item.id;
                  return (
                    <li key={item.id}>
                      <div className="flex items-center justify-between gap-3">
                        <Link
                          href={item.href}
                          onClick={() => setMobileOpen(false)}
                          aria-current={isActive ? 'page' : undefined}
                          className={`mobile-menu-link ${isActive ? 'is-active' : ''}`}
                        >
                          {lang === 'fa' ? item.fullLabelFa : item.fullLabelEn}
                        </Link>
                        {item.children?.length ? (
                          <button
                            type="button"
                            onClick={() => setMobileGroup(expanded ? null : item.id)}
                            aria-expanded={expanded}
                            aria-label={
                              lang === 'fa'
                                ? `${expanded ? 'بستن' : 'باز کردن'} زیرمنوی ${item.fullLabelFa}`
                                : `${expanded ? 'Close' : 'Open'} ${item.fullLabelEn} submenu`
                            }
                            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[var(--border-on-dark)] text-[var(--on-dark)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                          >
                            <ChevronDown
                              className={`h-5 w-5 transition-transform ${expanded ? 'rotate-180' : ''}`}
                              aria-hidden="true"
                            />
                          </button>
                        ) : null}
                      </div>
                      {item.children?.length && expanded ? (
                        <ul className="ms-2 mt-2 mb-4 space-y-1.5 border-s-2 border-[var(--accent)] ps-4">
                          {item.children.map((child) => (
                            <li key={child.href + child.labelFa}>
                              <Link
                                href={child.href}
                                onClick={() => setMobileOpen(false)}
                                className="flex min-h-[44px] items-center py-1.5 text-base font-medium text-[var(--on-dark-muted)] transition hover:text-[var(--accent-on-dark)]"
                              >
                                {lang === 'fa' ? child.labelFa : child.labelEn}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="mt-auto space-y-4 border-t border-[var(--border-on-dark)] pt-8">
              <div className="space-y-2.5 text-sm leading-7 text-[var(--on-dark-muted)]">
                <p className="max-w-md">{t.contact.addressValue}</p>
                <a
                  href={`mailto:${t.contact.emailValue}`}
                  dir="ltr"
                  className="inline-flex items-center gap-2 font-bold text-[var(--on-dark)] transition hover:text-[var(--accent-on-dark)]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>{t.contact.emailValue}</span>
                </a>
                <a
                  href="tel:+982832848164"
                  dir="ltr"
                  className="flex items-center gap-2 font-bold text-[var(--on-dark)] transition hover:text-[var(--accent-on-dark)]"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>{lang === 'fa' ? '۰۲۸-۳۲۸۴۸۱۶۴-۷' : '+98 28 3284 8164-7'}</span>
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
                {copy.quoteCta}
              </button>
              <button
                type="button"
                onClick={toggleLang}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-sm border border-[var(--border-on-dark)] px-6 py-3 text-sm font-bold text-[var(--on-dark)] transition hover:border-[var(--accent)] hover:text-[var(--accent-on-dark)]"
              >
                <Globe className="h-4 w-4" aria-hidden="true" />
                <span>{copy.langSwitchLabel}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
