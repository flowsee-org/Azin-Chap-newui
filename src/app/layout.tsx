import type { Metadata } from 'next';
import { Analytics } from '@vercel/analytics/next';
import '@/styles/globals.css';
import { SiteProvider } from '@/context/SiteContext';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { QuoteModal } from '@/components/layout/QuoteModal';
import { QuickDock } from '@/components/layout/QuickDock';
import { RevealObserver } from '@/components/shared/RevealObserver';
import { ScrollRestoration } from '@/components/shared/ScrollRestoration';

export const metadata: Metadata = {
  title: 'آذین چاپ البرز | چاپ و بسته‌بندی انعطاف‌پذیر، روتوگراور و لیبل شرینک',
  description:
    'مجتمع تخصصی چاپ و بسته‌بندی آذین چاپ البرز — ارائه راهکارهای چاپ روتوگراور ۷ و ۸ رنگ، سیلندرسازی، لمینت چندلایه، لیبل‌های شرینک اسلیو و رول در شهرک صنعتی کاسپین قزوین.',
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl" suppressHydrationWarning>
      <body className="font-fa antialiased bg-[var(--bg-main)] text-[var(--text-primary)] selection:bg-[var(--accent)] selection:text-[var(--accent-ink)]">
        <SiteProvider>
          <RevealObserver />
          <ScrollRestoration />
          <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
            {/* Spacer so the fixed QuickDock never covers footer content. */}
            <div aria-hidden="true" className="h-24 bg-[var(--bg-footer)]" />
          </div>
          <QuickDock />
          <QuoteModal />
        </SiteProvider>
        {/* Only Vercel serves /_vercel/insights; the self-hosted deploy would 404 on it. */}
        {process.env.VERCEL && <Analytics />}
      </body>
    </html>
  );
}

