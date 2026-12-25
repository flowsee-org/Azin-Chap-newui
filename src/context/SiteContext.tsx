'use client';

import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { type SiteDataDictionary, siteData } from '@/data/siteData';
import { BASE_PATH } from '@/lib/assets';

export type LangMode = 'fa' | 'en';

export type SiteContentOverrides = Partial<Record<LangMode, Record<string, unknown>>>;

export interface SiteContentValue {
  lang: LangMode;
  toggleLang: () => void;
  dir: 'rtl' | 'ltr';
  quoteOpen: boolean;
  openQuote: (productName?: string) => void;
  closeQuote: () => void;
  preselectedProduct: string;
  /** Fully merged site content for the active language (static defaults + CMS overrides). */
  t: SiteDataDictionary;
  /** Raw CMS overrides as stored in the database. */
  siteContent: SiteContentOverrides;
  /** Re-fetch the CMS content (used after admin edits). */
  refreshSiteContent: () => Promise<void>;
  buttonUrl: (key: string, fallback: string) => string;
  /** True after the first CMS request has resolved, preventing stale default hero images from flashing. */
  siteContentReady: boolean;
}

const SiteContext = createContext<SiteContentValue | undefined>(undefined);

const LANG_STORAGE_KEY = 'azin_lang';
const SITE_CONTENT_ENDPOINT = `${BASE_PATH}/api/public/site-content`;
const CMS_POLL_INTERVAL = 20000; // 20 seconds

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function normalizePhoneNumbers(value: unknown): unknown {
  if (typeof value === 'string') {
    return value
      .replace(/۰۲۱[-–\s]?۶۶۰۱۶۹۴۴/g, '۰۲۱۶۶۰۱۶۹۴۴')
      .replace(/021[-–\s]?66016944/g, '02166016944');
  }
  if (Array.isArray(value)) return value.map(normalizePhoneNumbers);
  if (isPlainObject(value)) {
    return Object.fromEntries(Object.entries(value).map(([key, child]) => [key, normalizePhoneNumbers(child)]));
  }
  return value;
}

/**
 * Eyebrow labels above section titles (e.g. "CORE VALUES // ...") were
 * retired site-wide. CMS/DB snapshots can still carry old eyebrow values,
 * so every *eyebrow field is forced empty on the merged dictionary.
 */
function stripEyebrows(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(stripEyebrows);
  if (isPlainObject(value)) {
    return Object.fromEntries(
      Object.entries(value).map(([key, child]) => [
        key,
        key.toLowerCase().includes('eyebrow') ? '' : stripEyebrows(child),
      ]),
    );
  }
  return value;
}

function mergeDeep(base: unknown, override: unknown): unknown {
  if (override === undefined || override === null) return base;
  if (Array.isArray(override)) {
    if (Array.isArray(base)) {
      return override.map((item, index) => (index < base.length ? mergeDeep(base[index], item) : item));
    }
    return override;
  }
  if (isPlainObject(override)) {
    const result: Record<string, unknown> = isPlainObject(base) ? { ...base } : {};
    for (const key of Object.keys(override)) {
      result[key] = mergeDeep(result[key], override[key]);
    }
    return result;
  }
  return override;
}

export function SiteProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<LangMode>('fa');
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [preselectedProduct, setPreselectedProduct] = useState('');
  const [siteContent, setSiteContent] = useState<SiteContentOverrides>({});
  const [lastUpdatedAt, setLastUpdatedAt] = useState<string | null>(null);
  const [siteContentReady, setSiteContentReady] = useState(false);
  const pollIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const dir: 'rtl' | 'ltr' = lang === 'fa' ? 'rtl' : 'ltr';

  const refreshSiteContent = useCallback(async () => {
    try {
      const response = await fetch(SITE_CONTENT_ENDPOINT, { cache: 'no-store' });
      if (!response.ok) return;
      const payload = await response.json();
      if (payload && typeof payload.content === 'object' && payload.content !== null) {
        const newUpdatedAt = payload.updatedAt ?? null;
        const nextContent = normalizePhoneNumbers(payload.content) as SiteContentOverrides;
        // Compare the actual payload as well as the timestamp: database timestamp precision
        // must never prevent a successful CMS edit from reaching the public UI.
        setLastUpdatedAt(newUpdatedAt);
        setSiteContent((current) => (
          JSON.stringify(current) === JSON.stringify(nextContent) ? current : nextContent
        ));
      }
    } catch {
      // Static defaults remain in place if the CMS endpoint is unavailable.
    } finally {
      setSiteContentReady(true);
    }
  }, []);

  // Initial load + cross-tab + visibility re-fetch
  useEffect(() => {
    void refreshSiteContent();

    const handleStorage = (e: StorageEvent) => {
      if (e.key === 'azin_site_content_updated' || e.key === 'azin_lang') {
        void refreshSiteContent();
      }
    };
    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        void refreshSiteContent();
      }
    };
    window.addEventListener('storage', handleStorage);
    document.addEventListener('visibilitychange', handleVisibility);

    // Poll for CMS changes so admin saves appear on public site without refresh
    pollIntervalRef.current = setInterval(() => {
      void refreshSiteContent();
    }, CMS_POLL_INTERVAL);

    return () => {
      window.removeEventListener('storage', handleStorage);
      document.removeEventListener('visibilitychange', handleVisibility);
      if (pollIntervalRef.current) {
        clearInterval(pollIntervalRef.current);
        pollIntervalRef.current = null;
      }
    };
  }, [refreshSiteContent]);

  // Also poll when lang changes (in case overrides differ per language)
  useEffect(() => {
    void refreshSiteContent();
  }, [lang, refreshSiteContent]);

  useEffect(() => {
    try {
      const storedLang = window.localStorage.getItem(LANG_STORAGE_KEY);
      if (storedLang === 'fa' || storedLang === 'en') {
        setLang(storedLang);
      }
    } catch {
      // Ignore storage read errors
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    document.body.className = `${
      lang === 'fa' ? 'font-fa' : 'font-en'
    } antialiased bg-[var(--bg-main)] text-[var(--text-primary)] selection:bg-[var(--accent)] selection:text-[var(--accent-ink)]`;
  }, [lang, dir]);

  const toggleLang = useCallback(() => {
    setLang((prev) => {
      const next: LangMode = prev === 'fa' ? 'en' : 'fa';
      try {
        window.localStorage.setItem(LANG_STORAGE_KEY, next);
      } catch {
        // Ignore storage write errors
      }
      return next;
    });
  }, []);

  const openQuote = useCallback((productName?: string) => {
    const configuredLink = (siteContent[lang] as Record<string, unknown> | undefined)?.quoteCtaLink;
    if (typeof configuredLink === 'string' && configuredLink.trim() && configuredLink !== 'modal') {
      window.location.assign(configuredLink.trim());
      return;
    }
    setPreselectedProduct(productName ?? '');
    setQuoteOpen(true);
  }, [siteContent, lang]);

  const buttonUrl = useCallback((key: string, fallback: string) => {
    const overrides = siteContent[lang] as Record<string, any> | undefined;
    const configured = overrides?.buttonLinks?.[key];
    return typeof configured === 'string' && configured.trim() ? configured.trim() : fallback;
  }, [siteContent, lang]);

  const closeQuote = useCallback(() => {
    setQuoteOpen(false);
  }, []);

  const t = useMemo(() => {
    const overrides = siteContent[lang];
    const active = (overrides ? mergeDeep(siteData[lang], overrides) : siteData[lang]) as SiteDataDictionary;

    // Persian CMS media is the shared source of truth for hero galleries in both locales.
    // Keep English copy independent while using the Persian hero images and image order.
    if (lang === 'en') {
      const persianOverrides = siteContent.fa;
      const persian = (persianOverrides ? mergeDeep(siteData.fa, persianOverrides) : siteData.fa) as SiteDataDictionary;
      const mediaSections = ['hero', 'about', 'capabilities', 'products', 'projects', 'blog', 'certificates', 'contact'] as const;
      (active as unknown as Record<string, unknown>).brandLogo = persian.brandLogo;
      for (const section of mediaSections) {
        const source = persian[section] as unknown as Record<string, unknown>;
        const target = active[section] as unknown as Record<string, unknown>;
        const media: Record<string, unknown> = {};
        for (const key of ['image', 'images', 'heroImage', 'heroImages']) {
          if (source[key] !== undefined && source[key] !== null) media[key] = source[key];
        }
        (active as unknown as Record<string, unknown>)[section] = { ...target, ...media };
      }
    }

    return stripEyebrows(active) as SiteDataDictionary;
  }, [lang, siteContent]);

  return (
    <SiteContext.Provider
      value={{
        lang,
        toggleLang,
        dir,
        quoteOpen,
        openQuote,
        closeQuote,
        preselectedProduct,
        t,
        siteContent,
        refreshSiteContent,
        buttonUrl,
        siteContentReady,
      }}
    >
      {children}
    </SiteContext.Provider>
  );
}

export function useSite(): SiteContentValue {
  const ctx = useContext(SiteContext);
  if (!ctx) {
    throw new Error('useSite must be used within a SiteProvider');
  }
  return ctx;
}
