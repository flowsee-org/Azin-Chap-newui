'use client';

import { usePathname } from 'next/navigation';
import { Download, FileText, Mail, MessageCircle, Phone } from 'lucide-react';
import { useSite } from '@/context/SiteContext';
import { Dock } from '@/components/ui/dock';
import { withBasePath } from '@/lib/assets';

const tile =
  'flex h-full w-full items-center justify-center rounded-[28%] bg-primary/10 text-primary';

export function QuickDock() {
  const { lang, openQuote, t } = useSite();
  const pathname = usePathname();
  const isFa = lang === 'fa';

  if (pathname?.startsWith('/admin')) return null;

  const onContactPage = pathname?.startsWith('/contact') ?? false;

  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-4 z-40 flex justify-center px-4"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="pointer-events-auto">
        <Dock
          aria-label={isFa ? 'دسترسی سریع: استعلام، تماس و دانلود کاتالوگ' : 'Quick actions: quote, call and catalog'}
          items={[
            {
              id: 'quote',
              label: isFa ? 'استعلام قیمت' : 'Get a quote',
              active: onContactPage,
              onClick: () => openQuote(),
              icon: (
                <span className={tile}>
                  <FileText className="h-1/2 w-1/2" aria-hidden="true" />
                </span>
              ),
            },
            {
              id: 'call',
              label: isFa ? 'تماس با کارخانه' : 'Call the factory',
              href: 'tel:+982832848164',
              icon: (
                <span className={tile}>
                  <Phone className="h-1/2 w-1/2" aria-hidden="true" />
                </span>
              ),
            },
            {
              id: 'whatsapp',
              label: isFa ? 'واتساپ کارشناس فروش' : 'WhatsApp sales expert',
              href: 'https://wa.me/989107513004',
              target: '_blank',
              rel: 'noopener noreferrer',
              icon: (
                <span className={tile}>
                  <MessageCircle className="h-1/2 w-1/2" aria-hidden="true" />
                </span>
              ),
            },
            {
              id: 'mail',
              label: isFa ? 'ارسال ایمیل' : 'Email us',
              href: `mailto:${t.contact.emailValue}`,
              icon: (
                <span className={tile}>
                  <Mail className="h-1/2 w-1/2" aria-hidden="true" />
                </span>
              ),
            },
            {
              id: 'catalog',
              label: isFa ? 'دانلود کاتالوگ فنی' : 'Download catalog',
              href: withBasePath('/docs/azin-chap-catalog-2026.pdf'),
              download: true,
              icon: (
                <span className={tile}>
                  <Download className="h-1/2 w-1/2" aria-hidden="true" />
                </span>
              ),
            },
          ]}
        />
      </div>
    </div>
  );
}
