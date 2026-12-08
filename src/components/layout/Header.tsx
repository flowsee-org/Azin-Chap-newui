'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Globe, Menu, X } from 'lucide-react';
import { useSite } from '@/context/SiteContext';
import { NAV_ITEMS } from '@/data/navigation';
import { withBasePath } from '@/lib/assets';

function normalizePath(path: string | null): string {
  if (!path || path === '/') return '/';
  return path.endsWith('/') ? path : `${path}/`;
}

export function Header() {
  const { lang, toggleLang, openQuote, t } = useSite();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const copy = { brandName: t.brandName, brandSub: t.brandSub, langSwitchLabel: t.langSwitchLabel, quoteCta: t.quoteCta };
  const normPath = normalizePath(pathname);

  useEffect(() => {
    setMobileOpen(false);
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
          <img
            src={withBasePath(t.brandLogo)}
            alt={copy.brandName}
            width={44}
            height={44}
            className="w-11 h-11 rounded-xl object-contain group-hover:scale-105 transition-transform"
          />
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
          className={`hidden lg:flex items-center gap-3 xl:gap-4 font-medium ${
            lang === 'en' ? 'text-[12.5px] xl:text-[13px]' : 'text-[13px] xl:text-sm'
          }`}
        >
          {NAV_ITEMS.map((item) => {
            const isActive = checkActive(item.href);
            return (
              <Link
                key={item.id}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={`py-1 whitespace-nowrap shrink-0 transition-colors relative ${
                  isActive
                    ? "text-[var(--text-primary)] font-bold after:content-[''] after:absolute after:inset-x-0 after:-bottom-1 after:h-0.5 after:rounded-full after:bg-[var(--accent)]"
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                {lang === 'fa' ? item.labelFa : item.labelEn}
              </Link>
            );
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
          {NAV_ITEMS.map((item) => {
            const isActive = checkActive(item.href);
            return (
              <Link
                key={item.id}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                aria-current={isActive ? 'page' : undefined}
                className={`block px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-[var(--bg-ash)] text-[var(--accent)] font-bold'
                    : 'text-[var(--text-primary)] hover:bg-[var(--bg-ash)]/60'
                }`}
              >
                {lang === 'fa' ? item.fullLabelFa : item.fullLabelEn}
              </Link>
            );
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
