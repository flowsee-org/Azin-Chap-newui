'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

export type LangMode = 'fa' | 'en';

export interface SiteContextValue {
  lang: LangMode;
  toggleLang: () => void;
  dir: 'rtl' | 'ltr';
  quoteOpen: boolean;
  openQuote: (productName?: string) => void;
  closeQuote: () => void;
  preselectedProduct: string;
}

const SiteContext = createContext<SiteContextValue | undefined>(undefined);

const LANG_STORAGE_KEY = 'azin_lang';

export function SiteProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<LangMode>('fa');
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [preselectedProduct, setPreselectedProduct] = useState('');

  const dir: 'rtl' | 'ltr' = lang === 'fa' ? 'rtl' : 'ltr';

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
    } antialiased bg-[var(--bg-main)] text-[var(--text-primary)] selection:bg-[#AB052D] selection:text-white`;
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
    setPreselectedProduct(productName ?? '');
    setQuoteOpen(true);
  }, []);

  const closeQuote = useCallback(() => {
    setQuoteOpen(false);
  }, []);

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
      }}
    >
      {children}
    </SiteContext.Provider>
  );
}

export function useSite(): SiteContextValue {
  const ctx = useContext(SiteContext);
  if (!ctx) {
    throw new Error('useSite must be used within a SiteProvider');
  }
  return ctx;
}
