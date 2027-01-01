'use client';

import React, { useEffect, useRef, useState } from 'react';
import { siteData, type TimelineStep } from '@/data/siteData';
import { BidiText } from '@/components/shared/BidiText';
import { sanitizeArticleHtml } from '@/lib/article-html';
import { withBasePath } from '@/lib/assets';

type TimelineCard = {
  step: string;
  title: string;
  duration: string;
  desc: string;
  icon: React.ReactNode;
  pending?: boolean;
};

// 3D step illustrations (public/process-icons). The color version shows once a
// step is reached; the grayscale version shows before that (see globals.css).
const STEP_ICONS = [
  '01-file-consultation',
  '02-cylinder-base',
  '03-plating-engraving',
  '04-color-proof',
  '05-printing-lamination',
  '06-slitting-cutting',
  '07-packaging-shipping',
  '08-pending-approval',
];

function iconForStep(index: number) {
  const name = STEP_ICONS[index] || STEP_ICONS[STEP_ICONS.length - 2];
  return (
    <>
      <img
        className="timeline-step-img timeline-step-img--color"
        src={withBasePath(`/process-icons/color/${name}.webp`)}
        alt=""
        width={336}
        height={294}
        loading="lazy"
        decoding="async"
        aria-hidden="true"
      />
      <img
        className="timeline-step-img timeline-step-img--gray"
        src={withBasePath(`/process-icons/grayscale/${name}.webp`)}
        alt=""
        width={336}
        height={294}
        loading="lazy"
        decoding="async"
        aria-hidden="true"
      />
    </>
  );
}

function hasHtmlTags(value: string) {
  return /<\/?[a-z][\w-]*(\s[^>]*)?>/i.test(value);
}

/**
 * The single production process, shown on the homepage and the About page.
 * Step texts come from one CMS-editable data source (siteData.timeline, which
 * the CMS can override) and keep the previous site version's eight steps in
 * two phases: phase 1 (cylinder making through proofing) and phase 2
 * (printing, lamination, slitting, dispatch).
 *
 * Layout is inspired by the reference "Tejarat Khane" process timeline: a
 * vertical rail with a scroll-linked progress line, a pulsing head dot and
 * alternating step cards with circular step markers. Step numbering, copy,
 * pending step 08 ("مرحله تکمیلی / در انتظار تأیید") and RTL/LTR behaviour
 * follow the existing design system and tokens.
 */
function TimelineStepCard({
  item,
  index,
  isFa,
  itemKey,
  active,
}: {
  item: TimelineCard;
  index: number;
  isFa: boolean;
  itemKey: string;
  active: boolean;
}) {
  const side = index % 2 === 0 ? 'start' : 'end';
  return (
    <li
      className={`timeline-item timeline-item--${side}${item.pending ? ' timeline-item--pending' : ''}${active ? ' is-active' : ''}`}
      data-timeline-item={itemKey}
    >
      <span className="timeline-point">{item.step}</span>
      <article
        className={`ds-card timeline-card${item.pending ? ' timeline-card--pending' : ''}`}
      >
        <div className="timeline-card-head">
          <span className="timeline-step-icon">{item.icon}</span>
          <div className="timeline-card-meta">
            <span className="ds-badge ds-badge--accent">{item.duration}</span>
            {item.pending ? (
              <span className="ds-badge ds-badge--muted">
                {isFa ? 'نیازمند تأیید تیم' : 'Pending confirmation'}
              </span>
            ) : null}
          </div>
        </div>
        <h4 className="timeline-step-title"><BidiText text={item.title} /></h4>
        {hasHtmlTags(item.desc) ? (
          <div
            className="timeline-step-desc rich-content"
            dangerouslySetInnerHTML={{ __html: sanitizeArticleHtml(item.desc) }}
          />
        ) : (
          <p className="timeline-step-desc"><BidiText text={item.desc} /></p>
        )}
      </article>
    </li>
  );
}

export function ProcessTimeline({
  dir,
  isFa,
  steps,
}: {
  dir: 'rtl' | 'ltr';
  isFa: boolean;
  steps?: TimelineStep[];
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeKeys, setActiveKeys] = useState<Set<string>>(() => new Set());
  const source =
    steps && steps.length > 0
      ? steps
      : (isFa ? siteData.fa : siteData.en).timeline.steps;
  const cards: TimelineCard[] = source.map((item, index) => ({
    step: item.step,
    title: item.title,
    duration: item.duration,
    desc: item.description || '',
    icon: iconForStep(index),
    pending: Boolean(item.pending),
  }));
  const keyedCards = cards.map((item, index) => ({
    item,
    index,
    key: `${item.step}-${item.title}-${index}`,
  }));
  const phaseOne = keyedCards.slice(0, 4);
  const phaseTwo = keyedCards.slice(4);
  const count = (value: number) => (isFa ? value.toLocaleString('fa-IR') : String(value));
  const cardKeys = keyedCards.map((card) => card.key).join('|');

  // Drive the vertical rail fill from scroll position (respects reduced motion).
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.style.setProperty('--timeline-progress', '1');
      el.classList.add('timeline-v--ready');
      return;
    }

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const viewport = window.innerHeight || 1;
      const startPoint = viewport * 0.72;
      const endPoint = viewport * 0.45;
      const total = rect.height + startPoint - endPoint;
      const current = startPoint - rect.top;
      const progress = Math.min(1, Math.max(0, current / Math.max(1, total)));
      el.style.setProperty('--timeline-progress', progress.toFixed(4));
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    el.classList.add('timeline-v--ready');
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    // Heading fitting and CMS content can change the section height without a window resize.
    const resizeObserver =
      'ResizeObserver' in window ? new ResizeObserver(onScroll) : null;
    resizeObserver?.observe(el);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      resizeObserver?.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  // Highlight each step marker/card once it scrolls into view.
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const items = Array.from(el.querySelectorAll<HTMLElement>('[data-timeline-item]'));
    if (items.length === 0) return;
    const allKeys = items.map((item) => item.dataset.timelineItem || '');

    if (
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setActiveKeys(new Set(allKeys));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        let changed = false;
        const seen: string[] = [];
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const key = (entry.target as HTMLElement).dataset.timelineItem || '';
            seen.push(key);
            changed = true;
            observer.unobserve(entry.target);
          }
        });
        if (changed) {
          setActiveKeys((prev) => {
            const next = new Set(prev);
            seen.forEach((key) => next.add(key));
            return next;
          });
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -24% 0px' },
    );

    const initial: string[] = [];
    items.forEach((item) => {
      // Steps above the fold on first load (deep links / reloads) are already reached.
      if (item.getBoundingClientRect().top < window.innerHeight * 0.8) {
        initial.push(item.dataset.timelineItem || '');
      } else {
        observer.observe(item);
      }
    });
    if (initial.length > 0) {
      setActiveKeys((prev) => {
        const next = new Set(prev);
        initial.forEach((key) => next.add(key));
        return next;
      });
    }

    return () => observer.disconnect();
  }, [cardKeys, isFa]);

  const groups = [
    {
      title: isFa ? 'فاز ۱ • پیش از چاپ و سیلندرسازی' : 'Phase 1 • Pre-Press & Cylinder',
      badge: isFa
        ? `گروه اول • ${count(phaseOne.length)} مرحله`
        : `Group 1 • ${count(phaseOne.length)} Steps`,
      items: phaseOne,
    },
    {
      title: isFa ? 'فاز ۲ • چاپ، لمینت و بسته‌بندی' : 'Phase 2 • Printing, Lamination & Finishing',
      badge: isFa
        ? `گروه دوم • ${count(phaseTwo.length)} مرحله`
        : `Group 2 • ${count(phaseTwo.length)} Steps`,
      items: phaseTwo,
    },
  ].filter((group) => group.items.length > 0);

  return (
    <div ref={containerRef} dir={dir} className="timeline-v">
      <div className="timeline-v-rail" aria-hidden="true">
        <span className="timeline-v-rail-fill" />
        <span className="timeline-v-rail-dot" />
      </div>

      {groups.map((group) => (
        <div key={group.title} className="timeline-group">
          <div className="timeline-phase-head">
            <div className="timeline-phase-copy">
              <span className="ds-badge ds-badge--solid">{group.badge}</span>
              <h3 className="timeline-phase-title">{group.title}</h3>
            </div>
          </div>

          <ol className="timeline-list" aria-label={group.title}>
            {group.items.map(({ item, index, key }) => (
              <TimelineStepCard
                key={key}
                item={item}
                index={index}
                isFa={isFa}
                itemKey={key}
                active={activeKeys.has(key)}
              />
            ))}
          </ol>
        </div>
      ))}
    </div>
  );
}
