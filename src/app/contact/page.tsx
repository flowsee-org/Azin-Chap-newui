'use client';

import React, { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { useSite } from '@/context/SiteContext';
import { siteData } from '@/data/siteData';
import { PageHero } from '@/components/layout/PageHero';
import { ContactInquiryForm } from '@/components/shared/ContactInquiryForm';

function ContactContent() {
  const { lang } = useSite();
  const t = siteData[lang];
  const searchParams = useSearchParams();
  const productSlug = searchParams.get('product') ?? '';

  const matchedProduct = productSlug
    ? t.products.items.find((p) => p.slug === productSlug)?.title ?? productSlug
    : '';

  return (
    <>
      <PageHero
        eyebrow={t.contact.eyebrow}
        title={t.contact.title}
        subtitle={t.contact.subtitle}
        breadcrumbs={[
          { label: lang === 'fa' ? 'صفحه اصلی' : 'Home', href: '/' },
          { label: lang === 'fa' ? 'تماس با ما و استعلام' : 'Contact & Inquiry' },
        ]}
      />

      <section className="section-space bg-[var(--bg-main)]">
        <div className="shell">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-4">
              <div className="reveal-card rounded-3xl bg-[var(--bg-ash)] border border-[var(--border-subtle)] p-6 flex items-start gap-4">
                <MapPin className="w-5 h-5 text-[var(--accent)] shrink-0 mt-1" />
                <div>
                  <div className="text-xs text-[var(--text-muted)] mb-1">
                    {t.contact.addressLabel}
                  </div>
                  <div className="text-sm font-bold leading-7">{t.contact.addressValue}</div>
                </div>
              </div>

              <div className="reveal-card rounded-3xl bg-[var(--bg-ash)] border border-[var(--border-subtle)] p-6 flex items-start gap-4">
                <Phone className="w-5 h-5 text-[var(--accent)] shrink-0 mt-1" />
                <div className="flex-1">
                  <div className="text-xs text-[var(--text-muted)] mb-1">
                    {t.contact.phoneLabel}
                  </div>
                  <div
                    className={`text-sm font-bold leading-7 ${lang === 'fa' ? 'text-right' : 'text-left'}`}
                    dir={lang === 'fa' ? 'rtl' : 'ltr'}
                  >
                    {lang === 'fa' ? (
                      <>
                        کارخانه: <span dir="ltr" className="inline-block">۰۲۸-۳۲۸۴۸۱۶۴-۷</span> (فاکس:{' '}
                        <span dir="ltr" className="inline-block">۳۲۸۴۸۱۶۷</span>) | دفتر تهران:{' '}
                        <span dir="ltr" className="inline-block">۰۲۱-۶۶۰۱۶۹۴۴ / ۶۶۰۴۶۸۵۰</span>
                      </>
                    ) : (
                      t.contact.phoneValue
                    )}
                  </div>
                </div>
              </div>

              <div className="reveal-card rounded-3xl bg-[var(--bg-ash)] border border-[var(--border-subtle)] p-6 flex items-start gap-4">
                <Mail className="w-5 h-5 text-[var(--accent)] shrink-0 mt-1" />
                <div>
                  <div className="text-xs text-[var(--text-muted)] mb-1">
                    {t.contact.emailLabel}
                  </div>
                  <div className="text-sm font-bold font-mono">{t.contact.emailValue}</div>
                </div>
              </div>

              <div className="reveal-card rounded-3xl bg-[var(--bg-ash)] border border-[var(--border-subtle)] p-6 flex items-start gap-4">
                <Clock className="w-5 h-5 text-[var(--accent)] shrink-0 mt-1" />
                <div>
                  <div className="text-xs text-[var(--text-muted)] mb-1">
                    {t.contact.hoursLabel}
                  </div>
                  <div className="text-sm font-bold">{t.contact.hoursValue}</div>
                </div>
              </div>

              <div className="reveal-card rounded-3xl bg-gradient-to-br from-[#AB052D] to-[#890424] text-white p-6 sm:p-7 flex flex-col items-center justify-center text-center gap-3.5 shadow-lg shadow-[#AB052D]/20">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-[11px] font-bold tracking-wide text-white/95">
                  <Phone className="w-3.5 h-3.5" />
                  <span>{lang === 'fa' ? 'استعلام سریع قیمت — تماس مستقیم کارشناس فروش' : 'Quick Quote — Direct Sales Desk'}</span>
                </div>
                <a
                  href="tel:+982832848164"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-xl bg-white text-[var(--accent)] font-black text-lg tracking-wide shadow-md hover:scale-[1.02] active:scale-[0.98] transition min-h-[44px]"
                  dir="ltr"
                >
                  <Phone className="w-4 h-4 shrink-0" />
                  <span>{lang === 'fa' ? '۰۲۸-۳۲۸۴۸۱۶۴-۷' : '028-32848164-7'}</span>
                </a>
                <div className="text-xs font-bold text-white/90" dir="ltr">
                  {lang === 'fa' ? 'دفتر تهران: ۰۲۱-۶۶۰۱۶۹۴۴' : 'Tehran Office: 021-66016944'}
                </div>
                <p className="text-xs text-white/85 leading-6 max-w-sm">
                  {lang === 'fa'
                    ? 'برای دریافت سریع برآورد قیمت فیلم PVC شرینک، لیبل رول و ساخت سیلندر مستقیماً با کارخانه یا دفتر تهران تماس بگیرید.'
                    : 'Call our Qazvin factory or Tehran sales desk directly for fast pricing on PVC shrink film, roll labels, and cylinder engraving.'}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 reveal-card rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-8 sm:p-10 shadow-[0_12px_35px_rgba(0,0,0,0.03)]">
              <h2 className="text-xl font-extrabold mb-6">{t.contact.formTitle}</h2>
              <ContactInquiryForm initialProduct={matchedProduct} extended />
            </div>
          </div>

          {/* Factory Location Map */}
          <div className="mt-10 reveal-card rounded-3xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-sm">
            <div className="px-6 py-4 border-b border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-sm font-extrabold">
                <MapPin className="w-4 h-4 text-[var(--accent)]" />
                <span>
                  {lang === 'fa'
                    ? 'موقعیت کارخانه: شهرک صنعتی کاسپین ۱، میدان دهخدا، خیابان نهم'
                    : 'Factory Location: Caspian Industrial City 1, Dehkhoda Sq., 9th St., Qazvin'}
                </span>
              </div>
              <a
                href="https://maps.google.com/maps?q=%D8%A2%D8%B0%DB%8C%D9%86%20%DA%86%D8%A7%D9%BE%20%D8%A7%D9%84%D8%A8%D8%B1%D8%B2%20%D9%82%D8%B2%D9%88%DB%8C%D9%86"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold text-[var(--accent)] hover:underline"
              >
                {lang === 'fa' ? 'مسیریابی روی نقشه' : 'Open in Maps'}
              </a>
            </div>
            <iframe
              title={lang === 'fa' ? 'نقشه کارخانه آذین چاپ البرز' : 'Azin Chap Alborz Factory Map'}
              src="https://maps.google.com/maps?q=%D8%A2%D8%B0%DB%8C%D9%86%20%DA%86%D8%A7%D9%BE%20%D8%A7%D9%84%D8%A8%D8%B1%D8%B2%20%D9%82%D8%B2%D9%88%DB%8C%D9%86&t=&z=14&ie=UTF8&iwloc=&output=embed"
              className="w-full h-72 sm:h-80 border-0"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </>
  );
}

export default function ContactPage() {
  return (
    <Suspense fallback={<div className="section-space shell" />}>
      <ContactContent />
    </Suspense>
  );
}
