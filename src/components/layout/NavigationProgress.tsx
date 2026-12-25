'use client';

import React, { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';

type Stage = 'idle' | 'loading' | 'finishing' | 'fading';

const SHOW_DELAY = 140;
const MIN_VISIBLE = 320;
const SAFETY_TIMEOUT = 12000;

function normalizePathname(path: string): string {
  if (!path || path === '/') return '/';
  return path.endsWith('/') ? path.slice(0, -1) : path;
}

/**
 * A slim top progress bar for slow client-side navigations. Fast, prefetched
 * transitions finish before the delayed bar appears, so they stay flash-free;
 * slower ones get immediate feedback until the new page commits.
 */
export function NavigationProgress() {
  const pathname = usePathname();
  const [stage, setStage] = useState<Stage>('idle');
  const stageRef = useRef<Stage>('idle');
  const pendingRef = useRef(false);
  const shownAtRef = useRef(0);
  const showTimerRef = useRef<number | null>(null);
  const finishTimerRef = useRef<number | null>(null);
  const fadeTimerRef = useRef<number | null>(null);
  const safetyTimerRef = useRef<number | null>(null);
  const finishRef = useRef<() => void>(() => {});

  useEffect(() => {
    const clearTimer = (timerRef: React.MutableRefObject<number | null>) => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };

    const updateStage = (next: Stage) => {
      stageRef.current = next;
      setStage(next);
    };

    const finish = () => {
      pendingRef.current = false;
      clearTimer(showTimerRef);
      clearTimer(safetyTimerRef);
      clearTimer(finishTimerRef);
      if (stageRef.current !== 'loading') return;

      const runFinish = () => {
        updateStage('finishing');
        fadeTimerRef.current = window.setTimeout(() => {
          updateStage('fading');
          fadeTimerRef.current = window.setTimeout(() => updateStage('idle'), 220);
        }, 180);
      };

      const elapsed = performance.now() - shownAtRef.current;
      if (elapsed < MIN_VISIBLE) {
        finishTimerRef.current = window.setTimeout(runFinish, MIN_VISIBLE - elapsed);
      } else {
        runFinish();
      }
    };
    finishRef.current = finish;

    const start = () => {
      if (pendingRef.current) return;
      pendingRef.current = true;
      clearTimer(showTimerRef);
      clearTimer(safetyTimerRef);

      showTimerRef.current = window.setTimeout(() => {
        if (!pendingRef.current) return;
        shownAtRef.current = performance.now();
        updateStage('loading');
      }, SHOW_DELAY);

      safetyTimerRef.current = window.setTimeout(() => {
        finish();
      }, SAFETY_TIMEOUT);
    };

    const handleClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target as Element | null;
      const anchor = target?.closest?.('a[href]') as HTMLAnchorElement | null;
      if (!anchor) return;
      if (anchor.target && anchor.target !== '_self') return;
      if (anchor.hasAttribute('download')) return;
      if (anchor.dataset.noProgress === 'true') return;

      let url: URL;
      try {
        url = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }
      if (url.origin !== window.location.origin) return;

      // Same-page hash/query links are handled by the browser/router scroll logic.
      if (normalizePathname(url.pathname) === normalizePathname(window.location.pathname)) return;

      start();
    };

    document.addEventListener('click', handleClick, true);

    return () => {
      document.removeEventListener('click', handleClick, true);
      clearTimer(showTimerRef);
      clearTimer(finishTimerRef);
      clearTimer(fadeTimerRef);
      clearTimer(safetyTimerRef);
    };
  }, []);

  useEffect(() => {
    if (!pendingRef.current) return;
    pendingRef.current = false;
    finishRef.current();
  }, [pathname]);

  const barStyle: React.CSSProperties = {
    transform:
      stage === 'loading'
        ? 'scaleX(0.82)'
        : stage === 'finishing' || stage === 'fading'
          ? 'scaleX(1)'
          : 'scaleX(0)',
    transition:
      stage === 'loading'
        ? 'transform 7s cubic-bezier(0.1, 0.8, 0.2, 1)'
        : stage === 'finishing'
          ? 'transform 0.2s ease'
          : 'none',
  };

  return (
    <div className={`route-progress route-progress--${stage}`} aria-hidden="true">
      <span className="route-progress__bar" style={barStyle} />
    </div>
  );
}
