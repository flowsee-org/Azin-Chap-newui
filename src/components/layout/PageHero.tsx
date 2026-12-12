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
      
      <div className="shell relative z-10 w-full py-14 lg:py-20">
        <div className="mx-auto max-w-4xl rounded-2xl border border-white/25 bg-black/60 px-6 py-8 text-center text-white shadow-2xl backdrop-blur-md sm:px-10 sm:py-10">
          <div className="space-y-5">
            <h1 className="text-2xl sm:text-3xl lg:text-[34px] font-black tracking-tight leading-[1.4]">{title}</h1>
            <p className="mx-auto max-w-3xl text-sm sm:text-lg leading-8 text-white/90">{subtitle}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
