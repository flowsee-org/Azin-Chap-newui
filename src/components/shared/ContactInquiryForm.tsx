'use client';

import React, { useEffect, useState } from 'react';
import { ArrowUpLeft, ArrowUpRight, CheckCircle2, Paperclip, X } from 'lucide-react';
import { useSite } from '@/context/SiteContext';

type InquiryErrors = {
  name?: string;
  company?: string;
  phone?: string;
  email?: string;
};

function normalizeDigits(input: string): string {
  return input
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660));
}

export interface ContactInquiryFormProps {
  initialProduct?: string;
  extended?: boolean;
}

export function ContactInquiryForm({
  initialProduct = '',
  extended = false,
}: ContactInquiryFormProps) {
  const { lang, dir, t: site } = useSite();
  const t = site.contact;
  const isRtl = dir === 'rtl';

  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [product, setProduct] = useState(initialProduct);
  const [quantity, setQuantity] = useState('');
  const [message, setMessage] = useState('');
  const [artworkFile, setArtworkFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    if (initialProduct) {
      setProduct(initialProduct);
    }
  }, [initialProduct]);

  const validate = (): InquiryErrors => {
    const next: InquiryErrors = {};
    if (name.trim().length < 2) {
      next.name = t.errors.name;
    }
    if (company.trim().length < 2) {
      next.company = t.errors.company;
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
      const composedMessage = artworkFile
        ? `${message}\n\n[${lang === 'fa' ? 'فایل ضمیمه' : 'Attached file'}: ${artworkFile.name}]`
        : message;
      const response = await fetch('/azinchapui/api/public/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          company,
          phone,
          email,
          product,
          quantity,
          message: composedMessage,
          source: extended ? 'CONTACT_PAGE' : 'HOME_CONTACT',
          locale: lang,
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(
          data.error ||
            (lang === 'fa'
              ? 'ثبت درخواست انجام نشد. لطفاً دوباره تلاش کنید.'
              : 'Could not submit your request. Please try again.'),
        );
      }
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
    'w-full rounded-2xl bg-[var(--bg-ash)] px-4 py-3.5 text-sm outline-none focus:ring-2 focus:ring-[var(--accent)] transition';

  if (submitted) {
    return (
      <div className="rounded-2xl bg-[var(--bg-ash)] p-8 text-center space-y-3" role="status">
        <CheckCircle2 className="w-10 h-10 text-[var(--accent)] mx-auto" />
        <p className="font-bold text-[var(--text-primary)]">{t.successMessage}</p>
        {product && <p className="text-xs font-mono text-[var(--text-muted)]">{product}</p>}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex h-full flex-col justify-between gap-5">
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="inq-name" className="block text-xs font-semibold text-[var(--text-primary)]">
            {t.nameLabel}
          </label>
          <input
            id="inq-name"
            name="name"
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
            }}
            placeholder={t.namePlaceholder}
            aria-invalid={Boolean(errors.name)}
            className={`${inputBase} ${errors.name ? 'ring-1 ring-[#AB052D]' : ''}`}
          />
          {errors.name && (
            <p role="alert" className="text-xs text-[#AB052D] font-medium">
              {errors.name}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="inq-company" className="block text-xs font-semibold text-[var(--text-primary)]">
            {t.companyLabel}
          </label>
          <input
            id="inq-company"
            name="company"
            type="text"
            value={company}
            onChange={(e) => {
              setCompany(e.target.value);
              if (errors.company) setErrors((p) => ({ ...p, company: undefined }));
            }}
            placeholder={t.companyPlaceholder}
            aria-invalid={Boolean(errors.company)}
            className={`${inputBase} ${errors.company ? 'ring-1 ring-[#AB052D]' : ''}`}
          />
          {errors.company && (
            <p role="alert" className="text-xs text-[#AB052D] font-medium">
              {errors.company}
            </p>
          )}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="inq-phone" className="block text-xs font-semibold text-[var(--text-primary)]">
            {t.phoneInputLabel}
          </label>
          <input
            id="inq-phone"
            name="phone"
            type="tel"
            dir="ltr"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              if (errors.phone) setErrors((p) => ({ ...p, phone: undefined }));
            }}
            placeholder={t.phonePlaceholder}
            aria-invalid={Boolean(errors.phone)}
            className={`${inputBase} ${isRtl ? 'text-right' : 'text-left'} ${
              errors.phone ? 'ring-1 ring-[#AB052D]' : ''
            }`}
          />
          {errors.phone && (
            <p role="alert" className="text-xs text-[#AB052D] font-medium">
              {errors.phone}
            </p>
          )}
        </div>

        {extended ? (
          <div className="space-y-1.5">
            <label htmlFor="inq-email" className="block text-xs font-semibold text-[var(--text-primary)]">
              {t.emailInputLabel}
            </label>
            <input
              id="inq-email"
              name="email"
              type="email"
              dir="ltr"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
              }}
              placeholder={t.emailPlaceholder}
              aria-invalid={Boolean(errors.email)}
              className={`${inputBase} ${isRtl ? 'text-right' : 'text-left'} ${errors.email ? 'ring-1 ring-[#AB052D]' : ''}`}
            />
            {errors.email && (
              <p role="alert" className="text-xs text-[#AB052D] font-medium">
                {errors.email}
              </p>
            )}
          </div>
        ) : (
          <div className="space-y-1.5">
            <label htmlFor="inq-product" className="block text-xs font-semibold text-[var(--text-primary)]">
              {t.productLabel}
            </label>
            <input
              id="inq-product"
              name="product"
              type="text"
              value={product}
              onChange={(e) => setProduct(e.target.value)}
              placeholder={t.productPlaceholder}
              className={inputBase}
            />
          </div>
        )}
      </div>

      {extended && (
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label htmlFor="inq-product-ext" className="block text-xs font-semibold text-[var(--text-primary)]">
              {t.productLabel}
            </label>
            <input
              id="inq-product-ext"
              name="product"
              type="text"
              value={product}
              onChange={(e) => setProduct(e.target.value)}
              placeholder={t.productPlaceholder}
              className={inputBase}
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="inq-quantity" className="block text-xs font-semibold text-[var(--text-primary)]">
              {t.quantityLabel}
            </label>
            <input
              id="inq-quantity"
              name="quantity"
              type="text"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              placeholder={t.quantityPlaceholder}
              className={inputBase}
            />
          </div>
        </div>
      )}

      {extended && (
        <div className="space-y-1.5">
          <label htmlFor="inq-artwork" className="block text-xs font-semibold text-[var(--text-primary)]">
            {lang === 'fa' ? 'آپلود فایل طرح یا نمونه (PDF یا تصویر)' : 'Upload Artwork / Sample File (PDF or Image)'}
          </label>
          <div className="flex flex-wrap items-center gap-3 rounded-2xl bg-[var(--bg-ash)] px-4 py-3 border border-dashed border-[var(--border-subtle)]">
            <label
              htmlFor="inq-artwork"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-subtle)] hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer transition min-h-[36px]"
            >
              <Paperclip className="w-3.5 h-3.5 text-[var(--accent)]" />
              <span>{lang === 'fa' ? 'انتخاب فایل (PDF / PNG / JPG)' : 'Choose File (PDF / PNG / JPG)'}</span>
            </label>
            <input
              id="inq-artwork"
              name="artwork"
              type="file"
              accept=".pdf,image/*"
              onChange={(e) => setArtworkFile(e.target.files?.[0] ?? null)}
              className="sr-only"
            />
            {artworkFile ? (
              <div className="inline-flex items-center gap-2 text-xs font-mono text-[var(--text-primary)] bg-[var(--bg-surface)] px-3 py-1.5 rounded-full">
                <span className="truncate max-w-[200px]">{artworkFile.name}</span>
                <button
                  type="button"
                  onClick={() => setArtworkFile(null)}
                  aria-label={lang === 'fa' ? 'حذف فایل' : 'Remove file'}
                  className="text-[var(--text-muted)] hover:text-[var(--accent)]"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <span className="text-xs text-[var(--text-muted)]">
                {lang === 'fa' ? 'اختیاری — حداکثر ۲۰ مگابایت' : 'Optional — PDF, JPG, PNG'}
              </span>
            )}
          </div>
        </div>
      )}

      <div className="space-y-1.5">
        <label htmlFor="inq-message" className="block text-xs font-semibold text-[var(--text-primary)]">
          {t.messageLabel}
        </label>
        <textarea
          id="inq-message"
          name="message"
          rows={extended ? 4 : 4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={t.messagePlaceholder}
          className={inputBase}
        />
      </div>

      {submitError && (
        <p role="alert" className="rounded-2xl bg-[#AB052D]/10 px-4 py-3 text-xs font-semibold text-[#AB052D]">
          {submitError}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className={`inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-sm font-bold bg-[var(--accent)] text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] transition min-h-[44px] disabled:cursor-not-allowed disabled:opacity-60 ${
          isRtl ? 'ms-auto' : 'me-auto'
        }`}
      >
        <span>
          {submitting
            ? lang === 'fa'
              ? 'در حال ارسال...'
              : 'Sending...'
            : t.submitButton}
        </span>
        {isRtl ? <ArrowUpLeft className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
      </button>
    </form>
  );
}
