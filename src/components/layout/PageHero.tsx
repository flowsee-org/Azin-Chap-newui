'use client';

import React from 'react';
import { useSite } from '@/context/SiteContext';
import { withBasePath } from '@/lib/assets';

export interface BreadcrumbItem { label: string; href?: string; }
export interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  breadcrumbs: BreadcrumbItem[];
  action?: React.ReactNode;
  image?: string;
}

export function PageHero({ eyebrow, title, subtitle, action, image }: PageHeroProps) {
  const { t } = useSite();
  return (
    <section className="relative isolate min-h-[520px] lg:min-h-[600px] overflow-hidden flex items-center">
      <img src={withBasePath(image || t.hero.image || '/images/machine-heliostar.jpg')} alt="" aria-hidden="true" className="absolute inset-0 -z-20 h-full w-full object-cover object-center" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/95 via-black/75 to-black/55" />
      <div className="shell relative z-10 w-full py-14 lg:py-20 space-y-5 text-white">
        <div className="mx-auto max-w-4xl space-y-5 text-center">
          {eyebrow && <div className="text-[11px] sm:text-xs font-mono font-bold tracking-[0.18em] uppercase text-white/75">{eyebrow}</div>}
          <h1 className="text-2xl sm:text-3xl lg:text-[34px] font-black tracking-tight leading-[1.4]">{title}</h1>
          <p className="mx-auto max-w-3xl text-sm sm:text-lg leading-8 text-white/90">{subtitle}</p>
          {action && <div className="flex flex-wrap justify-center gap-3 pt-2">{action}</div>}
        </div>
      </div>
    </section>
  );
}
