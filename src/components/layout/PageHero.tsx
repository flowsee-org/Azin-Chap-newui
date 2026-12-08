'use client';

import React from 'react';
import Link from 'next/link';
import { useSite } from '@/context/SiteContext';
import { withBasePath } from '@/lib/assets';

export interface BreadcrumbItem { label: string; href?: string; }
export interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  breadcrumbs: BreadcrumbItem[];
  action?: React.ReactNode;
}

export function PageHero({ eyebrow, title, subtitle, breadcrumbs, action }: PageHeroProps) {
  const { t } = useSite();
  return (
    <section className="relative isolate min-h-[420px] lg:min-h-[500px] overflow-hidden flex items-center">
      <img src={withBasePath(t.hero.image || '/images/machine-heliostar.jpg')} alt="" aria-hidden="true" className="absolute inset-0 -z-20 h-full w-full object-cover object-center" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/95 via-black/75 to-black/55" />
      <div className="shell relative z-10 w-full py-14 lg:py-20 space-y-5 text-white">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-white/70">
          {breadcrumbs.map((crumb, idx) => (
            <span key={`${crumb.label}-${idx}`} className="inline-flex items-center gap-2">
              {idx > 0 && <span aria-hidden="true" className="font-mono opacity-50">/</span>}
              {crumb.href ? <Link href={crumb.href} className="hover:text-white transition-colors">{crumb.label}</Link> : <span aria-current="page" className="font-semibold text-white">{crumb.label}</span>}
            </span>
          ))}
        </nav>
        <div className="text-xs font-mono uppercase tracking-widest text-white/70">{eyebrow}</div>
        <div className="mx-auto max-w-4xl space-y-5 text-center">
          <h1 className="text-2xl sm:text-3xl lg:text-[34px] font-black tracking-tight leading-[1.4]">{title}</h1>
          <p className="mx-auto max-w-3xl text-sm sm:text-lg leading-8 text-white/90">{subtitle}</p>
          {action && <div className="flex flex-wrap justify-center gap-3 pt-2">{action}</div>}
        </div>
      </div>
    </section>
  );
}
