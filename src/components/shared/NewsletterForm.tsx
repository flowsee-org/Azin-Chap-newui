'use client';

import React, { useId, useRef, useState } from 'react';
import { TickCircle as CheckCircle2 } from 'iconsax-react';
import { useSite } from '@/context/SiteContext';
import { BASE_PATH } from '@/lib/assets';
import { LoadingDots } from '@/components/shared/LoadingDots';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Single-field newsletter signup shown in the footer. */
export function NewsletterForm() {
  const { lang } = useSite();
  const isFa = lang === 'fa';

  const inputRef = useRef<HTMLInputElement | null>(null);
  const reactId = useId().replace(/:/g, '');
  const inputId = `${reactId}-newsletter-email`;
  const errorId = `${reactId}-newsletter-error`;

  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const copy = isFa
    ? {
        title: 'عضویت در خبرنامه',
        description: 'برای دریافت اخبار و اطلاعیه‌های شرکت، پست الکترونیک خود را ثبت کنید.',
        label: 'پست الکترونیک',
        placeholder: 'مثلاً: name@company.com',
        submit: 'عضویت',
        submitting: 'در حال ثبت…',
        emptyError: 'پست الکترونیک خود را وارد کنید.',
        invalidError: 'پست الکترونیک باید به‌صورت name@company.com باشد.',
        failure: 'ثبت عضویت انجام نشد. دوباره تلاش کنید.',
        success: 'عضویت شما در خبرنامه ثبت شد.',
      }
    : {
        title: 'Newsletter',
        description: 'Subscribe with your email to receive company news and announcements.',
        label: 'Email',
        placeholder: 'e.g. name@company.com',
        submit: 'Subscribe',
        submitting: 'Subscribing…',
        emptyError: 'Please enter your email address.',
        invalidError: 'Please enter a valid email address.',
        failure: 'Could not subscribe. Please try again.',
        success: 'You have been subscribed to the newsletter.',
      };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = email.trim().toLowerCase();
    const validationError = !trimmed
      ? copy.emptyError
      : !EMAIL_PATTERN.test(trimmed)
        ? copy.invalidError
        : '';
    if (validationError) {
      setError(validationError);
      inputRef.current?.focus();
      return;
    }

    setError('');
    setSubmitting(true);
    try {
      const response = await fetch(`${BASE_PATH}/api/public/newsletter`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: trimmed, website, locale: lang }),
      });
      const data = (await response.json().catch(() => ({}))) as { error?: string };
      if (!response.ok) {
        throw new Error(data.error || copy.failure);
      }
      setSubmitted(true);
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : copy.failure);
      inputRef.current?.focus();
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="footer-newsletter">
        <div className="footer-menu-title">{copy.title}</div>
        <p className="footer-newsletter__success" role="status">
          <CheckCircle2 className="footer-newsletter__success-icon" aria-hidden="true" />
          <span>{copy.success}</span>
        </p>
      </div>
    );
  }

  return (
    <div className="footer-newsletter">
      <div className="footer-menu-title" id={`${reactId}-newsletter-title`}>
        {copy.title}
      </div>
      <p className="footer-newsletter__desc">{copy.description}</p>
      <form onSubmit={handleSubmit} noValidate aria-labelledby={`${reactId}-newsletter-title`}>
        {/* Honeypot field for bots */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor={`${reactId}-newsletter-website`}>Website</label>
          <input
            id={`${reactId}-newsletter-website`}
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(event) => setWebsite(event.target.value)}
          />
        </div>
        <label htmlFor={inputId} className="sr-only">
          {copy.label}
        </label>
        <div className="footer-newsletter__row">
          <input
            ref={inputRef}
            id={inputId}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            dir="ltr"
            maxLength={160}
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              if (error) setError('');
            }}
            placeholder={copy.placeholder}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? errorId : undefined}
            className={`footer-newsletter__input${error ? ' is-invalid' : ''}`}
          />
          <button type="submit" disabled={submitting} aria-busy={submitting} className="footer-newsletter__btn">
            {submitting ? (
              <span className="inline-flex items-center gap-2">
                <LoadingDots size="sm" tone="inherit" label={copy.submitting} />
                <span>{copy.submitting}</span>
              </span>
            ) : (
              copy.submit
            )}
          </button>
        </div>
        {/* Reserved slot keeps the footer columns from shifting when errors appear. */}
        <p id={errorId} role="alert" className="footer-newsletter__message">
          {error || ' '}
        </p>
      </form>
    </div>
  );
}
