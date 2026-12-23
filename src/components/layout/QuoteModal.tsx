'use client';

import React, { useEffect, useState } from 'react';
import { TickCircle as CircleCheck, CloseSquare as X } from 'iconsax-react';
import { type LangMode, useSite } from '@/context/SiteContext';
import { BASE_PATH } from '@/lib/assets';

type FieldErrors = {
  firstName?: string;
  lastName?: string;
  phone?: string;
  email?: string;
};

const MODAL_COPY = {
  fa: {
    title: 'استعلام قیمت و سفارش تولید',
    subtitle:
      'مشخصات تماس و ساختار فیلم یا محصول مورد نظر خود را ثبت کنید تا کارشناسان فنی آذین چاپ البرز با شما تماس بگیرند.',
    close: 'بستن',
    firstNameLabel: 'نام *',
    firstNamePlaceholder: 'مثلاً: علی',
    lastNameLabel: 'نام خانوادگی *',
    lastNamePlaceholder: 'مثلاً: محمدی',
    phoneLabel: 'شماره تماس مستقیم *',
    phonePlaceholder: '۰۹۱۲۳۴۵۶۷۸۹ یا ۰۲۸۳۲۸۴۸۱۶۴',
    emailLabel: 'پست الکترونیک (اختیاری)',
    emailPlaceholder: 'name@company.com',
    productLabel: 'نوع محصول',
    productPlaceholder: 'انتخاب نوع محصول',
    submit: 'ارسال درخواست استعلام',
    successMessage:
      'درخواست استعلام شما با موفقیت ثبت شد. کارشناسان فروش در اولین زمان کاری با شما تماس می‌گیرند.',
    errors: {
      requiredFirstName: 'لطفاً نام خود را وارد کنید.',
      requiredLastName: 'لطفاً نام خانوادگی خود را وارد کنید.',
      invalidPhone: 'شماره تماس معتبر وارد کنید (حداقل ۷ رقم).',
      invalidEmail: 'فرمت پست الکترونیک صحیح نیست.',
    },
  },
  en: {
    title: 'Request Quotation & Production Inquiry',
    subtitle:
      'Enter your contact details and target film structure so our technical sales team at Azin Chap Alborz can respond promptly.',
    close: 'Close',
    firstNameLabel: 'First Name *',
    firstNamePlaceholder: 'e.g. Ali',
    lastNameLabel: 'Last Name *',
    lastNamePlaceholder: 'e.g. Mohammadi',
    phoneLabel: 'Direct Phone Number *',
    phonePlaceholder: '+98 912 345 6789',
    emailLabel: 'Email Address (Optional)',
    emailPlaceholder: 'name@company.com',
    productLabel: 'Product',
    productPlaceholder: 'Select product type',
    submit: 'Submit Quotation Request',
    successMessage:
      'Your quotation request has been submitted successfully. Our sales engineers will contact you shortly.',
    errors: {
      requiredFirstName: 'Please enter your first name.',
      requiredLastName: 'Please enter your last name.',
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

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [product, setProduct] = useState(() => preselectedProduct || '');
  const [availableProducts, setAvailableProducts] = useState<Array<{ slug: string; title: string }>>([]);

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
        const nextProducts = items.length > 0
          ? items
          : site.products.items.map((item: { slug: string; title: string }) => ({ slug: item.slug, title: item.title }));
        setAvailableProducts(nextProducts);
        if (preselectedProduct) {
          const match = nextProducts.find((item: { slug: string; title: string }) => item.slug === preselectedProduct || item.title === preselectedProduct);
          if (match) setProduct(match.title);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setAvailableProducts(
            site.products.items.map((item) => ({ slug: item.slug, title: item.title })),
          );
        }
      });
    return () => { cancelled = true; };
  }, [lang, preselectedProduct, site.products.items]);
  const [attachments, setAttachments] = useState<File[]>([]);
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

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
    if (firstName.trim().length < 2) {
      next.firstName = t.errors.requiredFirstName;
    }
    if (lastName.trim().length < 2) {
      next.lastName = t.errors.requiredLastName;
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
      const form = new FormData();
      form.append('payload', JSON.stringify({
        name: `${firstName.trim()} ${lastName.trim()}`.trim(),
        phone,
        email,
        product,
        message: description.trim(),
        source: 'QUOTE_MODAL',
        locale: lang,
      }));
      attachments.forEach((file) => form.append('attachments', file));
      const response = await fetch(`${BASE_PATH}/api/public/inquiries`, {
        method: 'POST',
        body: form,
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        const statusMessage = response.status === 413
          ? (lang === 'fa' ? 'حجم فایل‌های ارسالی بیش از حد مجاز است.' : 'The uploaded files exceed the allowed request size.')
          : response.status === 415
            ? (lang === 'fa' ? 'فرمت یکی از فایل‌ها پشتیبانی نمی‌شود.' : 'One of the file formats is not supported.')
            : response.status >= 500
              ? (lang === 'fa' ? 'خطای سرور هنگام ثبت درخواست رخ داد. لطفاً بدون فایل هم امتحان کنید.' : 'The server failed while saving the request. Please try once without attachments.')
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
    'min-h-[48px] w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-ash)] px-4 py-3 text-sm text-[var(--text-primary)] outline-none transition placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:bg-[var(--bg-surface)] focus:ring-2 focus:ring-[var(--accent-border)]';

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
          <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-6">{t.subtitle}</p>
        </div>

        {submitted ? (
          <div className="space-y-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-ash)] p-6 text-center" role="status">
            <CircleCheck className="w-9 h-9 text-[var(--accent)] mx-auto" />
            <p className="text-sm font-bold">{t.successMessage}</p>
            {product && <p className="text-xs font-mono text-[var(--text-muted)]">{product}</p>}
            <button
              type="button"
              onClick={closeQuote}
              className="mt-2 inline-flex min-h-[44px] items-center rounded-lg bg-[var(--accent)] px-6 py-2.5 text-xs font-bold text-[var(--accent-ink)] transition hover:bg-[var(--accent-hover)]"
            >
              {t.close}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="space-y-1.5">
                <label htmlFor="quote-first-name" className="block text-xs font-semibold">
                  {t.firstNameLabel}
                </label>
                <input
                  id="quote-first-name"
                  name="firstName"
                  type="text"
                  value={firstName}
                  onChange={(e) => {
                    setFirstName(e.target.value);
                    if (errors.firstName) setErrors((p) => ({ ...p, firstName: undefined }));
                  }}
                  placeholder={t.firstNamePlaceholder}
                  aria-invalid={Boolean(errors.firstName)}
                  className={`${inputBase} ${errors.firstName ? 'ring-1 ring-[var(--accent)]' : ''}`}
                />
                {errors.firstName && (
                  <p role="alert" className="text-xs text-[var(--accent)] font-medium">
                    {errors.firstName}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label htmlFor="quote-last-name" className="block text-xs font-semibold">
                  {t.lastNameLabel}
                </label>
                <input
                  id="quote-last-name"
                  name="lastName"
                  type="text"
                  value={lastName}
                  onChange={(e) => {
                    setLastName(e.target.value);
                    if (errors.lastName) setErrors((p) => ({ ...p, lastName: undefined }));
                  }}
                  placeholder={t.lastNamePlaceholder}
                  aria-invalid={Boolean(errors.lastName)}
                  className={`${inputBase} ${errors.lastName ? 'ring-1 ring-[var(--accent)]' : ''}`}
                />
                {errors.lastName && (
                  <p role="alert" className="text-xs text-[var(--accent)] font-medium">
                    {errors.lastName}
                  </p>
                )}
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="quote-phone" className="block text-xs font-semibold">
                {t.phoneLabel}
              </label>
              <input
                id="quote-phone"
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
                className={`${inputBase} ${lang === 'fa' ? 'text-end' : 'text-start'} ${errors.phone ? 'ring-1 ring-[var(--accent)]' : ''}`}
              />
              {errors.phone && (
                <p role="alert" className="text-xs text-[var(--accent)] font-medium">
                  {errors.phone}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="quote-email" className="block text-xs font-semibold">
                {t.emailLabel}
              </label>
              <input
                id="quote-email"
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
                className={`${inputBase} ${lang === 'fa' ? 'text-end' : 'text-start'} ${errors.email ? 'ring-1 ring-[var(--accent)]' : ''}`}
              />
              {errors.email && (
                <p role="alert" className="text-xs text-[var(--accent)] font-medium">
                  {errors.email}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="quote-product" className="block text-xs font-semibold">
                {t.productLabel}
              </label>
              <select
                id="quote-product"
                name="product"
                value={product}
                onChange={(e) => setProduct(e.target.value)}
                className={inputBase}
              >
                <option value="">{t.productPlaceholder}</option>
                {product && !availableProducts.some((item) => item.title === product) ? <option value={product}>{product}</option> : null}
                {availableProducts.map((item) => <option key={item.slug} value={item.title}>{item.title}</option>)}
              </select>
            </div>

            <div className="space-y-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-ash)] p-4">
              <label htmlFor="quote-description" className="block text-sm font-extrabold">
                {lang === 'fa' ? 'توضیحات درخواست شما' : 'Your request details'}
              </label>
              <textarea
                id="quote-description"
                name="message"
                rows={5}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder={lang === 'fa'
                  ? 'جزئیات موردنیازتان را اینجا بنویسید؛ مثلاً نوع محصول، جنس، ابعاد، ضخامت، تیراژ یا هر توضیح دیگری...'
                  : 'Describe what you need, such as product type, material, dimensions, thickness, quantity or any other details...'}
                className={`${inputBase} min-h-32 resize-y leading-7 ${lang === 'fa' ? 'text-end' : 'text-start'}`}
              />
              <label htmlFor="quote-attachments" className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg border border-dashed border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-xs font-bold transition hover:border-[var(--accent)] hover:text-[var(--accent)]">
                {lang === 'fa' ? 'افزودن فایل یا تصویر' : 'Attach files or images'}
                <input
                  id="quote-attachments"
                  type="file"
                  multiple
                  accept="application/pdf,image/jpeg,image/png,image/webp,image/avif"
                  className="sr-only"
                  onChange={(e) => { const selected = Array.from(e.target.files || []); setAttachments((current) => [...current, ...selected].slice(0, 5)); e.currentTarget.value = ''; }}
                />
              </label>
              <p className="text-[11px] text-[var(--text-muted)]">
                {lang === 'fa' ? 'حداکثر ۵ فایل؛ هر فایل تا ۵ مگابایت (PDF، JPG، PNG، WebP یا AVIF).' : 'Up to 5 files; 5 MB each (PDF, JPG, PNG, WebP or AVIF).'}
              </p>
              {attachments.length > 0 && (
                <ul className="space-y-1 text-xs">
                  {attachments.map((file, index) => (
                    <li key={`${file.name}-${index}`} className="flex items-center justify-between gap-3 rounded-lg bg-[var(--bg-surface)] px-3 py-2">
                      <span className="truncate">{file.name}</span>
                      <button type="button" onClick={() => setAttachments((current) => current.filter((_, i) => i !== index))} className="shrink-0 text-[var(--accent)]">
                        {lang === 'fa' ? 'حذف' : 'Remove'}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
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
                  ? 'در حال ارسال...'
                  : 'Sending...'
                : t.submit}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
