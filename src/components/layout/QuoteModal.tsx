'use client';

import React, { useEffect, useState } from 'react';
import { TickCircle as CircleCheck, CloseSquare as X } from 'iconsax-react';
import { type LangMode, useSite } from '@/context/SiteContext';
import { BASE_PATH } from '@/lib/assets';

type FieldErrors = {
  name?: string;
  phone?: string;
  email?: string;
};

const MODAL_COPY = {
  fa: {
    title: 'تماس با ما',
    subtitle: 'فقط سه سؤال کوتاه؛ بقیه‌اش با ماست. کارشناسان آذین چاپ به‌زودی با شما تماس می‌گیرند.',
    close: 'بستن',
    nameLabel: 'نام و نام خانوادگی *',
    namePlaceholder: 'مثلاً: علی رضایی',
    phoneLabel: 'شماره تماس *',
    phonePlaceholder: '۰۹۱۲۳۴۵۶۷۸۹',
    emailLabel: 'ایمیل (اختیاری)',
    emailPlaceholder: 'name@company.com',
    messageLabel: 'توضیحات (اختیاری)',
    messagePlaceholder: 'هر توضیحی که لازم است بدانیم؛ مثلاً نوع محصول، ابعاد یا تیراژ تقریبی...',
    submit: 'ثبت و ارسال درخواست',
    successTitle: 'درخواست شما با موفقیت ثبت شد',
    successMessage: 'کارشناسان آذین چاپ به‌زودی با شما تماس می‌گیرند.',
    trackingLabel: 'کد پیگیری',
    errors: {
      requiredName: 'نام و نام خانوادگی خود را وارد کنید.',
      invalidPhone: 'شماره تماس باید حداقل ۷ رقم باشد.',
      invalidEmail: 'ایمیل باید به‌صورت name@company.com باشد.',
    },
  },
  en: {
    title: 'Contact Us',
    subtitle: 'Just a few quick details; our team at Azin Chap Alborz will get back to you shortly.',
    close: 'Close',
    nameLabel: 'Full Name *',
    namePlaceholder: 'e.g. Ali Rezaei',
    phoneLabel: 'Phone Number *',
    phonePlaceholder: '+98 912 345 6789',
    emailLabel: 'Email (optional)',
    emailPlaceholder: 'name@company.com',
    messageLabel: 'Description (optional)',
    messagePlaceholder: 'Anything we should know, such as product type, dimensions or approximate quantity...',
    submit: 'Submit Request',
    successTitle: 'Your request was submitted successfully',
    successMessage: 'Our team will contact you shortly.',
    trackingLabel: 'Tracking code',
    errors: {
      requiredName: 'Please enter your full name.',
      invalidPhone: 'Enter a valid phone number (at least 7 digits).',
      invalidEmail: 'Please enter a valid email address.',
    },
  },
} as const;

function normalizeDigits(input: string): string {
  return input
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660));
}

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
  const t = MODAL_COPY[lang];
  const { t: site } = useSite();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [trackingCode, setTrackingCode] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const productTitle =
    site.products.items.find(
      (item) => item.slug === preselectedProduct || item.title === preselectedProduct,
    )?.title ||
    preselectedProduct ||
    '';

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeQuote();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [closeQuote]);

  const validate = (): FieldErrors => {
    const next: FieldErrors = {};
    if (name.trim().length < 2) {
      next.name = t.errors.requiredName;
    }
    const normalizedPhone = normalizeDigits(phone).trim();
    const digitCount = (normalizedPhone.match(/\d/g) ?? []).length;
    if (!/^[0-9+\-\s()]{7,20}$/.test(normalizedPhone) || digitCount < 7) {
      next.phone = t.errors.invalidPhone;
    }
    const trimmedEmail = email.trim();
    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      next.email = t.errors.invalidEmail;
    }
    return next;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    setErrors({});
    setSubmitError('');
    setSubmitting(true);
    try {
      const response = await fetch(`${BASE_PATH}/api/public/inquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          phone: normalizeDigits(phone).trim(),
          email: email.trim(),
          product: productTitle,
          message: description.trim(),
          source: 'QUOTE_MODAL',
          locale: lang,
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        const statusMessage =
          response.status >= 500
            ? lang === 'fa'
              ? 'خطای سرور هنگام ثبت درخواست رخ داد. دوباره تلاش کنید.'
              : 'The server failed while saving the request. Please try again.'
            : '';
        throw new Error(
          data.error ||
            statusMessage ||
            (lang === 'fa'
              ? `ثبت درخواست انجام نشد (کد ${response.status}).`
              : `Request failed (HTTP ${response.status}).`),
        );
      }
      if (data.ok !== true || typeof data.trackingCode !== 'string' || !data.trackingCode.trim()) {
        throw new Error(
          lang === 'fa'
            ? 'درخواست در سرور ثبت نشد. دوباره تلاش کنید.'
            : 'The server did not confirm that your request was saved. Please try again.',
        );
      }
      setTrackingCode(data.trackingCode.trim());
      setSubmitted(true);
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : lang === 'fa'
            ? 'ثبت درخواست انجام نشد.'
            : 'Could not submit your request.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  const inputBase =
    'min-h-[48px] w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-ash)] px-4 py-3 text-sm text-[var(--text-primary)] outline-none transition placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:bg-[var(--bg-surface)] focus:ring-2 focus:ring-[var(--accent-border)]';

  const fieldError = (message?: string) =>
    message ? (
      <p role="alert" className="text-xs font-medium text-[var(--accent)]">
        {message}
      </p>
    ) : null;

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
        className="relative max-h-[90vh] w-full max-w-xl space-y-5 overflow-y-auto rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 text-[var(--text-primary)] shadow-[var(--shadow-card-hover)] sm:p-8"
      >
        <button
          type="button"
          onClick={closeQuote}
          aria-label={t.close}
          className="absolute end-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--bg-ash)] text-[var(--text-primary)] transition hover:bg-[var(--accent-soft)] hover:text-[var(--accent)]"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="space-y-1.5 pe-8">
          <h3 id="quote-modal-title" className="text-xl font-black">
            {t.title}
          </h3>
          <p className="text-xs leading-6 text-[var(--text-muted)] sm:text-sm">{t.subtitle}</p>
        </div>

        {submitted ? (
          <div className="space-y-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-ash)] p-6 text-center" role="status">
            <CircleCheck className="mx-auto h-14 w-14 text-[var(--accent)]" />
            <p className="text-base font-black">{t.successTitle}</p>
            <p className="text-sm leading-7 text-[var(--text-muted)]">{t.successMessage}</p>
            {trackingCode && (
              <p className="text-xs text-[var(--text-muted)]">
                {t.trackingLabel}:{' '}
                <span dir="ltr" className="font-mono font-bold text-[var(--text-primary)]">{trackingCode}</span>
              </p>
            )}
            <button
              type="button"
              onClick={closeQuote}
              autoFocus
              className="mt-2 inline-flex min-h-[44px] items-center rounded-lg bg-[var(--accent)] px-6 py-2.5 text-xs font-bold text-[var(--accent-ink)] transition hover:bg-[var(--accent-hover)]"
            >
              {t.close}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="quote-name" className="block text-xs font-semibold">
                {t.nameLabel}
              </label>
              <input
                id="quote-name"
                name="name"
                type="text"
                autoComplete="name"
                autoFocus
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                }}
                placeholder={t.namePlaceholder}
                aria-invalid={Boolean(errors.name)}
                className={`${inputBase} ${errors.name ? 'ring-1 ring-[var(--accent)]' : ''}`}
              />
              {fieldError(errors.name)}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="quote-phone" className="block text-xs font-semibold">
                {t.phoneLabel}
              </label>
              <input
                id="quote-phone"
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                dir="ltr"
                value={phone}
                onChange={(e) => {
                  setPhone(normalizeDigits(e.target.value).replace(/[^0-9+]/g, ''));
                  if (errors.phone) setErrors((p) => ({ ...p, phone: undefined }));
                }}
                placeholder={t.phonePlaceholder}
                aria-invalid={Boolean(errors.phone)}
                className={`${inputBase} ${lang === 'fa' ? 'text-end' : 'text-start'} ${errors.phone ? 'ring-1 ring-[var(--accent)]' : ''}`}
              />
              {fieldError(errors.phone)}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="quote-email" className="block text-xs font-semibold">
                {t.emailLabel}
              </label>
              <input
                id="quote-email"
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                dir="ltr"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                }}
                placeholder={t.emailPlaceholder}
                aria-invalid={Boolean(errors.email)}
                className={`${inputBase} ${lang === 'fa' ? 'text-end' : 'text-start'} ${errors.email ? 'ring-1 ring-[var(--accent)]' : ''}`}
              />
              {fieldError(errors.email)}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="quote-description" className="block text-xs font-semibold">
                {t.messageLabel}
              </label>
              <textarea
                id="quote-description"
                name="message"
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder={t.messagePlaceholder}
                className={`${inputBase} min-h-28 resize-y leading-7 ${lang === 'fa' ? 'text-end' : 'text-start'}`}
              />
            </div>

            {submitError && (
              <p role="alert" className="rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] px-4 py-3 text-xs font-semibold text-[var(--accent)]">
                {submitError}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex min-h-[48px] w-full items-center justify-center rounded-lg bg-[var(--accent)] px-6 py-3.5 text-sm font-extrabold text-[var(--accent-ink)] shadow-sm transition hover:bg-[var(--accent-hover)] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting
                ? lang === 'fa'
                  ? 'در حال ارسال…'
                  : 'Sending...'
                : t.submit}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
