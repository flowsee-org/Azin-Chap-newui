'use client';

import React from 'react';
import { Location as MapPin } from 'iconsax-react';
import { useSite } from '@/context/SiteContext';
import { CONTACT_INFO } from '@/data/navigation';
import { withBasePath } from '@/lib/assets';

// Half-extents of the view around the factory pin (~2.2km N-S, ~3.5km E-W).
const LAT_DELTA = 0.01;
const LNG_DELTA = 0.02;

// Static slippy-tile rendering (zoom 14, tiles upscaled 2.5x to cover wide
// shells). Six tiles in total, so they all load in parallel within the
// browser's per-host connection limit. Plain <img> tiles only — no
// third-party JS — so the map paints immediately and never leaves a blank
// box when the OSM embed script stalls.
const TILE_ZOOM = 14;
const TILE_SIZE = 256;
const TILE_SCALE = 2.5;

function lonToTileX(lon: number, zoom: number) {
  return ((lon + 180) / 360) * 2 ** zoom;
}

function latToTileY(lat: number, zoom: number) {
  const rad = (lat * Math.PI) / 180;
  return ((1 - Math.log(Math.tan(rad) + 1 / Math.cos(rad)) / Math.PI) / 2) * 2 ** zoom;
}

/**
 * Factory location card (homepage contact section + contact page).
 *
 * Centred on CONTACT_INFO.factoryCoordinates and rendered from OpenStreetMap
 * tiles with a pin at the factory. Turn-by-turn routing is delegated to the
 * external Google Maps, Balad, and Neshan links, all derived from the same
 * coordinates.
 */
export function FactoryMap() {
  const { lang } = useSite();
  const isFa = lang === 'fa';
  const { latitude, longitude } = CONTACT_INFO.factoryCoordinates;

  const west = lonToTileX(longitude - LNG_DELTA, TILE_ZOOM);
  const east = lonToTileX(longitude + LNG_DELTA, TILE_ZOOM);
  const north = latToTileY(latitude + LAT_DELTA, TILE_ZOOM);
  const south = latToTileY(latitude - LAT_DELTA, TILE_ZOOM);
  const tileX0 = Math.floor(west);
  const tileX1 = Math.floor(east);
  const tileY0 = Math.floor(north);
  const tileY1 = Math.floor(south);
  const tiles: { x: number; y: number }[] = [];
  for (let y = tileY0; y <= tileY1; y++) {
    for (let x = tileX0; x <= tileX1; x++) tiles.push({ x, y });
  }
  const viewW = (east - west) * TILE_SIZE * TILE_SCALE;
  const viewH = (south - north) * TILE_SIZE * TILE_SCALE;
  const tilesOffsetX = -(west - tileX0) * TILE_SIZE * TILE_SCALE;
  const tilesOffsetY = -(north - tileY0) * TILE_SIZE * TILE_SCALE;

  // Each service's own logo (public/images/map-services/) next to its name,
  // linking out to directions on that service.
  const mapButtons = [
    {
      label: isFa ? 'گوگل مپ' : 'Google Maps',
      href: CONTACT_INFO.mapLinks.google,
      logo: withBasePath('/images/map-services/google-maps.svg'),
    },
    {
      label: isFa ? 'بلد' : 'Balad',
      href: CONTACT_INFO.mapLinks.balad,
      logo: withBasePath('/images/map-services/balad.svg'),
    },
    {
      label: isFa ? 'نشان' : 'Neshan',
      href: CONTACT_INFO.mapLinks.neshan,
      logo: withBasePath('/images/map-services/neshan.png'),
    },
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
              <img
                src={button.logo}
                alt=""
                width={20}
                height={20}
                loading="lazy"
                decoding="async"
                className="map-service-logo"
                aria-hidden="true"
              />
              <span>{button.label}</span>
            </a>
          ))}
        </div>
      </div>
      <figure className="m-0">
        <div
          className="relative h-72 w-full overflow-hidden bg-[#edf0ee] sm:h-80"
          role="img"
          aria-label={
            isFa
              ? 'نقشه موقعیت کارخانه آذین چاپ البرز در شهرک صنعتی کاسپین ۱ قزوین'
              : 'Map of the Azin Chap Alborz factory location in Caspian Industrial City 1, Qazvin'
          }
        >
          <div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
            style={{ width: viewW, height: viewH }}
            aria-hidden="true"
          >
            <div
              className="absolute flex flex-wrap"
              style={{
                left: tilesOffsetX,
                top: tilesOffsetY,
                width: (tileX1 - tileX0 + 1) * TILE_SIZE * TILE_SCALE,
              }}
            >
              {tiles.map((tile) => (
                <img
                  key={`${tile.x}-${tile.y}`}
                  src={`https://tile.openstreetmap.org/${TILE_ZOOM}/${tile.x}/${tile.y}.png`}
                  alt=""
                  width={TILE_SIZE * TILE_SCALE}
                  height={TILE_SIZE * TILE_SCALE}
                  decoding="async"
                  draggable={false}
                  className="block shrink-0 select-none"
                />
              ))}
            </div>
            <span className="absolute left-1/2 top-1/2 grid h-11 w-11 -translate-x-1/2 -translate-y-[85%] place-items-center rounded-full bg-[var(--accent)] text-white shadow-lg ring-4 ring-white/70">
              <MapPin className="h-5 w-5" aria-hidden="true" />
            </span>
          </div>
        </div>
        <figcaption className="border-t border-[var(--border-subtle)] px-4 py-2.5 text-[11px] leading-6 text-[var(--text-muted)] sm:px-5">
          {isFa
            ? 'نقشهٔ OpenStreetMap از موقعیت کارخانه؛ برای مسیریابی گام‌به‌گام، یکی از دکمه‌های گوگل مپ، بلد یا نشان را انتخاب کنید.'
            : 'OpenStreetMap view of the factory location. For turn-by-turn directions, use Google Maps, Balad, or Neshan.'}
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
