'use client';

import React from 'react';
import { Award, CheckCircle2, ShieldCheck } from 'lucide-react';
import { useSite } from '@/context/SiteContext';
import { siteData } from '@/data/siteData';
import { PageHero } from '@/components/layout/PageHero';

export default function CertificationsPage() {
  const { lang } = useSite();
  const t = siteData[lang];
  const cert = t.certificates;

  return (
    <>
      <PageHero
        eyebrow={cert.eyebrow}
        title={lang === 'fa' ? 'افتخارات، استانداردها و گواهینامه‌ها' : 'Honors, Standards & Certifications'}
        subtitle={cert.subtitle}
        breadcrumbs={[
          { label: lang === 'fa' ? 'صفحه اصلی' : 'Home', href: '/' },
          { label: lang === 'fa' ? 'افتخارات و گواهینامه‌ها' : 'Honors & Certifications' },
        ]}
      />

      {/* Standards Grid */}
      <section className="section-space bg-[var(--bg-main)]">
        <div className="shell space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {cert.items.map((item, idx) => {
              const cardImages = [
                '/images/awards/trophy-1.jpg',
                '/images/awards/trophy-2.jpg',
                '/images/awards/trophy-3.jpg',
                '/images/awards/trophy-4.jpg',
                '/images/awards/trophy-5.jpg',
                '/images/awards/trophy-6.jpg',
                '/images/awards/trophy-7.jpg',
                '/images/awards/trophy-8.jpg',
              ];
              return (
                <div
                  key={item.code}
                  className="reveal-card group rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] overflow-hidden flex flex-col justify-between shadow-[0_8px_28px_rgba(0,0,0,0.03)] hover:shadow-[0_16px_40px_rgba(171,5,45,0.08)] hover:border-[var(--accent)]/40 hover:-translate-y-1 transition-all duration-300"
                >
                  <div>
                    <div className="aspect-[4/3] overflow-hidden bg-white border-b border-[var(--border-subtle)] relative flex items-center justify-center p-4">
                      <img
                        src={cardImages[idx % cardImages.length]}
                        alt={item.title}
                        className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-3 start-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-bold bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent-border)] shadow-sm">
                        <Award className="w-3.5 h-3.5" />
                        <span>{item.code}</span>
                      </span>
                    </div>
                    <div className="p-6 space-y-2.5 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <ShieldCheck className="w-4 h-4 text-[var(--accent)] shrink-0" />
                        <h2 className="font-extrabold text-base text-[var(--text-primary)] leading-snug">
                          {item.title}
                        </h2>
                      </div>
                      <p className="text-xs text-[var(--text-muted)] leading-6">{item.issuer}</p>
                      <p className="text-xs text-[var(--text-primary)] leading-6">{item.scope}</p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 flex justify-center">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent-border)]">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{item.status}</span>
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          <p className="text-xs text-[var(--text-muted)]">{cert.note}</p>
        </div>
      </section>

      {/* Audit Scope */}
      <section className="section-space bg-[var(--bg-ash)]">
        <div className="shell">
          <div className="max-w-2xl mb-12 space-y-3">
            <div className="text-xs font-mono uppercase tracking-widest text-[var(--text-muted)]">
              {cert.auditEyebrow}
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight">{cert.auditTitle}</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {cert.auditItems.map((au, idx) => (
              <div
                key={idx}
                className="reveal-card rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-7 space-y-3"
              >
                <div className="w-10 h-10 rounded-2xl bg-[var(--accent)] text-[var(--accent-ink)] flex items-center justify-center font-mono text-xs font-black">
                  0{idx + 1}
                </div>
                <h3 className="text-lg font-extrabold">{au.title}</h3>
                <p className="text-sm text-[var(--text-muted)] leading-7">{au.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="section-space bg-[var(--bg-main)]">
        <div className="shell">
          <div className="max-w-2xl mb-12 space-y-3">
            <div className="text-xs font-mono uppercase tracking-widest text-[var(--text-muted)]">
              {cert.milestonesEyebrow}
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
              {cert.milestonesTitle}
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {cert.milestones.map((ms) => (
              <div
                key={ms.year}
                className="reveal-card rounded-3xl bg-[var(--bg-ash)] p-7 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="px-3.5 py-1 rounded-full text-xs font-mono font-bold bg-[var(--accent)] text-[var(--accent-ink)]">
                    {ms.year}
                  </span>
                  <Award className="w-4 h-4 text-[var(--text-muted)]" />
                </div>
                <h3 className="text-base font-extrabold">{ms.title}</h3>
                <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-7">{ms.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
