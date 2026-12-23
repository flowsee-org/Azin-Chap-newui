'use client';

import React, { useState } from 'react';
import {
  ArrowLeft2 as ArrowUpLeft,
  ArrowRight2 as ArrowUpRight,
  TickCircle as CheckCircle2,
} from 'iconsax-react';
import { useSite } from '@/context/SiteContext';
import { BASE_PATH } from '@/lib/assets';

type InquiryErrors = {
  name?: string;
  phone?: string;
  email?: string;
};

function normalizeDigits(input: string): string {
  return input
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660));
}

export interface ContactInquiryFormProps {
  /** Product slug/title the user arrived from; sent with the request, not shown as a field. */
  initialProduct?: string;
  /** Kept for backwards compatibility; the simple form is the same everywhere now. */
  extended?: boolean;
}

export function ContactInquiryForm({
  initialProduct = '',
}: ContactInquiryFormProps) {
  const { lang, dir, t: site } = useSite();
  const t = site.contact;
  const isRtl = dir === 'rtl';

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [trackingCode, setTrackingCode] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const productTitle =
    site.products.items.find(
      (item) => item.slug === initialProduct || item.title === initialProduct,
    )?.title ||
    initialProduct ||
    '';

  const validate = (): InquiryErrors => {
    const next: InquiryErrors = {};
    if (name.trim().length < 2) {
      next.name = t.errors.name;
    }
    const normalizedPhone = normalizeDigits(phone).trim();
    const digitsCount = (normalizedPhone.match(/\d/g) ?? []).length;
    if (!/^[0-9+\-\s()]{7,20}$/.test(normalizedPhone) || digitsCount < 7) {
      next.phone = t.errors.phone;
    }
    const trimmedEmail = email.trim();
    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      next.email = t.errors.email;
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
          message: message.trim(),
          source: 'CONTACT_PAGE',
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

  const resetForm = () => {
    setName('');
    setPhone('');
    setEmail('');
    setMessage('');
    setErrors({});
    setSubmitError('');
    setTrackingCode('');
    setSubmitted(false);
  };

  const inputBase =
    'min-h-[48px] w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-ash)] px-4 py-3.5 text-sm text-[var(--text-primary)] outline-none transition placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:bg-[var(--bg-surface)] focus:ring-2 focus:ring-[var(--accent-border)]';

  const fieldError = (message?: string) =>
    message ? (
      <p role="alert" className="text-xs text-[var(--accent)] font-medium">
        {message}
      </p>
    ) : null;

  if (submitted) {
    return (
      <div className="space-y-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-ash)] p-8 text-center" role="status">
        <CheckCircle2 className="mx-auto h-14 w-14 text-[var(--accent)]" />
        <p className="text-base font-black text-[var(--text-primary)]">
          {lang === 'fa' ? 'درخواست شما با موفقیت ثبت شد' : 'Your request was submitted successfully'}
        </p>
        <p className="text-sm leading-7 text-[var(--text-muted)]">{t.successMessage}</p>
        {trackingCode && (
          <p className="text-xs text-[var(--text-muted)]">
            {lang === 'fa' ? 'کد پیگیری: ' : 'Tracking code: '}
            <span dir="ltr" className="font-mono font-bold text-[var(--text-primary)]">{trackingCode}</span>
          </p>
        )}
        <button
          type="button"
          onClick={resetForm}
          className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-6 py-2.5 text-xs font-bold text-[var(--text-primary)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
        >
          {lang === 'fa' ? 'ثبت درخواست جدید' : 'Submit another request'}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex h-full flex-col justify-between gap-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label htmlFor="inq-name" className="block text-xs font-semibold text-[var(--text-primary)]">
            {t.nameLabel}
          </label>
          <input
            id="inq-name"
            name="name"
            type="text"
            autoComplete="name"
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
          <label htmlFor="inq-phone" className="block text-xs font-semibold text-[var(--text-primary)]">
            {t.phoneInputLabel}
          </label>
          <input
            id="inq-phone"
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
            className={`${inputBase} ${isRtl ? 'text-end' : 'text-start'} ${
              errors.phone ? 'ring-1 ring-[var(--accent)]' : ''
            }`}
          />
          {fieldError(errors.phone)}
        </div>

        <div className="space-y-1.5 sm:col-span-2">
          <label htmlFor="inq-email" className="block text-xs font-semibold text-[var(--text-primary)]">
            {t.emailInputLabel}
          </label>
          <input
            id="inq-email"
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
            className={`${inputBase} ${isRtl ? 'text-end' : 'text-start'} ${errors.email ? 'ring-1 ring-[var(--accent)]' : ''}`}
          />
          {fieldError(errors.email)}
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="inq-message" className="block text-xs font-semibold text-[var(--text-primary)]">
          {lang === 'fa' ? 'توضیحات (اختیاری)' : 'Description (optional)'}
        </label>
        <textarea
          id="inq-message"
          name="message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={t.messagePlaceholder}
          className={inputBase}
        />
      </div>

      {submitError && (
        <p role="alert" className="rounded-2xl border border-[var(--accent-border)] bg-[var(--accent-soft)] px-4 py-3 text-xs font-semibold text-[var(--accent)]">
          {submitError}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className={`inline-flex items-center justify-center gap-2 px-8 py-4 rounded-sm text-sm font-bold bg-[var(--accent)] text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] transition min-h-[44px] disabled:cursor-not-allowed disabled:opacity-60 ${
          isRtl ? 'ms-auto' : 'me-auto'
        }`}
      >
        <span>
          {submitting
            ? lang === 'fa'
              ? 'در حال ارسال…'
              : 'Sending...'
            : t.submitButton}
        </span>
        {isRtl ? <ArrowUpLeft className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
      </button>
    </form>
  );
}
