'use client';

import React, { useRef } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BoxTick as PackageCheck,
  Cut as Scissors,
  MagicStar as Sparkles,
  MessageText as MessageSquareText,
  Printer,
  RecordCircle as Disc,
  TickCircle as CheckCircle2,
} from 'iconsax-react';

type TimelineCard = {
  step: string;
  title: string;
  duration: string;
  desc: string;
  icon: React.ReactNode;
};

/**
 * The single production process, shown on the homepage and the About page.
 * Names, order and durations are the ones from the previous site version;
 * no step is invented. The former placeholder step 08 ("مرحله تکمیلی /
 * در انتظار تأیید") had no content anywhere in the project, so it is not
 * published until the technical team supplies its final text.
 */
const PHASE_ONE_FA: TimelineCard[] = [
  {
    step: '۰۱',
    title: 'ارسال فایل و مشاوره مشتری',
    duration: '۱ تا ۲ روز کاری',
    desc: 'بررسی فایل طراحی توسط واحد گرافیک و تأیید ساختار فیلم (PVC / OPP / PET / CPP).',
    icon: <MessageSquareText className="h-7 w-7" aria-hidden="true" />,
  },
  {
    step: '۰۲',
    title: 'ساخت لاشه سیلندر',
    duration: 'مرحله آماده‌سازی',
    desc: 'تولید و بالانس دقیق لاشه فلزی سیلندر متناسب با عرض ماشین چاپ.',
    icon: <Disc className="h-7 w-7" aria-hidden="true" />,
  },
  {
    step: '۰۳',
    title: 'آبکاری و حکاکی سیلندر',
    duration: '۴ تا ۱۰ روز کاری',
    desc: 'مس‌اندازی، حکاکی لیزری/الکترومکانیکی روی خط اروپایی و روکش کروم سخت.',
    icon: <Sparkles className="h-7 w-7" aria-hidden="true" />,
  },
  {
    step: '۰۴',
    title: 'گرفتن پروف و تحویل سیلندر چاپ',
    duration: 'تأیید نهایی رنگ',
    desc: 'گرفتن نمونه پروف رنگ، تأیید مشتری و ارسال سیلندر به سالن چاپ روتوگراور.',
    icon: <CheckCircle2 className="h-7 w-7" aria-hidden="true" />,
  },
];

const PHASE_ONE_EN: TimelineCard[] = [
  {
    step: '01',
    title: 'Artwork & Consultation',
    duration: '1–2 Days',
    desc: 'Pre-press review and optimal film structure selection (PVC / OPP / PET / CPP).',
    icon: <MessageSquareText className="h-7 w-7" aria-hidden="true" />,
  },
  {
    step: '02',
    title: 'Cylinder Base Fabrication',
    duration: 'Base Prep',
    desc: 'Precision steel cylinder base manufacturing and dynamic balancing.',
    icon: <Disc className="h-7 w-7" aria-hidden="true" />,
  },
  {
    step: '03',
    title: 'Plating & Engraving',
    duration: '4–10 Days',
    desc: 'Copper plating, European engraving, and hard chrome finishing.',
    icon: <Sparkles className="h-7 w-7" aria-hidden="true" />,
  },
  {
    step: '04',
    title: 'Color Proof & Cylinder Delivery',
    duration: 'Sign-off',
    desc: 'Color proof approval and cylinder transfer to 7/8-color presses.',
    icon: <CheckCircle2 className="h-7 w-7" aria-hidden="true" />,
  },
];

const PHASE_TWO_FA: TimelineCard[] = [
  {
    step: '۰۵',
    title: 'چاپ و لمینت',
    duration: '۱۰ تا ۱۵ روز کاری',
    desc: 'چاپ روتوگراور ۷ و ۸ رنگ و لمینت چندلایه فیلم‌های BOPP، PET، CPP، PVC و فویل آلومینیوم.',
    icon: <Printer className="h-7 w-7" aria-hidden="true" />,
  },
  {
    step: '۰۶',
    title: 'کات و برش',
    duration: 'کنترل رجیستر و تنش',
    desc: 'برش دقیق رول‌ها برای لیبل‌انداز اتوماتیک یا برش‌خورده برای سیستم دستی و پرفراژ اسلیو.',
    icon: <Scissors className="h-7 w-7" aria-hidden="true" />,
  },
  {
    step: '۰۷',
    title: 'بسته‌بندی و ارسال',
    duration: 'پالت / کیسه پالت / کارتن',
    desc: 'بسته‌بندی سفارش در ۳ حالت درخواستی مشتری (پالت، کیسه پالت و کارتن) و ارسال به خط تولید.',
    icon: <PackageCheck className="h-7 w-7" aria-hidden="true" />,
  },
];

const PHASE_TWO_EN: TimelineCard[] = [
  {
    step: '05',
    title: 'Printing & Lamination',
    duration: '10–15 Days',
    desc: '7/8-color rotogravure printing and multi-layer lamination.',
    icon: <Printer className="h-7 w-7" aria-hidden="true" />,
  },
  {
    step: '06',
    title: 'Cutting & Slitting',
    duration: 'Precision Finish',
    desc: 'Automatic roll slitting, sleeve seaming/perforation, or manual sheet cutting.',
    icon: <Scissors className="h-7 w-7" aria-hidden="true" />,
  },
  {
    step: '07',
    title: 'Packaging & Dispatch',
    duration: 'Pallet / Bag / Carton',
    desc: 'Delivered in pallet, pallet-bag, or carton format per client request.',
    icon: <PackageCheck className="h-7 w-7" aria-hidden="true" />,
  },
];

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
            className="ds-card timeline-card"
          >
            <div className="timeline-card-head">
              <span className="timeline-step-number">{step.step}</span>
              <span className="timeline-step-icon">{step.icon}</span>
            </div>
            <div className="timeline-card-meta">
              <span className="ds-badge ds-badge--accent">{step.duration}</span>
            </div>
            <h4 className="timeline-step-title">{step.title}</h4>
            <p className="timeline-step-desc">{step.desc}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

export function ProcessTimeline({ dir, isFa }: { dir: 'rtl' | 'ltr'; isFa: boolean }) {
  const phaseOne = isFa ? PHASE_ONE_FA : PHASE_ONE_EN;
  const phaseTwo = isFa ? PHASE_TWO_FA : PHASE_TWO_EN;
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
