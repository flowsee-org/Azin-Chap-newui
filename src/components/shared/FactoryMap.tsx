'use client';

import React from 'react';
import { Location as MapPin } from 'iconsax-react';
import { useSite } from '@/context/SiteContext';
import { CONTACT_INFO } from '@/data/navigation';

// Half-extents of the embedded view around the factory pin (~2.2km N-S, ~3.5km E-W).
const LAT_DELTA = 0.01;
const LNG_DELTA = 0.02;

/**
 * Factory location card for the contact page.
 *
 * The embedded map is an interactive OpenStreetMap iframe (pan/zoom, no API
 * key required) centred on CONTACT_INFO.factoryCoordinates. It is browsable
 * only — turn-by-turn routing is delegated to the external Google Maps,
 * Balad, and Neshan links, all derived from the same coordinates.
 */
export function FactoryMap() {
  const { lang } = useSite();
  const isFa = lang === 'fa';
  const { latitude, longitude } = CONTACT_INFO.factoryCoordinates;

  const bbox = [
    (longitude - LNG_DELTA).toFixed(7),
    (latitude - LAT_DELTA).toFixed(7),
    (longitude + LNG_DELTA).toFixed(7),
    (latitude + LAT_DELTA).toFixed(7),
  ].join('%2C');
  const embedUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${latitude}%2C${longitude}`;

  const mapButtons = [
    { label: isFa ? 'گوگل مپ' : 'Google Maps', href: CONTACT_INFO.mapLinks.google },
    { label: isFa ? 'بلد' : 'Balad', href: CONTACT_INFO.mapLinks.balad },
    { label: isFa ? 'نشان' : 'Neshan', href: CONTACT_INFO.mapLinks.neshan },
  ];

  return (
    <div className="ds-card ds-card--panel reveal-card mt-10 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] px-5 py-4 sm:px-6">
        <div className="flex items-center gap-2 text-sm font-extrabold">
          <MapPin className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
          <span>
            {isFa
              ? 'موقعیت کارخانه: شهرک صنعتی کاسپین ۱، میدان دهخدا، خیابان نهم'
              : 'Factory Location: Caspian Industrial City 1, Dehkhoda Sq., 9th St., Qazvin'}
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {mapButtons.map((button) => (
            <a
              key={button.label}
              href={button.href}
              target="_blank"
              rel="noopener noreferrer"
              className="ds-btn ds-btn--sm ds-btn--secondary"
            >
              {button.label}
            </a>
          ))}
        </div>
      </div>
      <figure className="m-0">
        <div className="relative h-72 w-full overflow-hidden bg-[#edf0ee] sm:h-80">
          <iframe
            title={
              isFa
                ? 'نقشه تعاملی موقعیت کارخانه آذین چاپ البرز در شهرک صنعتی کاسپین ۱ قزوین'
                : 'Interactive map of the Azin Chap Alborz factory location in Caspian Industrial City 1, Qazvin'
            }
            src={embedUrl}
            loading="lazy"
            className="block h-full w-full border-0"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
        <figcaption className="border-t border-[var(--border-subtle)] px-4 py-2.5 text-[11px] leading-6 text-[var(--text-muted)] sm:px-5">
          {isFa
            ? 'نقشهٔ تعاملی OpenStreetMap است (بزرگ‌نمایی و جابه‌جایی ممکن است)؛ برای مسیریابی گام‌به‌گام، یکی از دکمه‌های گوگل مپ، بلد یا نشان را انتخاب کنید.'
            : 'This is an interactive OpenStreetMap embed (pan and zoom). For turn-by-turn directions, use Google Maps, Balad, or Neshan.'}
        </figcaption>
      </figure>
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 text-[11px] text-[var(--text-muted)] sm:px-5">
        <span>{isFa ? 'برای مسیریابی، یکی از سرویس‌های نقشه را انتخاب کنید.' : 'Choose a map service for directions.'}</span>
        <a
          href="https://www.openstreetmap.org/copyright"
          target="_blank"
          rel="noopener noreferrer"
          className="transition-colors hover:text-[var(--accent)]"
        >
          © OpenStreetMap contributors
        </a>
      </div>
    </div>
  );
}
