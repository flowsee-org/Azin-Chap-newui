'use client';

import React, { useEffect, useState } from 'react';
import {
  ArrowLeft2 as ArrowUpLeft,
  ArrowRight2 as ArrowUpRight,
  TickCircle as CheckCircle2,
  Paperclip,
  CloseSquare as X,
} from 'iconsax-react';
import { useSite } from '@/context/SiteContext';
import { BASE_PATH } from '@/lib/assets';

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
  const [quantity, setQuantity] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [product, setProduct] = useState(initialProduct);
  const [message, setMessage] = useState('');
  const [artworkFiles, setArtworkFiles] = useState<File[]>([]);
  const [availableProducts, setAvailableProducts] = useState<Array<{ slug: string; title: string }>>([]);
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    if (initialProduct) setProduct(initialProduct);
  }, [initialProduct]);

  useEffect(() => {
    let cancelled = false;
    fetch(`${BASE_PATH}/api/public/content?type=products`, { cache: 'no-store' })
      .then(async (response) => {
        if (!response.ok) throw new Error('Products could not be loaded');
        return response.json();
      })
      .then((payload) => {
        if (cancelled) return;
        const items = (Array.isArray(payload.items) ? payload.items : []).map((item: any) => ({
          slug: String(item.slug || ''),
          title: typeof item.title === 'object' ? String(item.title?.[lang] || item.title?.fa || '') : String(item.title || ''),
        })).filter((item: { slug: string; title: string }) => item.slug && item.title);
        setAvailableProducts(items);
        if (initialProduct) {
          const match = items.find((item: { slug: string; title: string }) => item.slug === initialProduct || item.title === initialProduct);
          if (match) setProduct(match.slug);
        }
      })
      .catch(() => { if (!cancelled) setAvailableProducts([]); });
    return () => { cancelled = true; };
  }, [lang, initialProduct]);

  const validate = (): InquiryErrors => {
    const next: InquiryErrors = {};
    if (name.trim().length < 2) {
      next.name = t.errors.name;
    }
    if (extended && company.trim().length < 2) {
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
      const payload = {
        name,
        company,
        quantity,
        phone,
        email,
        product:
          site.products.items.find((item) => item.slug === product)?.title ||
          availableProducts.find((item) => item.slug === product)?.title ||
          product,
        message,
        source: extended ? 'CONTACT_PAGE' : 'HOME_CONTACT',
        locale: lang,
      };
      const form = new FormData();
      form.append('payload', JSON.stringify(payload));
      artworkFiles.forEach((file) => form.append('attachments', file));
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
              ? (lang === 'fa' ? 'خطای سرور هنگام ثبت درخواست رخ داد. دوباره تلاش کنید.' : 'The server failed while saving the request. Please try again.')
              : '';
        throw new Error(data.error || statusMessage || (lang === 'fa' ? `ثبت درخواست انجام نشد (کد ${response.status}).` : `Request failed (HTTP ${response.status}).`));
      }
      if (data.ok !== true || typeof data.trackingCode !== 'string' || !data.trackingCode.trim()) {
        throw new Error(lang === 'fa' ? 'درخواست در سرور ثبت نشد. دوباره تلاش کنید.' : 'The server did not confirm that your request was saved. Please try again.');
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
    'min-h-[48px] w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-ash)] px-4 py-3.5 text-sm text-[var(--text-primary)] outline-none transition placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:bg-[var(--bg-surface)] focus:ring-2 focus:ring-[var(--accent-border)]';

  if (submitted) {
    return (
      <div className="space-y-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-ash)] p-8 text-center" role="status">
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
            className={`${inputBase} ${errors.name ? 'ring-1 ring-[var(--accent)]' : ''}`}
          />
          {errors.name && (
            <p role="alert" className="text-xs text-[var(--accent)] font-medium">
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
            className={`${inputBase} ${isRtl ? 'text-end' : 'text-start'} ${
              errors.phone ? 'ring-1 ring-[var(--accent)]' : ''
            }`}
          />
          {errors.phone && (
            <p role="alert" className="text-xs text-[var(--accent)] font-medium">
              {errors.phone}
            </p>
          )}
        </div>

        {extended && (
          <div className="space-y-1.5">
            <label htmlFor="inq-company" className="block text-xs font-semibold text-[var(--text-primary)]">{t.companyLabel}</label>
            <input id="inq-company" name="company" type="text" value={company} onChange={(e) => { setCompany(e.target.value); if (errors.company) setErrors((p) => ({ ...p, company: undefined })); }} placeholder={t.companyPlaceholder} aria-invalid={Boolean(errors.company)} className={`${inputBase} ${errors.company ? 'ring-1 ring-[var(--accent)]' : ''}`} />
            {errors.company && <p role="alert" className="text-xs text-[var(--accent)] font-medium">{errors.company}</p>}
          </div>
        )}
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
              className={`${inputBase} ${isRtl ? 'text-end' : 'text-start'} ${errors.email ? 'ring-1 ring-[var(--accent)]' : ''}`}
            />
            {errors.email && (
              <p role="alert" className="text-xs text-[var(--accent)] font-medium">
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
              {availableProducts.map((item) => <option key={item.slug} value={item.slug}>{item.title}</option>)}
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
              {site.products.items.map((item) => <option key={item.slug} value={item.slug}>{item.title}</option>)}
            </select>
          </div>
        </div>
      )}

      {extended && (
        <div className="space-y-1.5">
          <label htmlFor="inq-quantity" className="block text-xs font-semibold text-[var(--text-primary)]">{t.quantityLabel}</label>
          <input id="inq-quantity" name="quantity" type="text" value={quantity} onChange={(e) => setQuantity(e.target.value)} placeholder={t.quantityPlaceholder} className={inputBase} />
        </div>
      )}

      {extended && (
        <div className="space-y-1.5">
          <label htmlFor="inq-artwork" className="block text-xs font-semibold text-[var(--text-primary)]">
            {lang === 'fa' ? 'آپلود فایل‌ها، تصاویر یا اسناد طرح و نمونه (PDF یا تصویر)' : 'Upload Artwork, Images or Documents (PDF or Image)'}
          </label>
          <div className="flex flex-wrap items-center gap-3 rounded-xl border border-dashed border-[var(--border-subtle)] bg-[var(--bg-ash)] px-4 py-3">
            <label
              htmlFor="inq-artwork"
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-bold text-[var(--text-primary)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <Paperclip className="w-3.5 h-3.5 text-[var(--accent)]" />
              <span>{lang === 'fa' ? 'انتخاب چند فایل (PDF / PNG / JPG)' : 'Choose Files (PDF / PNG / JPG)'}</span>
            </label>
            <input
              id="inq-artwork"
              name="artwork"
              type="file"
              accept="application/pdf,image/jpeg,image/png,image/webp,image/avif"
              multiple
              onChange={(e) => {
                const selected = Array.from(e.target.files || []);
                const combined = [...artworkFiles, ...selected];
                const totalBytes = combined.reduce((sum, file) => sum + file.size, 0);
                if (combined.length > 5) setSubmitError(lang === 'fa' ? 'حداکثر ۵ فایل می‌توانید ضمیمه کنید.' : 'You can attach up to 5 files.');
                else if (selected.some((file) => file.size <= 0 || file.size > 5 * 1024 * 1024)) setSubmitError(lang === 'fa' ? 'حجم هر فایل باید حداکثر ۵ مگابایت باشد.' : 'Each file must be 5 MB or smaller.');
                else if (totalBytes > 50 * 1024 * 1024) setSubmitError(lang === 'fa' ? 'حجم مجموع فایل‌ها نباید بیشتر از ۵۰ مگابایت باشد.' : 'Combined file size must not exceed 50 MB.');
                else { setArtworkFiles(combined); setSubmitError(''); }
                e.currentTarget.value = '';
              }}
              className="sr-only"
            />
            {artworkFiles.length ? (
              <ul className="flex flex-wrap gap-2">
                {artworkFiles.map((file, index) => (
                  <li key={`${file.name}-${index}`} className="inline-flex max-w-full items-center gap-2 text-xs font-mono text-[var(--text-primary)] bg-[var(--bg-surface)] px-3 py-1.5 rounded-full">
                    <span className="truncate max-w-[200px]">{file.name}</span>
                    <button type="button" onClick={() => setArtworkFiles((current) => current.filter((_, itemIndex) => itemIndex !== index))} aria-label={lang === 'fa' ? 'حذف فایل' : 'Remove file'} className="text-[var(--text-muted)] hover:text-[var(--accent)]">
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <span className="text-xs text-[var(--text-muted)]">
                {lang === 'fa' ? 'اختیاری — حداکثر ۵ فایل، هرکدام تا ۵ مگابایت' : 'Optional — up to 5 files, 5 MB each'}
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
