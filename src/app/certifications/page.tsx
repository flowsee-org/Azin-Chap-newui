'use client';

import { BidiText } from '@/components/shared/BidiText';
import React from 'react';
import { Award, TickCircle as CheckCircle2, ShieldTick as ShieldCheck } from 'iconsax-react';
import { useSite } from '@/context/SiteContext';
import { PageHero } from '@/components/layout/PageHero';
import { SectionHead } from '@/components/shared/SectionHead';
import { withBasePath } from '@/lib/assets';
import { RichText } from '@/components/shared/RichText';

function cleanText(value?: string) {
  return typeof value === 'string' ? value.trim() : '';
}

export default function CertificationsPage() {
  const { lang, t } = useSite();
  const cert = t.certificates;
  const isFa = lang === 'fa';

  const certificates = (Array.isArray(cert.items) ? cert.items : [])
    .map((item) => ({
      image: cleanText(item.image),
      code: cleanText(item.code),
      title: cleanText(item.title),
      issuer: cleanText(item.issuer),
      status: cleanText(item.status),
      scope: cleanText(item.scope),
      description: cleanText(item.description),
    }))
    .filter((item) => item.image || item.code || item.title || item.issuer || item.status || item.scope || item.description);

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
        title={cert.title || (isFa ? 'افتخارات، استانداردها و گواهینامه‌ها' : 'Honors, Standards & Certifications')}
        subtitle={cert.subtitle}
        breadcrumbs={[
          { label: isFa ? 'صفحه اصلی' : 'Home', href: '/' },
          { label: isFa ? 'افتخارات و گواهینامه‌ها' : 'Honors & Certifications' },
        ]}
      />

      {certificates.length > 0 && (
        <section className="section-space bg-[var(--bg-main)]">
          <div className="shell">
            <SectionHead
              title={isFa ? 'استانداردها و نظام‌های مدیریتی' : 'Standards & Management Systems'}
            />

            <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {certificates.map((item, idx) => {
                const hasBody = Boolean((!item.image && item.code) || item.title || item.issuer || item.scope || item.description);
                const codeBadge = (
                  <span className="ds-badge ds-badge--accent">
                    <Award className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{item.code}</span>
                  </span>
                );
                return (
                  <div
                    key={`${item.code || item.title || 'certificate'}-${idx}`}
                    className="ds-card ds-card--interactive reveal-card group flex flex-col justify-between overflow-hidden"
                  >
                    <div>
                      {item.image && (
                        <div className="ds-card-media relative flex aspect-[4/3] items-center justify-center bg-white p-4">
                          <img
                            src={withBasePath(item.image)}
                            alt={item.title || item.code || (isFa ? 'گواهینامه آذین چاپ' : 'Azin Chap certification')}
                            className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                            loading="lazy"
                            decoding="async"
                          />
                          {item.code && (
                            <span className="ds-badge ds-badge--accent absolute start-3 top-3">
                              <Award className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>{item.code}</span>
                            </span>
                          )}
                        </div>
                      )}
                      {hasBody && (
                        <div className="ds-card-pad space-y-2.5 text-center">
                          {!item.image && item.code && <div className="flex justify-center">{codeBadge}</div>}
                          {item.title && (
                            <div className="flex items-center justify-center gap-2">
                              <ShieldCheck className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                              <h2 className="ds-card-title min-w-0 text-base font-extrabold leading-8 text-[var(--text-primary)]">
                                {item.title}
                              </h2>
                            </div>
                          )}
                          {item.issuer && (
                            <p className="whitespace-normal break-words text-xs leading-7 text-[var(--text-muted)] [overflow-wrap:anywhere]">
                              {item.issuer}
                            </p>
                          )}
                          {item.scope && (
                            <p className="whitespace-normal break-words text-xs leading-7 text-[var(--text-primary)] [overflow-wrap:anywhere]">
                              {item.scope}
                            </p>
                          )}
                          {item.description && (
                            <RichText
                              value={item.description}
                              dir={lang === 'fa' ? 'rtl' : 'ltr'}
                              className="break-words text-start text-xs leading-7 text-[var(--text-muted)]"
                            />
                          )}
                        </div>
                      )}
                    </div>

                    {item.status && (
                      <div className="flex justify-center px-5 pb-5 sm:px-6 sm:pb-6">
                        <span className="ds-badge ds-badge--accent">
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{item.status}</span>
                        </span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {auditItems.length > 0 && (
        <section className="section-space bg-[var(--bg-soft)]">
          <div className="shell">
            {cleanText(cert.auditTitle) && <SectionHead title={cert.auditTitle} />}

            <div className="grid gap-5 md:grid-cols-3 lg:gap-6">
              {auditItems.map((au, idx) => (
                <div
                  key={idx}
                  className="ds-card ds-card--interactive reveal-card h-full min-w-0 space-y-3 p-6 sm:p-7"
                >
                  {(au.title || au.detail) && (
                    <div className="ds-icon-box ds-icon-box--solid text-xs font-black">
                      0{idx + 1}
                    </div>
                  )}
                  {au.title && (
                    <h3 className="ds-card-title catalog-card-title min-w-0 text-lg font-extrabold leading-8">
                      <BidiText text={au.title} />
                    </h3>
                  )}
                  {au.detail && (
                    <p className="min-w-0 whitespace-normal break-words text-sm leading-8 text-[var(--text-muted)] [overflow-wrap:anywhere]">
                      {au.detail}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {milestones.length > 0 && (
        <section className="section-space bg-[var(--bg-main)]">
          <div className="shell">
            {cleanText(cert.milestonesTitle) && <SectionHead title={cert.milestonesTitle} />}

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
              {milestones.map((ms, idx) => (
                <div
                  key={`${ms.year || ms.title || 'milestone'}-${idx}`}
                  className="ds-card ds-card--interactive reveal-card h-full min-w-0 space-y-3 p-6 sm:p-7"
                >
                  {ms.year && (
                    <div className="flex items-center justify-between">
                      <span className="ds-badge ds-badge--solid">{ms.year}</span>
                      <Award className="h-4 w-4 text-[var(--text-muted)]" aria-hidden="true" />
                    </div>
                  )}
                  {ms.title && (
                    <h3 className="ds-card-title min-w-0 text-base font-extrabold leading-8">
                      {ms.title}
                    </h3>
                  )}
                  {ms.desc && (
                    <p className="min-w-0 whitespace-normal break-words text-xs leading-8 text-[var(--text-muted)] [overflow-wrap:anywhere] sm:text-sm">
                      {ms.desc}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
