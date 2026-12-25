'use client';

import { useEffect } from 'react';

const HEADING_SELECTOR = [
  'h1',
  'h2',
  'h3',
  'h4',
  'h5',
  'h6',
  '.home-hero-title',
  '.hero-title-shadow',
  '.section-title',
  '.ds-card-title',
  '.article-card-title',
  '.trending-card-title',
  '.vision-card-title',
  '.news-card-title',
  '.division-card-title',
  '.timeline-phase-title',
  '.timeline-step-title',
  '.product-mini-label',
  '.home-product-title',
  '.footer-menu-title',
].join(',');

const MIN_FONT_PX = 12;

/**
 * Keeps every heading on a single line without losing its text.
 * When a heading would overflow, its font size is reduced just enough to fit.
 * If it still cannot fit at MIN_FONT_PX, the global ellipsis rule takes over
 * and the full text is exposed via the native title tooltip.
 */
export function SingleLineHeadings() {
  useEffect(() => {
    let frame = 0;

    const fitHeading = (el: HTMLElement) => {
      // Restore the original responsive size before measuring.
      el.style.fontSize = '';
      if (el.scrollWidth <= el.clientWidth + 1) {
        if (el.dataset.singleLineFit) {
          el.removeAttribute('title');
          delete el.dataset.singleLineFit;
        }
        return;
      }

      const baseSize = parseFloat(window.getComputedStyle(el).fontSize) || 0;
      if (baseSize <= MIN_FONT_PX) {
        el.dataset.singleLineFit = '1';
        el.title = (el.textContent || '').trim().replace(/\s+/g, ' ');
        return;
      }

      let size = baseSize;
      for (let i = 0; i < 3 && el.scrollWidth > el.clientWidth + 1; i += 1) {
        const ratio = el.clientWidth / Math.max(el.scrollWidth, 1);
        size = Math.max(MIN_FONT_PX, Math.floor(size * ratio * 0.98 * 10) / 10);
        el.style.fontSize = `${size}px`;
      }

      el.dataset.singleLineFit = '1';
      el.title = (el.textContent || '').trim().replace(/\s+/g, ' ');
    };

    const fitAll = () => {
      frame = 0;
      if (typeof document === 'undefined') return;
      const headings = Array.from(document.querySelectorAll<HTMLElement>(HEADING_SELECTOR));
      for (const el of headings) {
        const rect = el.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) {
          // Hidden headings (e.g. inside a closed modal) keep their original size.
          el.style.fontSize = '';
          continue;
        }
        fitHeading(el);
      }
    };

    const schedule = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(fitAll);
    };

    schedule();

    window.addEventListener('resize', schedule, { passive: true });
    window.addEventListener('load', schedule);

    if (typeof document !== 'undefined' && 'fonts' in document) {
      void document.fonts.ready.then(schedule);
    }

    const observer = new MutationObserver(schedule);
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['lang', 'dir'] });

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('resize', schedule);
      window.removeEventListener('load', schedule);
      observer.disconnect();
    };
  }, []);

  return null;
}
