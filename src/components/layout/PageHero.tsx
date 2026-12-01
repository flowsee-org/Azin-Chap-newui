'use client';

import React from 'react';
import Link from 'next/link';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  breadcrumbs: BreadcrumbItem[];
  action?: React.ReactNode;
}

export function PageHero({ eyebrow, title, subtitle, breadcrumbs, action }: PageHeroProps) {
  return (
    <section className="bg-[var(--bg-ash)] border-b border-[var(--border-subtle)] py-14 lg:py-20">
      <div className="shell space-y-5">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]">
          {breadcrumbs.map((crumb, idx) => (
            <span key={`${crumb.label}-${idx}`} className="inline-flex items-center gap-2">
              {idx > 0 && (
                <span aria-hidden="true" className="font-mono opacity-50">
                  /
                </span>
              )}
              {crumb.href ? (
                <Link href={crumb.href} className="hover:text-[var(--text-primary)] transition-colors">
                  {crumb.label}
                </Link>
              ) : (
                <span aria-current="page" className="text-[var(--text-primary)] font-semibold">
                  {crumb.label}
                </span>
              )}
            </span>
          ))}
        </nav>

        <div className="text-xs font-mono uppercase tracking-widest text-[var(--text-muted)]">
          {eyebrow}
        </div>

        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight leading-[1.3] text-[var(--text-primary)] text-center mx-auto max-w-4xl">
          {title}
        </h1>

        <p className="text-sm sm:text-base text-[var(--text-muted)] leading-8 text-center mx-auto max-w-2xl">
          {subtitle}
        </p>

        {action && <div className="pt-2">{action}</div>}
      </div>
    </section>
  );
}
