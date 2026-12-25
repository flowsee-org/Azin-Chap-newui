'use client';

import React, { useRef } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BoxTick as PackageCheck,
  Cut as Scissors,
  Flag,
  MagicStar as Sparkles,
  MessageText as MessageSquareText,
  Printer,
  RecordCircle as Disc,
  TickCircle as CheckCircle2,
} from 'iconsax-react';
import { siteData, type TimelineStep } from '@/data/siteData';
import { sanitizeArticleHtml } from '@/lib/article-html';

type TimelineCard = {
  step: string;
  title: string;
  duration: string;
  desc: string;
  icon: React.ReactNode;
  pending?: boolean;
};

const STEP_ICONS = [
  MessageSquareText,
  Disc,
  Sparkles,
  CheckCircle2,
  Printer,
  Scissors,
  PackageCheck,
  Flag,
];

function iconForStep(index: number) {
  const Icon = STEP_ICONS[index] || PackageCheck;
  return <Icon className="h-7 w-7" aria-hidden="true" />;
}

function hasHtmlTags(value: string) {
  return /<\/?[a-z][\w-]*(\s[^>]*)?>/i.test(value);
}

/**
 * The single production process, shown on the homepage and the About page.
 * Step texts come from one CMS-editable data source (siteData.timeline, which
 * the CMS can override) and reproduce the previous site version's pattern:
 * eight steps in two scrollable groups of four (phase 1: cylinder making
 * through proofing; phase 2: printing, lamination, slitting, dispatch).
 * Step 08 is the former site's placeholder card ("مرحله تکمیلی /
 * در انتظار تأیید"), restored verbatim and rendered as pending — its final
 * title and description still await technical-team confirmation.
 */
function TimelineTrack({
  title,
  badge,
  steps,
  dir,
  isFa,
}: {
  title: string;
  badge: string;
  steps: TimelineCard[];
  dir: 'rtl' | 'ltr';
  isFa: boolean;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const isRtl = dir === 'rtl';

  const scrollTrack = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const amount = Math.max(240, Math.round(track.clientWidth * 0.72));
    track.scrollBy({
      left: isRtl ? -direction * amount : direction * amount,
      behavior: 'smooth',
    });
  };

  const previousIcon = isRtl ? (
    <ArrowRight className="h-4 w-4" aria-hidden="true" />
  ) : (
    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
  );
  const nextIcon = isRtl ? (
    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
  ) : (
    <ArrowRight className="h-4 w-4" aria-hidden="true" />
  );

  return (
    <div className="timeline-phase">
      <div className="timeline-phase-head">
        <div className="timeline-phase-copy">
          <span className="ds-badge ds-badge--solid">{badge}</span>
          <h3 className="timeline-phase-title">{title}</h3>
        </div>
        <div className="timeline-phase-nav">
          <button
            type="button"
            onClick={() => scrollTrack(-1)}
            className="timeline-nav-btn"
            aria-label={isFa ? 'مرحله قبلی' : 'Previous step'}
          >
            {previousIcon}
          </button>
          <button
            type="button"
            onClick={() => scrollTrack(1)}
            className="timeline-nav-btn"
            aria-label={isFa ? 'مرحله بعدی' : 'Next step'}
          >
            {nextIcon}
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        className="timeline-track no-scrollbar"
        role="list"
        aria-label={title}
        tabIndex={0}
      >
        {steps.map((step) => (
          <article
            key={`${step.step}-${step.title}`}
            role="listitem"
            className={`ds-card timeline-card ${step.pending ? 'timeline-card--pending' : ''}`}
          >
            <div className="timeline-card-head">
              <span className="timeline-step-number">{step.step}</span>
              <span className="timeline-step-icon">{step.icon}</span>
            </div>
            <div className="timeline-card-meta">
              <span className="ds-badge ds-badge--accent">{step.duration}</span>
              {step.pending ? (
                <span className="ds-badge ds-badge--muted">
                  {isFa ? 'نیازمند تأیید تیم' : 'Pending confirmation'}
                </span>
              ) : null}
            </div>
            <h4 className="timeline-step-title">{step.title}</h4>
            {hasHtmlTags(step.desc) ? (
              <div
                className="timeline-step-desc rich-content"
                dangerouslySetInnerHTML={{ __html: sanitizeArticleHtml(step.desc) }}
              />
            ) : (
              <p className="timeline-step-desc">{step.desc}</p>
            )}
          </article>
        ))}
      </div>
    </div>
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
  const phaseOne = cards.slice(0, 4);
  const phaseTwo = cards.slice(4);
  const count = (value: number) => (isFa ? value.toLocaleString('fa-IR') : String(value));

  return (
    <div className="space-y-8">
      <TimelineTrack
        title={isFa ? 'فاز ۱ • پیش از چاپ و سیلندرسازی' : 'Phase 1 • Pre-Press & Cylinder'}
        badge={isFa ? `گروه اول • ${count(phaseOne.length)} مرحله` : `Group 1 • ${count(phaseOne.length)} Steps`}
        steps={phaseOne}
        dir={dir}
        isFa={isFa}
      />
      <TimelineTrack
        title={isFa ? 'فاز ۲ • چاپ، لمینت و بسته‌بندی' : 'Phase 2 • Printing, Lamination & Finishing'}
        badge={isFa ? `گروه دوم • ${count(phaseTwo.length)} مرحله` : `Group 2 • ${count(phaseTwo.length)} Steps`}
        steps={phaseTwo}
        dir={dir}
        isFa={isFa}
      />
    </div>
  );
}
