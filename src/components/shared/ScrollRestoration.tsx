'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export function ScrollRestoration() {
  const pathname = usePathname();

  useEffect(() => {
    const key = `azin-scroll:${pathname}:${window.location.search}`;
    const saved = window.sessionStorage.getItem(key);
    if (saved !== null) {
      requestAnimationFrame(() => requestAnimationFrame(() => {
        window.scrollTo({ top: Number(saved) || 0, behavior: 'instant' as ScrollBehavior });
      }));
    }
    const save = () => window.sessionStorage.setItem(key, String(window.scrollY));
    window.addEventListener('scroll', save, { passive: true });
    window.addEventListener('pagehide', save);
    return () => {
      save();
      window.removeEventListener('scroll', save);
      window.removeEventListener('pagehide', save);
    };
  }, [pathname]);

  return null;
}
