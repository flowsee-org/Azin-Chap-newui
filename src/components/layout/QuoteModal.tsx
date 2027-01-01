'use client';

import React, { useEffect } from 'react';
import { CloseSquare as X } from 'iconsax-react';
import { type LangMode, useSite } from '@/context/SiteContext';
import { ContactInquiryForm } from '@/components/shared/ContactInquiryForm';

const MODAL_COPY: Record<
  LangMode,
  { title: string; subtitle: string; close: string }
> = {
  fa: {
    title: 'درخواست استعلام قیمت',
    subtitle: 'مشخصات درخواست خود را ثبت کنید؛ کارشناسان آذین چاپ البرز در اولین فرصت با شما تماس می‌گیرند.',
    close: 'بستن',
  },
  en: {
    title: 'Request a Quote',
    subtitle: 'Share a few details and the Azin Chap Alborz team will contact you shortly.',
    close: 'Close',
  },
};

interface QuoteModalDialogProps {
  closeQuote: () => void;
  preselectedProduct: string;
  lang: LangMode;
}

export function QuoteModal() {
  const { quoteOpen, closeQuote, preselectedProduct, lang } = useSite();

  if (!quoteOpen) return null;

  return (
    <QuoteModalDialog
      key={preselectedProduct}
      closeQuote={closeQuote}
      preselectedProduct={preselectedProduct}
      lang={lang}
    />
  );
}

function QuoteModalDialog({
  closeQuote,
  preselectedProduct,
  lang,
}: QuoteModalDialogProps) {
  const copy = MODAL_COPY[lang];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeQuote();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [closeQuote]);

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) closeQuote();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(var(--overlay-rgb)/0.65)] p-4 backdrop-blur-sm"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="quote-modal-title"
        className="ds-card ds-card--panel relative max-h-[90vh] w-full max-w-xl space-y-5 overflow-y-auto p-6 text-[var(--text-primary)] shadow-[var(--shadow-card-hover)] sm:p-8"
      >
        <button
          type="button"
          onClick={closeQuote}
          aria-label={copy.close}
          className="ds-icon-btn absolute end-4 top-4"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="space-y-1.5 pe-10">
          <h3 id="quote-modal-title" className="text-xl font-black">
            {copy.title}
          </h3>
          <p className="text-xs leading-6 text-[var(--text-muted)] sm:text-sm">{copy.subtitle}</p>
        </div>

        <ContactInquiryForm initialProduct={preselectedProduct} source="QUOTE_MODAL" />
      </div>
    </div>
  );
}
