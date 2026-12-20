'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, Globe, Menu, X } from 'lucide-react';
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
  const [openDesktopDropdown, setOpenDesktopDropdown] = useState<string | null>(null);
  const [productCategories, setProductCategories] = useState<Array<{ slug: string; label: string }>>([]);
  useEffect(() => {
    let cancelled = false;
    fetch(`${BASE_PATH}/api/public/content?type=products`, { cache: 'no-store' })
      .then((response) => response.ok ? response.json() : Promise.reject(new Error('products unavailable')))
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
      .catch(() => { if (!cancelled) setProductCategories([]); });
    return () => { cancelled = true; };
  }, [lang, pathname]);

  const copy = { brandName: t.brandName, brandSub: t.brandSub, langSwitchLabel: t.langSwitchLabel, quoteCta: t.quoteCta };
  const normPath = normalizePath(pathname);
  const navItems = NAV_ITEMS.map((item) => {
    if (item.id === 'capabilities') {
      const categories = Array.from(new Set(t.capabilities.lines.map((line) => line.category).filter(Boolean)));
      return { ...item, children: categories.map((category) => ({
        href: `/capabilities/?category=${encodeURIComponent(category)}#capability-lines`,
        labelFa: category,
        labelEn: category,
      })) };
    }
    if (item.id === 'portfolio') {
      return { ...item, children: t.projects.filters.map((category) => ({
        href: `/portfolio/?filter=${encodeURIComponent(category)}#portfolio-cases`,
        labelFa: category,
        labelEn: category,
      })) };
    }
    if (item.id === 'products') {
      return { ...item, children: [
        { href: '/products/?category=cylinder#product-catalog', labelFa: 'سیلندر', labelEn: 'Cylinder' },
        { href: '/products/?category=label#product-catalog', labelFa: 'لیبل', labelEn: 'Labels' },
        ...productCategories.map((category) => ({
          href: `/products/?category=label&subcategory=${encodeURIComponent(category.slug)}#product-catalog`,
          labelFa: category.label,
          labelEn: category.label,
        })),
      ] };
    }
    return item;
  });

  useEffect(() => {
    setMobileOpen(false);
    setOpenDesktopDropdown(null);
  }, [pathname]);

  if (pathname?.startsWith('/admin')) return null;

  const checkActive = (href: string): boolean => {
    if (href === '/') return normPath === '/';
    return normPath.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-xl border-b border-[var(--border-subtle)] shadow-[0_1px_12px_rgba(0,0,0,0.05)] transition-colors">
      <div className="shell h-20 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3 shrink-0 group">
          {t.brandLogo ? (
            <img
              src={withBasePath(t.brandLogo)}
              alt={copy.brandName}
              width={44}
              height={44}
              className="w-11 h-11 rounded-xl object-contain group-hover:scale-105 transition-transform"
            />
          ) : null}
          <div>
            <div className="font-extrabold text-base md:text-lg tracking-tight leading-tight whitespace-nowrap">
              {copy.brandName}
            </div>
            <div className="text-[11px] text-[var(--text-muted)] hidden sm:block lg:hidden xl:block whitespace-nowrap">
              {copy.brandSub}
            </div>
          </div>
        </Link>

        <nav
          aria-label={lang === 'fa' ? 'منوی اصلی' : 'Primary Navigation'}
          className={`hidden lg:flex flex-1 max-w-[760px] justify-between items-center gap-4 font-medium ${
            lang === 'en' ? 'text-[12.5px] xl:text-[13px]' : 'text-[13px] xl:text-sm'
          }`}
        >
          {navItems.map((item) => {
            const isActive = checkActive(item.href);
            return item.children?.length ? (
              <div
                key={item.id}
                className="relative py-2"
                onMouseEnter={() => setOpenDesktopDropdown(item.id)}
                onMouseLeave={() => setOpenDesktopDropdown((current) => current === item.id ? null : current)}
                onFocusCapture={() => setOpenDesktopDropdown(item.id)}
              >
                <div className="flex items-center gap-1">
                  <Link href={item.href} onClick={() => setOpenDesktopDropdown(null)} aria-current={isActive ? 'page' : undefined} className={`py-1 whitespace-nowrap shrink-0 transition-colors relative ${isActive ? "text-[var(--text-primary)] font-bold after:content-[''] after:absolute after:inset-x-0 after:-bottom-1 after:h-0.5 after:rounded-full after:bg-[var(--accent)]" : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'}`}>
                    {lang === 'fa' ? item.labelFa : item.labelEn}
                  </Link>
                  <button
                    type="button"
                    aria-label={lang === 'fa' ? `باز کردن زیرمنوی ${item.labelFa}` : `Toggle ${item.labelEn} submenu`}
                    aria-expanded={openDesktopDropdown === item.id}
                    onClick={() => setOpenDesktopDropdown((current) => current === item.id ? null : item.id)}
                    className="grid h-6 w-4 place-items-center rounded-md text-[var(--text-muted)] hover:bg-[var(--bg-ash)]"
                  >
                    <ChevronDown aria-hidden="true" className={`h-3.5 w-3.5 transition-transform ${openDesktopDropdown === item.id ? 'rotate-180' : ''}`} />
                  </button>
                </div>
                <div className={`absolute top-full start-0 z-50 min-w-56 rounded-2xl border border-[var(--border-subtle)] bg-white p-2 shadow-xl transition-all duration-150 ${openDesktopDropdown === item.id ? 'visible pointer-events-auto translate-y-0 opacity-100' : 'invisible pointer-events-none translate-y-2 opacity-0'}`}>
                  {item.children.map((child) => <Link key={child.href + child.labelFa} href={child.href} className="block rounded-xl px-4 py-2.5 text-sm text-[var(--text-primary)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent)]">{lang === 'fa' ? child.labelFa : child.labelEn}</Link>)}
                </div>
              </div>
            ) : <Link key={item.id} href={item.href} aria-current={isActive ? 'page' : undefined} className={`py-1 whitespace-nowrap shrink-0 transition-colors relative ${isActive ? "text-[var(--text-primary)] font-bold after:content-[''] after:absolute after:inset-x-0 after:-bottom-1 after:h-0.5 after:rounded-full after:bg-[var(--accent)]" : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'}`}>{lang === 'fa' ? item.labelFa : item.labelEn}</Link>;
          })}
        </nav>

        <div dir="ltr" className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={toggleLang}
            aria-label="Toggle Language"
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-full text-xs font-bold bg-[var(--bg-ash)] text-[var(--text-primary)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent)] active:scale-[0.98] transition whitespace-nowrap"
          >
            <Globe className="w-4 h-4" />
            <span>{copy.langSwitchLabel}</span>
          </button>

          <button
            type="button"
            onClick={() => openQuote()}
            className="hidden sm:inline-flex items-center justify-center gap-1.5 min-h-[44px] px-5 py-2.5 rounded-full text-xs font-bold bg-[var(--accent)] text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] active:scale-[0.98] transition shadow-sm shadow-[#AB052D]/20 whitespace-nowrap"
          >
            <span>{copy.quoteCta}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="lg:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] p-2.5 rounded-full bg-[var(--bg-ash)] text-[var(--text-primary)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent)] active:scale-[0.98] transition"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden bg-[var(--bg-surface)] border-t border-[var(--border-subtle)] px-6 py-5 space-y-2 shadow-lg"
        >
          {navItems.map((item) => {
            const isActive = checkActive(item.href);
            return <div key={item.id}>
              <div className="flex items-center gap-2">
                <Link href={item.href} onClick={() => setMobileOpen(false)} aria-current={isActive ? 'page' : undefined} className={`flex-1 block px-3 py-2.5 rounded-xl text-sm font-semibold ${isActive ? 'bg-[var(--bg-ash)] text-[var(--accent)] font-bold' : 'text-[var(--text-primary)] hover:bg-[var(--bg-ash)]/60'}`}>{lang === 'fa' ? item.fullLabelFa : item.fullLabelEn}</Link>
                {item.children?.length ? <details className="group"><summary className="grid h-10 w-10 cursor-pointer list-none place-items-center rounded-xl bg-[var(--bg-ash)]"><ChevronDown className="h-4 w-4" /></summary><div className="absolute inset-x-6 z-50 mt-1 rounded-xl border border-[var(--border-subtle)] bg-white p-2 shadow-lg">{item.children.map((child) => <Link key={child.href + child.labelFa} href={child.href} onClick={() => setMobileOpen(false)} className="block rounded-lg px-3 py-2 text-xs text-[var(--text-primary)] hover:bg-[var(--bg-ash)]">{lang === 'fa' ? child.labelFa : child.labelEn}</Link>)}</div></details> : null}
              </div>
            </div>;
          })}

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              openQuote();
            }}
            className="w-full mt-2 py-3 rounded-full text-sm font-bold bg-[var(--accent)] text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] transition"
          >
            {copy.quoteCta}
          </button>
        </div>
      )}
    </header>
  );
}
