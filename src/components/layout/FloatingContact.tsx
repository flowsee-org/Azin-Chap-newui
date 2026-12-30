'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Call as Phone, Sms as Mail, Whatsapp } from 'iconsax-react';
import { useSite } from '@/context/SiteContext';
import { getContactView } from '@/lib/contact';

type PillStyle = React.CSSProperties & {
  '--fb-y': string;
  '--fb-delay': string;
};

const pillStyle = (level: number): PillStyle => ({
  '--fb-y': `calc(-1 * var(--fb-offset-${level}))`,
  '--fb-delay': `${(level - 1) * 55}ms`,
});

export function FloatingContact() {
  const { lang, t } = useSite();
  const isFa = lang === 'fa';
  const contact = getContactView(t, lang);
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const actions = [
    {
      key: 'email',
      level: 3,
      href: `mailto:${contact.email}`,
      label: isFa ? 'ارسال ایمیل' : 'Email us',
      icon: <Mail aria-hidden="true" />,
      external: false,
    },
    {
      key: 'call',
      level: 2,
      href: contact.factoryPhone.href,
      label: isFa ? 'تماس مستقیم' : 'Call us',
      icon: <Phone aria-hidden="true" />,
      external: false,
    },
    {
      key: 'whatsapp',
      level: 1,
      href: contact.whatsapp.href,
      label: contact.whatsapp.label,
      icon: <Whatsapp aria-hidden="true" />,
      external: true,
    },
  ];

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const toggleLabel = open
    ? isFa
      ? 'بستن راه‌های ارتباط سریع'
      : 'Close quick contact'
    : isFa
      ? 'راه‌های ارتباط سریع'
      : 'Quick contact';

  return (
    <>
      <svg className="floating-contact-filter" aria-hidden="true" focusable="false" width="0" height="0">
        <defs>
          <filter
            id="floating-contact-goo"
            colorInterpolationFilters="sRGB"
            x="-50%"
            y="-50%"
            width="200%"
            height="200%"
          >
            <feGaussianBlur in="SourceGraphic" stdDeviation="8" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -10"
              result="goo"
            />
            <feBlend in="SourceGraphic" in2="goo" result="merged" />
            <feDropShadow
              in="merged"
              dx="0"
              dy="10"
              stdDeviation="10"
              floodColor="#000000"
              floodOpacity="0.2"
            />
          </filter>
        </defs>
      </svg>

      <div
        ref={rootRef}
        className={`floating-contact${open ? ' is-open' : ''}`}
        role="complementary"
        aria-label={isFa ? 'راه‌های ارتباط سریع' : 'Quick contact'}
      >
        <div className="floating-contact-blobs" aria-hidden="true">
          {actions.map((item) => (
            <span
              key={item.key}
              className={`floating-contact-pill floating-contact-blob floating-contact-${item.key}`}
              style={pillStyle(item.level)}
            />
          ))}
          <span className="floating-contact-toggle-blob" />
        </div>

        <button
          ref={toggleRef}
          type="button"
          className="floating-contact-toggle"
          aria-expanded={open}
          aria-controls="floating-contact-actions"
          aria-label={toggleLabel}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="floating-contact-toggle-glyph" aria-hidden="true" />
        </button>

        <div
          id="floating-contact-actions"
          className="floating-contact-actions"
          aria-hidden={!open}
        >
          {actions.map((item) => (
            <a
              key={item.key}
              href={item.href}
              aria-label={item.label}
              tabIndex={open ? 0 : -1}
              className={`floating-contact-pill floating-contact-link floating-contact-${item.key}`}
              style={pillStyle(item.level)}
              onClick={() => setOpen(false)}
              {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              <span className="floating-contact-icon">{item.icon}</span>
              <span className="floating-contact-label">{item.label}</span>
            </a>
          ))}
        </div>
      </div>
    </>
  );
}
