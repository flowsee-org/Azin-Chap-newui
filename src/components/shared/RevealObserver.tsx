'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { useSite } from '@/context/SiteContext';

export function RevealObserver() {
  const pathname = usePathname();
  const { lang } = useSite();

  useEffect(() => {
    const revealElement = (el: Element, idx: number) => {
      (el as HTMLElement).style.setProperty('--reveal-delay', `${(idx % 4) * 85}ms`);
      el.classList.add('is-visible');
    };

    const revealAllImmediately = () => {
      const cards = document.querySelectorAll('.reveal-card:not(.is-visible)');
      cards.forEach((el, idx) => revealElement(el, idx));
    };

    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    ) {
      revealAllImmediately();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px -24px 0px' }
    );

    const scanAndObserve = () => {
      const cards = Array.from(document.querySelectorAll('.reveal-card:not(.is-visible)'));
      cards.forEach((el, idx) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.96 && rect.bottom > 0) {
          revealElement(el, idx);
        } else {
          (el as HTMLElement).style.setProperty('--reveal-delay', `${(idx % 4) * 85}ms`);
          observer.observe(el);
        }
      });
    };

    const rafId = window.requestAnimationFrame(scanAndObserve);
    const mutationObserver = new MutationObserver(() => {
      scanAndObserve();
    });
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    const fallbackTimer = window.setTimeout(revealAllImmediately, 1200);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(fallbackTimer);
      mutationObserver.disconnect();
      observer.disconnect();
    };
  }, [pathname, lang]);

  return null;
}
