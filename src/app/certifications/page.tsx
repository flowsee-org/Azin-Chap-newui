'use client';

import React from 'react';
import { Award, CheckCircle2, ShieldCheck } from 'lucide-react';
import { useSite } from '@/context/SiteContext';
import { PageHero } from '@/components/layout/PageHero';
import { withBasePath } from '@/lib/assets';

function cleanText(value?: string) {
  return typeof value === 'string' ? value.trim() : '';
}

export default function CertificationsPage() {
  const { lang, t } = useSite();
  const cert = t.certificates;

  const certificates = (Array.isArray(cert.items) ? cert.items : [])
    .map((item) => ({
      image: cleanText(item.image),
      code: cleanText(item.code),
      title: cleanText(item.title),
      issuer: cleanText(item.issuer),
      status: cleanText(item.status),
      scope: cleanText(item.scope),
    }))
    .filter((item) => item.image || item.code || item.title || item.issuer || item.status || item.scope);

  const auditItems = (Array.isArray(cert.auditItems) ? cert.auditItems : [])
    .map((item) => ({ title: cleanText(item.title), detail: cleanText(item.detail) }))
    .filter((item) => item.title || item.detail);

  const milestones = (Array.isArray(cert.milestones) ? cert.milestones : [])
    .map((item) => ({ year: cleanText(item.year), title: cleanText(item.title), desc: cleanText(item.desc) }))
    .filter((item) => item.year || item.title || item.desc);

  return (
    <>
      <PageHero
        image={cert.heroImage}
        eyebrow={cert.eyebrow}
        title={cert.title || (lang === 'fa' ? 'افتخارات، استانداردها و گواهینامه‌ها' : 'Honors, Standards & Certifications')}
        subtitle={cert.subtitle}
        breadcrumbs={[
          { label: lang === 'fa' ? 'صفحه اصلی' : 'Home', href: '/' },
          { label: lang === 'fa' ? 'افتخارات و گواهینامه‌ها' : 'Honors & Certifications' },
        ]}
      />

      {/* Standards Grid */}
      {certificates.length > 0 && (
        <section className="section-space bg-[var(--bg-main)]">
          <div className="shell space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
              {certificates.map((item, idx) => {
                const hasBody = Boolean((!item.image && item.code) || item.title || item.issuer || item.scope);
                const codeBadge = (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-bold bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent-border)] shadow-sm">
                    <Award className="w-3.5 h-3.5" />
                    <span>{item.code}</span>
                  </span>
                );
                return (
                  <div
                    key={`${item.code || item.title || 'certificate'}-${idx}`}
                    className="hover-lift-card reveal-card group rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] overflow-hidden flex flex-col justify-between shadow-[0_8px_28px_rgba(0,0,0,0.03)] hover:shadow-[0_16px_40px_rgba(171,5,45,0.08)] hover:border-[var(--accent)]/40 hover:-translate-y-1 transition-all duration-300"
                  >
                    <div>
                      {item.image && (
                        <div className="aspect-[4/3] overflow-hidden bg-white border-b border-[var(--border-subtle)] relative flex items-center justify-center p-4">
                          <img src={withBasePath(item.image)} alt={item.title || item.code || (lang === 'fa' ? 'گواهینامه آذین چاپ' : 'Azin Chap certification')} className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500" />
                          {item.code && <span className="absolute top-3 start-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-bold bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent-border)] shadow-sm">
                            <Award className="w-3.5 h-3.5" />
                            <span>{item.code}</span>
                          </span>}
                        </div>
                      )}
                      {hasBody && (
                        <div className="p-6 space-y-2.5 text-center">
                          {!item.image && item.code && <div className="flex justify-center">{codeBadge}</div>}
                          {item.title && (
                            <div className="flex items-center justify-center gap-2">
                              <ShieldCheck className="w-4 h-4 text-[var(--accent)] shrink-0" />
                              <h2 className="min-w-0 break-words [overflow-wrap:anywhere] whitespace-normal font-extrabold text-base text-[var(--text-primary)] leading-8">
                                {item.title}
                              </h2>
                            </div>
                          )}
                          {item.issuer && <p className="break-words [overflow-wrap:anywhere] whitespace-normal text-xs text-[var(--text-muted)] leading-7">{item.issuer}</p>}
                          {item.scope && <p className="break-words [overflow-wrap:anywhere] whitespace-normal text-xs text-[var(--text-primary)] leading-7">{item.scope}</p>}
                        </div>
                      )}
                    </div>

                    {item.status && <div className="px-6 pb-6 flex justify-center"><span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent-border)]"><CheckCircle2 className="w-3.5 h-3.5" /><span>{item.status}</span></span></div>}
                  </div>
                );
              })}
            </div>

          </div>
        </section>
      )}

      {/* Audit Scope */}
      {auditItems.length > 0 && (
        <section className="section-space bg-[var(--bg-ash)]">
          <div className="shell">
            {cleanText(cert.auditTitle) && (
              <div className="max-w-2xl mb-12 space-y-3">
                <h2 className="text-3xl sm:text-4xl font-black tracking-tight">{cert.auditTitle}</h2>
              </div>
            )}

            <div className="grid md:grid-cols-3 gap-6">
              {auditItems.map((au, idx) => (
                <div
                  key={idx}
                  className="hover-lift-card reveal-card min-w-0 h-full rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-7 space-y-3"
                >
                  {(au.title || au.detail) && (
                    <div className="w-10 h-10 rounded-2xl bg-[var(--accent)] text-[var(--accent-ink)] flex items-center justify-center font-mono text-xs font-black">
                      0{idx + 1}
                    </div>
                  )}
                  {au.title && <h3 className="min-w-0 break-words [overflow-wrap:anywhere] whitespace-normal text-lg font-extrabold leading-8">{au.title}</h3>}
                  {au.detail && <p className="min-w-0 break-words [overflow-wrap:anywhere] whitespace-normal text-sm text-[var(--text-muted)] leading-8">{au.detail}</p>}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Milestones */}
      {milestones.length > 0 && (
        <section className="section-space bg-[var(--bg-main)]">
          <div className="shell">
            {cleanText(cert.milestonesTitle) && (
              <div className="max-w-2xl mb-12 space-y-3">
                <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
                  {cert.milestonesTitle}
                </h2>
              </div>
            )}

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {milestones.map((ms, idx) => (
                <div
                  key={`${ms.year || ms.title || 'milestone'}-${idx}`}
                  className="hover-lift-card reveal-card min-w-0 h-full rounded-3xl bg-[var(--bg-ash)] p-7 space-y-3"
                >
                  {ms.year && (
                    <div className="flex items-center justify-between">
                      <span className="px-3.5 py-1 rounded-full text-xs font-mono font-bold bg-[var(--accent)] text-[var(--accent-ink)]">
                        {ms.year}
                      </span>
                      <Award className="w-4 h-4 text-[var(--text-muted)]" />
                    </div>
                  )}
                  {ms.title && <h3 className="min-w-0 break-words [overflow-wrap:anywhere] whitespace-normal text-base font-extrabold leading-8">{ms.title}</h3>}
                  {ms.desc && <p className="min-w-0 break-words [overflow-wrap:anywhere] whitespace-normal text-xs sm:text-sm text-[var(--text-muted)] leading-8">{ms.desc}</p>}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
