'use client';

import React, { useId, useRef, useState } from 'react';
import {
  ArrowLeft2 as ArrowUpLeft,
  ArrowRight2 as ArrowUpRight,
  Paperclip,
  TickCircle as CheckCircle2,
  Trash as Trash2,
} from 'iconsax-react';
import { useSite } from '@/context/SiteContext';
import { BASE_PATH } from '@/lib/assets';
import { LoadingDots } from '@/components/shared/LoadingDots';
import {
  INQUIRY_ALLOWED_FILE_EXTENSIONS,
  INQUIRY_ALLOWED_FILE_TYPES,
  INQUIRY_MAX_FILE_BYTES,
  INQUIRY_MAX_FILES,
  INQUIRY_MAX_TOTAL_BYTES,
} from '@/lib/inquiry';

type InquiryErrors = {
  firstName?: string;
  lastName?: string;
  phone?: string;
  subject?: string;
  email?: string;
  attachments?: string;
};

const SUBJECT_OPTIONS = [
  { value: 'order', labelFa: 'ثبت سفارش', labelEn: 'Place an order' },
  { value: 'sales', labelFa: 'ارتباط با کارشناس فروش', labelEn: 'Talk to a sales expert' },
  { value: 'management', labelFa: 'ارتباط با مدیریت/مدیرعامل', labelEn: 'Contact management / CEO' },
  { value: 'feedback', labelFa: 'انتقاد و پیشنهاد', labelEn: 'Feedback & suggestions' },
] as const;

type SubjectValue = (typeof SUBJECT_OPTIONS)[number]['value'] | '';

function normalizeDigits(input: string): string {
  return input
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660));
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export interface ContactInquiryFormProps {
  /** Product slug/title the user arrived from; sent with the request, not shown as a field. */
  initialProduct?: string;
  /** Kept for backwards compatibility; the simple form is the same everywhere now. */
  extended?: boolean;
  /** Origin recorded on the inquiry (e.g. CONTACT_PAGE or QUOTE_MODAL). */
  source?: string;
}

export function ContactInquiryForm({
  initialProduct = '',
  source = 'CONTACT_PAGE',
}: ContactInquiryFormProps) {
  const { lang, dir, t: site } = useSite();
  const t = site.contact;
  const isRtl = dir === 'rtl';
  const isFa = lang === 'fa';

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Unique per-instance IDs: this form can be mounted more than once on a page
  // (homepage section + quote modal), and hardcoded IDs made labels in the
  // later instance resolve to the first instance's inputs.
  const reactId = useId().replace(/:/g, '');
  const fieldId = (name: string) => `${reactId}-${name}`;

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState<SubjectValue>('');
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState('');
  const [message, setMessage] = useState('');
  const [files, setFiles] = useState<File[]>([]);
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

  const handleFilesChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const picked = Array.from(event.target.files || []);
    event.target.value = '';
    if (picked.length === 0) return;

    const nextErrors: InquiryErrors = {};
    const next = [...files];

    for (const file of picked) {
      if (!INQUIRY_ALLOWED_FILE_TYPES.includes(file.type as (typeof INQUIRY_ALLOWED_FILE_TYPES)[number])) {
        nextErrors.attachments = isFa
          ? 'فرمت مجاز فایل‌ها PDF، JPG، PNG، WebP و AVIF است.'
          : 'Allowed file types are PDF, JPG, PNG, WebP and AVIF.';
        continue;
      }
      if (file.size <= 0 || file.size > INQUIRY_MAX_FILE_BYTES) {
        nextErrors.attachments = isFa
          ? 'حجم هر فایل حداکثر ۵ مگابایت است.'
          : 'Each file must be no larger than 5 MB.';
        continue;
      }
      if (next.length >= INQUIRY_MAX_FILES) {
        nextErrors.attachments = isFa
          ? 'حداکثر ۵ فایل می‌توانید ضمیمه کنید.'
          : 'You can attach up to 5 files.';
        break;
      }
      next.push(file);
    }

    const total = next.reduce((sum, file) => sum + file.size, 0);
    if (total > INQUIRY_MAX_TOTAL_BYTES) {
      nextErrors.attachments = isFa
        ? 'حجم مجموع فایل‌ها حداکثر ۲۵ مگابایت است.'
        : 'Total attachment size must not exceed 25 MB.';
    }

    setFiles(total > INQUIRY_MAX_TOTAL_BYTES ? files : next);
    setErrors((prev) => ({ ...prev, attachments: nextErrors.attachments }));
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, idx) => idx !== index));
    setErrors((prev) => ({ ...prev, attachments: undefined }));
  };

  const validate = (): InquiryErrors => {
    const next: InquiryErrors = {};
    if (firstName.trim().length < 2) {
      next.firstName = isFa
        ? 'نام خود را وارد کنید (حداقل ۲ کاراکتر).'
        : 'Please enter your first name (at least 2 characters).';
    }
    if (lastName.trim().length < 2) {
      next.lastName = isFa
        ? 'نام خانوادگی خود را وارد کنید (حداقل ۲ کاراکتر).'
        : 'Please enter your last name (at least 2 characters).';
    }
    const normalizedPhone = normalizeDigits(phone).trim();
    const digitsCount = (normalizedPhone.match(/\d/g) ?? []).length;
    if (!/^[0-9+\-\s()]{7,20}$/.test(normalizedPhone) || digitsCount < 7) {
      next.phone = t.errors.phone;
    }
    if (!subject) {
      next.subject = isFa ? 'موضوع درخواست را انتخاب کنید.' : 'Please choose a subject.';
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
      // Keep any attachment error visible, then move focus to the first
      // invalid field so the error is not missed when the form is long.
      setErrors((prev) => ({ ...prev, ...nextErrors }));
      const firstInvalid = (['firstName', 'lastName', 'phone', 'subject', 'email'] as const).find(
        (field) => nextErrors[field],
      );
      if (firstInvalid) {
        document.getElementById(fieldId(firstInvalid))?.focus();
      }
      return;
    }
    setErrors({});
    setSubmitError('');
    setSubmitting(true);
    try {
      const selectedSubject = SUBJECT_OPTIONS.find((option) => option.value === subject);
      const payload = {
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        phone: normalizeDigits(phone).trim(),
        email: email.trim(),
        subject: selectedSubject ? (isFa ? selectedSubject.labelFa : selectedSubject.labelEn) : '',
        subjectCode: subject,
        website,
        product: productTitle,
        message: message.trim(),
        source,
        locale: lang,
      };

      const formData = new FormData();
      formData.append('payload', JSON.stringify(payload));
      files.forEach((file) => formData.append('attachments', file));

      const response = await fetch(`${BASE_PATH}/api/public/inquiries`, {
        method: 'POST',
        body: formData,
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        const statusMessage =
          response.status >= 500
            ? isFa
              ? 'خطای سرور هنگام ثبت درخواست رخ داد. دوباره تلاش کنید.'
              : 'The server failed while saving the request. Please try again.'
            : '';
        throw new Error(
          data.error ||
            statusMessage ||
            (isFa
              ? `ثبت درخواست انجام نشد (کد ${response.status}).`
              : `Request failed (HTTP ${response.status}).`),
        );
      }
      if (data.ok !== true || typeof data.trackingCode !== 'string' || !data.trackingCode.trim()) {
        throw new Error(
          isFa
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
          : isFa
            ? 'ثبت درخواست انجام نشد.'
            : 'Could not submit your request.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setFirstName('');
    setLastName('');
    setPhone('');
    setSubject('');
    setEmail('');
    setWebsite('');
    setMessage('');
    setFiles([]);
    setErrors({});
    setSubmitError('');
    setTrackingCode('');
    setSubmitted(false);
  };

  const inputBase = 'ds-field';

  const fieldError = (id: string, message?: string) =>
    message ? (
      <p id={id} role="alert" className="ds-field-error">
        {message}
      </p>
    ) : null;

  if (submitted) {
    return (
      <div
        className="ds-card ds-card--panel space-y-4 p-8 text-center"
        role="status"
      >
        <CheckCircle2 className="mx-auto h-14 w-14 text-[var(--accent)]" aria-hidden="true" />
        <p className="text-base font-black text-[var(--text-primary)]">
          {isFa ? 'درخواست شما با موفقیت ثبت شد' : 'Your request was submitted successfully'}
        </p>
        <p className="text-sm leading-7 text-[var(--text-muted)]">{t.successMessage}</p>
        {trackingCode && (
          <p className="text-xs text-[var(--text-muted)]">
            {isFa ? 'کد پیگیری: ' : 'Tracking code: '}
            <span dir="ltr" className="font-mono font-bold text-[var(--text-primary)]">
              {trackingCode}
            </span>
          </p>
        )}
        <button
          type="button"
          onClick={resetForm}
          className="ds-btn ds-btn--secondary"
        >
          {isFa ? 'ثبت درخواست جدید' : 'Submit another request'}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex h-full flex-col justify-between gap-5">
      {/* Honeypot field for bots */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor={fieldId('website')}>Website</label>
        <input
          id={fieldId('website')}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label htmlFor={fieldId('firstName')} className="ds-label">
            {isFa ? 'نام *' : 'First name *'}
          </label>
          <input
            id={fieldId('firstName')}
            name="firstName"
            type="text"
            autoComplete="given-name"
            maxLength={80}
            value={firstName}
            onChange={(e) => {
              setFirstName(e.target.value);
              if (errors.firstName) setErrors((p) => ({ ...p, firstName: undefined }));
            }}
            placeholder={isFa ? 'مثلاً: علی' : 'e.g. Ali'}
            aria-invalid={Boolean(errors.firstName)}
            aria-describedby={errors.firstName ? `${reactId}-firstName-error` : undefined}
            className={`${inputBase} ${errors.firstName ? 'ring-1 ring-[var(--accent)]' : ''}`}
          />
          {fieldError(`${reactId}-firstName-error`, errors.firstName)}
        </div>

        <div className="space-y-1.5">
          <label htmlFor={fieldId('lastName')} className="ds-label">
            {isFa ? 'نام خانوادگی *' : 'Last name *'}
          </label>
          <input
            id={fieldId('lastName')}
            name="lastName"
            type="text"
            autoComplete="family-name"
            maxLength={80}
            value={lastName}
            onChange={(e) => {
              setLastName(e.target.value);
              if (errors.lastName) setErrors((p) => ({ ...p, lastName: undefined }));
            }}
            placeholder={isFa ? 'مثلاً: رضایی' : 'e.g. Rezaei'}
            aria-invalid={Boolean(errors.lastName)}
            aria-describedby={errors.lastName ? `${reactId}-lastName-error` : undefined}
            className={`${inputBase} ${errors.lastName ? 'ring-1 ring-[var(--accent)]' : ''}`}
          />
          {fieldError(`${reactId}-lastName-error`, errors.lastName)}
        </div>

        <div className="space-y-1.5">
          <label htmlFor={fieldId('phone')} className="ds-label">
            {isFa ? 'شماره تماس *' : 'Phone number *'}
          </label>
          <input
            id={fieldId('phone')}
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
            aria-describedby={errors.phone ? `${reactId}-phone-error` : undefined}
            className={`${inputBase} ${isRtl ? 'text-end' : 'text-start'} ${
              errors.phone ? 'ring-1 ring-[var(--accent)]' : ''
            }`}
          />
          {fieldError(`${reactId}-phone-error`, errors.phone)}
        </div>

        <div className="space-y-1.5">
          <label htmlFor={fieldId('subject')} className="ds-label">
            {isFa ? 'موضوع *' : 'Subject *'}
          </label>
          <select
            id={fieldId('subject')}
            name="subject"
            value={subject}
            onChange={(e) => {
              setSubject(e.target.value as SubjectValue);
              if (errors.subject) setErrors((p) => ({ ...p, subject: undefined }));
            }}
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={errors.subject ? `${reactId}-subject-error` : undefined}
            className={`${inputBase} ${errors.subject ? 'ring-1 ring-[var(--accent)]' : ''}`}
          >
            <option value="">{isFa ? 'انتخاب کنید…' : 'Select…'}</option>
            {SUBJECT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {isFa ? option.labelFa : option.labelEn}
              </option>
            ))}
          </select>
          {fieldError(`${reactId}-subject-error`, errors.subject)}
        </div>

        <div className="space-y-1.5 sm:col-span-2">
          <label htmlFor={fieldId('email')} className="ds-label">
            {isFa ? 'پست الکترونیک (اختیاری)' : 'Email (optional)'}
          </label>
          <input
            id={fieldId('email')}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            maxLength={160}
            dir="ltr"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
            }}
            placeholder={t.emailPlaceholder}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${reactId}-email-error` : undefined}
            className={`${inputBase} ${isRtl ? 'text-end' : 'text-start'} ${
              errors.email ? 'ring-1 ring-[var(--accent)]' : ''
            }`}
          />
          {fieldError(`${reactId}-email-error`, errors.email)}
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor={fieldId('message')} className="ds-label">
          {isFa ? 'توضیحات' : 'Description'}
        </label>
        <textarea
          id={fieldId('message')}
          name="message"
          rows={4}
          maxLength={5000}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={t.messagePlaceholder}
          className={inputBase}
        />
      </div>

      <div className="space-y-2">
        <span className="ds-label">
          {isFa ? 'پیوست (اختیاری)' : 'Attachment (optional)'}
        </span>
        <input
          ref={fileInputRef}
          id={fieldId('attachments')}
          name="attachments"
          type="file"
          multiple
          accept={INQUIRY_ALLOWED_FILE_EXTENSIONS}
          onChange={handleFilesChange}
          className="peer sr-only"
        />
        <label
          htmlFor={fieldId('attachments')}
          className="ds-upload peer-focus-visible:ring-2 peer-focus-visible:ring-[var(--accent-border)]"
        >
          <Paperclip className="h-4 w-4" aria-hidden="true" />
          <span>{isFa ? 'انتخاب فایل' : 'Choose files'}</span>
        </label>
        <p className="text-[11px] leading-6 text-[var(--text-muted)]">
          {isFa
            ? 'فرمت‌های مجاز: PDF، JPG، PNG، WebP و AVIF — حداکثر ۵ فایل، هر فایل تا ۵ مگابایت (مجموعاً حداکثر ۲۵ مگابایت).'
            : 'Allowed: PDF, JPG, PNG, WebP and AVIF — up to 5 files, max 5 MB each (25 MB total).'}
        </p>
        {files.length > 0 && (
          <ul className="space-y-2">
            {files.map((file, index) => (
              <li
                key={`${file.name}-${index}`}
                className="ds-spec flex items-center justify-between gap-3 !py-2.5 text-xs"
              >
                <span className="min-w-0 flex-1 truncate font-semibold text-[var(--text-primary)]" dir="ltr">
                  {file.name}
                </span>
                <span className="shrink-0 text-[11px] text-[var(--text-muted)]" dir="ltr">
                  {formatFileSize(file.size)}
                </span>
                <button
                  type="button"
                  onClick={() => removeFile(index)}
                  aria-label={isFa ? `حذف فایل ${file.name}` : `Remove ${file.name}`}
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-md text-[var(--text-muted)] transition hover:bg-[var(--accent-soft)] hover:text-[var(--accent)]"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        )}
        {errors.attachments && (
          <p role="alert" className="ds-field-error">
            {errors.attachments}
          </p>
        )}
      </div>

      {submitError && (
        <p
          role="alert"
          className="ds-alert text-xs font-semibold"
        >
          {submitError}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        aria-busy={submitting}
        className={`ds-btn ds-btn--lg ds-btn--primary ${isRtl ? 'ms-auto' : 'me-auto'}`}
      >
        {submitting ? (
          <span className="inline-flex items-center gap-2">
            <LoadingDots
              size="sm"
              tone="inherit"
              label={isFa ? 'در حال ارسال…' : 'Sending...'}
            />
            <span>{isFa ? 'در حال ارسال…' : 'Sending...'}</span>
          </span>
        ) : (
          <span>{t.submitButton}</span>
        )}
        {isRtl ? (
          <ArrowUpLeft className="h-4 w-4" aria-hidden="true" />
        ) : (
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        )}
      </button>
    </form>
  );
}
