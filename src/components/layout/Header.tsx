'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, Globe, Menu, X } from 'lucide-react';
import { useSite } from '@/context/SiteContext';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '@/components/ui/navigation-menu';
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
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMobileGroup(null);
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

  const checkActive = (href: string): boolean => {
    if (href === '/') return normPath === '/';
    return normPath.startsWith(href);
  };

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="shell">
        <div className="header-bar flex items-center justify-between gap-3">
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2"
            aria-label={copy.brandName}
          >
            {t.brandLogo ? (
              <img
                src={withBasePath(t.brandLogo)}
                alt={copy.brandName}
                className="h-11 w-auto max-w-[158px] object-contain transition-all duration-200 sm:h-14 sm:max-w-[190px] lg:h-12"
              />
            ) : (
              <span className="text-lg font-black">{copy.brandName}</span>
            )}
          </Link>

          <NavigationMenu
            key={normPath}
            aria-label={lang === 'fa' ? 'منوی اصلی' : 'Primary Navigation'}
            className="hidden min-w-0 flex-1 justify-center lg:flex"
          >
            <NavigationMenuList className="gap-4 xl:gap-6">
              {navItems.map((item) => {
                const isActive = checkActive(item.href);
                const itemLabel = lang === 'fa' ? item.labelFa : item.labelEn;
                const linkClassName = `header-nav-link inline-flex min-h-10 items-center text-[12.5px] xl:text-[13.5px] ${
                  lang === 'en' ? 'tracking-tight' : ''
                } ${isActive ? 'is-active' : ''}`;
                return item.children?.length ? (
                  <NavigationMenuItem key={item.id} value={item.id}>
                    <div className="flex items-center gap-0.5">
                      <Link
                        href={item.href}
                        aria-current={isActive ? 'page' : undefined}
                        className={linkClassName}
                      >
                        {itemLabel}
                      </Link>
                      <NavigationMenuTrigger className="min-h-8 gap-0 rounded-md px-1.5 py-1 text-[var(--text-muted)] hover:bg-[var(--bg-ash)] hover:text-[var(--accent)]">
                        <span className="sr-only">
                          {lang === 'fa'
                            ? `باز کردن زیرمنوی ${item.labelFa}`
                            : `Toggle ${item.labelEn} submenu`}
                        </span>
                      </NavigationMenuTrigger>
                    </div>
                    <NavigationMenuContent className="min-w-60 shadow-xl">
                      {item.children.map((child) => (
                        <Link
                          key={child.href + child.labelFa}
                          href={child.href}
                          className="flex items-center gap-2 rounded-md px-3.5 py-2.5 text-[13px] font-medium leading-6 text-foreground transition-colors duration-200 hover:bg-primary/5 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 motion-reduce:transition-none"
                        >
                          {lang === 'fa' ? child.labelFa : child.labelEn}
                        </Link>
                      ))}
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                ) : (
                  <NavigationMenuItem key={item.id} value={item.id}>
                    <Link
                      href={item.href}
                      aria-current={isActive ? 'page' : undefined}
                      className={linkClassName}
                    >
                      {itemLabel}
                    </Link>
                  </NavigationMenuItem>
                );
              })}
            </NavigationMenuList>
          </NavigationMenu>

          <div dir="ltr" className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={toggleLang}
              aria-label="Toggle Language"
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-[var(--bg-ash)] px-3.5 py-2 text-xs font-bold text-[var(--text-primary)] transition hover:bg-[var(--accent-soft)] hover:text-[var(--accent)] active:scale-[0.98]"
            >
              <Globe className="h-4 w-4" aria-hidden="true" />
              <span>{copy.langSwitchLabel}</span>
            </button>

            <button
              type="button"
              onClick={() => openQuote()}
              className="hidden min-h-[44px] items-center justify-center whitespace-nowrap rounded-full bg-[var(--accent)] px-5 py-2.5 text-xs font-bold text-[var(--accent-ink)] shadow-sm transition hover:bg-[var(--accent-hover)] active:scale-[0.98] sm:inline-flex"
            >
              <span>{copy.quoteCta}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label={lang === 'fa' ? 'باز کردن منو' : 'Open menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu-panel"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-[var(--bg-ash)] p-2.5 text-[var(--text-primary)] transition hover:bg-[var(--accent-soft)] hover:text-[var(--accent)] active:scale-[0.98] lg:hidden"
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
          <div className="shell flex h-20 shrink-0 items-center justify-between border-b border-[var(--border-on-dark)]">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center rounded-lg bg-white px-3 py-2"
              aria-label={copy.brandName}
            >
              {t.brandLogo ? (
                <img
                  src={withBasePath(t.brandLogo)}
                  alt={copy.brandName}
                  className="h-9 w-auto max-w-[150px] object-contain"
                />
              ) : (
                <span className="text-base font-black text-[var(--text-primary)]">{copy.brandName}</span>
              )}
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label={lang === 'fa' ? 'بستن منو' : 'Close menu'}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[var(--border-on-dark)] p-2.5 text-[var(--on-dark)] transition hover:border-[var(--accent-on-dark)] hover:text-[var(--accent-on-dark)]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="shell flex flex-1 flex-col py-8">
            <nav aria-label={lang === 'fa' ? 'منوی موبایل' : 'Mobile navigation'}>
              <ul className="space-y-4">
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
                            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[var(--border-on-dark)] text-[var(--on-dark)] transition hover:border-[var(--accent-on-dark)] hover:text-[var(--accent-on-dark)]"
                          >
                            <ChevronDown
                              className={`h-5 w-5 transition-transform ${expanded ? 'rotate-180' : ''}`}
                              aria-hidden="true"
                            />
                          </button>
                        ) : null}
                      </div>
                      {item.children?.length && expanded ? (
                        <ul className="ms-3 mt-3 space-y-1.5 border-s-2 border-[var(--accent)] ps-4">
                          {item.children.map((child) => (
                            <li key={child.href + child.labelFa}>
                              <Link
                                href={child.href}
                                onClick={() => setMobileOpen(false)}
                                className="block py-2.5 text-base font-medium text-[var(--on-dark-muted)] transition hover:text-[var(--accent-on-dark)]"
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

            <div className="mt-auto space-y-3 pt-10">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openQuote();
                }}
                className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-bold text-[var(--accent-ink)] transition hover:bg-[var(--accent-hover)]"
              >
                {copy.quoteCta}
              </button>
              <button
                type="button"
                onClick={toggleLang}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-[var(--border-on-dark)] px-6 py-3 text-sm font-bold text-[var(--on-dark)] transition hover:border-[var(--accent-on-dark)] hover:text-[var(--accent-on-dark)]"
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
