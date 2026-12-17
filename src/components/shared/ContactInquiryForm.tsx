'use client';

import React, { useEffect, useState } from 'react';
import { ArrowUpLeft, ArrowUpRight, CheckCircle2, Paperclip, X } from 'lucide-react';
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
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [product, setProduct] = useState(initialProduct);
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
      const payload = {
        name,
        phone,
        email,
        product,
        message,
        source: extended ? 'CONTACT_PAGE' : 'HOME_CONTACT',
        locale: lang,
      };
      const form = new FormData();
      form.append('payload', JSON.stringify(payload));
      if (artworkFile) form.append('attachments', artworkFile);
      const response = await fetch(`${BASE_PATH}/api/public/inquiries`, {
        method: 'POST',
        body: form,
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        const statusMessage = response.status === 413
          ? (lang === 'fa' ? 'حجم فایل ارسالی بیش از حد مجاز است.' : 'The uploaded file exceeds the allowed request size.')
          : response.status === 415
            ? (lang === 'fa' ? 'فرمت فایل پشتیبانی نمی‌شود.' : 'This file format is not supported.')
            : response.status >= 500
              ? (lang === 'fa' ? 'خطای سرور هنگام ثبت درخواست رخ داد.' : 'The server failed while saving the request.')
              : '';
        throw new Error(data.error || statusMessage || (lang === 'fa' ? `ثبت درخواست انجام نشد (کد ${response.status}).` : `Request failed (HTTP ${response.status}).`));
      }
      if (data.ok !== true || typeof data.trackingCode !== 'string' || !data.trackingCode.trim()) {
        throw new Error(lang === 'fa' ? 'درخواست در سرور ثبت نشد. لطفاً دوباره تلاش کنید.' : 'The server did not confirm that your request was saved. Please try again.');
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
              setPhone(normalizeDigits(e.target.value).replace(/[^0-9+]/g, ''));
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
            <select id="inq-product" name="product" value={product} onChange={(e) => setProduct(e.target.value)} className={inputBase}>
              <option value="">{t.productPlaceholder}</option>
              {site.products.items.map((item) => <option key={item.slug} value={item.title}>{item.title}</option>)}
            </select>
          </div>
        )}
      </div>

      {extended && (
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label htmlFor="inq-product-ext" className="block text-xs font-semibold text-[var(--text-primary)]">
              {t.productLabel}
            </label>
            <select id="inq-product-ext" name="product" value={product} onChange={(e) => setProduct(e.target.value)} className={inputBase}>
              <option value="">{t.productPlaceholder}</option>
              {site.products.items.map((item) => <option key={item.slug} value={item.title}>{item.title}</option>)}
            </select>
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
              accept="application/pdf,image/jpeg,image/png,image/webp,image/avif"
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
                {lang === 'fa' ? 'اختیاری — PDF یا تصویر، حداکثر ۵ مگابایت' : 'Optional — PDF, JPG, PNG'}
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
