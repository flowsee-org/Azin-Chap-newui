'use client';

import Link from 'next/link';
import { useSite } from '@/context/SiteContext';

export default function NotFound() {
  const { lang } = useSite();
  const isFa = lang === 'fa';

  return (
    <section className="section-space bg-[var(--bg-main)]">
      <div className="shell flex min-h-[50vh] flex-col items-center justify-center gap-5 text-center">
        <p className="text-5xl font-black text-[var(--accent)]">{isFa ? '۴۰۴' : '404'}</p>
        <h1 className="text-2xl font-extrabold text-[var(--text-primary)]">
          {isFa ? 'این صفحه وجود ندارد' : 'This page does not exist'}
        </h1>
        <p className="max-w-md text-sm leading-7 text-[var(--text-muted)]">
          {isFa
            ? 'نشانی واردشده در وب‌سایت آذین چاپ البرز یافت نشد. از صفحه اصلی یا فهرست محصولات ادامه دهید.'
            : 'The address you entered was not found on the Azin Chap Alborz website. Continue from the home page or the product catalog.'}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link href="/" className="ds-btn ds-btn--lg ds-btn--primary">
            {isFa ? 'بازگشت به صفحه اصلی' : 'Back to home'}
          </Link>
          <Link href="/products/" className="ds-btn ds-btn--lg ds-btn--secondary">
            {isFa ? 'مشاهده محصولات' : 'View products'}
          </Link>
        </div>
      </div>
    </section>
  );
}
