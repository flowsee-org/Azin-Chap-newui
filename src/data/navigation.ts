import type { LangMode } from '@/context/SiteContext';

export interface NavItem {
  id: string;
  href: string;
  labelFa: string;
  labelEn: string;
  fullLabelFa: string;
  fullLabelEn: string;
}

export const NAV_ITEMS: NavItem[] = [
  {
    id: 'home',
    href: '/',
    labelFa: 'صفحه اصلی',
    labelEn: 'Home',
    fullLabelFa: 'صفحه اصلی',
    fullLabelEn: 'Home',
  },
  {
    id: 'about',
    href: '/about/',
    labelFa: 'درباره ما',
    labelEn: 'About',
    fullLabelFa: 'درباره ما',
    fullLabelEn: 'About Us',
  },
  {
    id: 'services',
    href: '/services/',
    labelFa: 'خدمات',
    labelEn: 'Services',
    fullLabelFa: 'خدمات',
    fullLabelEn: 'Services',
  },
  {
    id: 'products',
    href: '/products/',
    labelFa: 'محصولات',
    labelEn: 'Products',
    fullLabelFa: 'محصولات',
    fullLabelEn: 'Products',
  },
  {
    id: 'articles',
    href: '/articles/',
    labelFa: 'مقالات',
    labelEn: 'Articles',
    fullLabelFa: 'مقالات',
    fullLabelEn: 'Articles',
  },
  {
    id: 'contact',
    href: '/contact/',
    labelFa: 'تماس با ما',
    labelEn: 'Contact',
    fullLabelFa: 'تماس با ما',
    fullLabelEn: 'Contact Us',
  },
];

const FACTORY_COORDINATES = { latitude: 36.1942247, longitude: 50.2802217 } as const;

export const CONTACT_INFO = {
  factoryPhoneDisplayFa: '۰۲۸-۳۲۸۴۸۱۶۴-۷',
  factoryPhoneDisplayEn: '+98 28 3284 8164-7',
  factoryTel: 'tel:+982832848164',
  factoryFaxDisplayFa: 'فاکس: ۰۲۸-۳۲۸۴۸۱۶۷',
  factoryFaxDisplayEn: 'Fax: +98 28 3284 8167',
  tehranPhoneDisplayFa: '۰۲۱-۶۶۰۱۶۹۴۴',
  tehranPhoneDisplayEn: '+98 21 6601 6944',
  tehranTel: 'tel:+982166016944',
  salesMobile1: '09107513004',
  salesMobile2: '09107512005',
  mobileTel1: 'tel:+989107513004',
  mobileTel2: 'tel:+989107512005',
  whatsapp: 'https://wa.me/989107513004',
  email: 'info@azinchap.ir',
  // Verified from the Google place "آذین چاپ البرز" (36.1942247, 50.2802217) —
  // single source of truth: every map link below is derived from these
  // coordinates, so Google Maps, Balad, and Neshan always open the same pin.
  // (Neshan's URL format is @longitude,latitude,zoom.)
  factoryCoordinates: FACTORY_COORDINATES,
  mapLinks: {
    google: `https://www.google.com/maps/search/?api=1&query=${FACTORY_COORDINATES.latitude}%2C${FACTORY_COORDINATES.longitude}`,
    balad: `https://balad.ir/location?latitude=${FACTORY_COORDINATES.latitude}&longitude=${FACTORY_COORDINATES.longitude}`,
    neshan: `https://neshan.org/maps/@${FACTORY_COORDINATES.longitude},${FACTORY_COORDINATES.latitude},16z`,
  },
} as const;

export interface SiteCopy {
  brandName: string;
  brandSub: string;
  quoteCta: string;
  langSwitchLabel: string;
  footer: {
    description: string;
    quickLinksTitle: string;
    productsTitle: string;
    contactTitle: string;
    copyright: string;
    langButton: string;
    watermark: string;
  };
  contact: {
    addressLabel: string;
    addressValue: string;
    phoneLabel: string;
    phoneValue: string;
    emailLabel: string;
    emailValue: string;
  };
}

export const SITE_COPY: Record<LangMode, SiteCopy> = {
  fa: {
    brandName: 'آذین چاپ البرز',
    brandSub: 'آذین چاپ، زینت بخش صنعت چاپ',
    quoteCta: 'استعلام قیمت',
    langSwitchLabel: 'EN',
    footer: {
      description:
        'شرکت صنایع بسته‌بندی آذین چاپ البرز (تاسیس ۱۳۸۸) — تنها تولیدکننده فیلم PVC شرینک با عرض ۹۰۰ میلی‌متر در ایران، مجهز به خط کامل سیلندرسازی و چاپ روتوگراور ۷ و ۸ رنگ.',
      quickLinksTitle: 'دسترسی سریع',
      productsTitle: 'خدمات',
      contactTitle: 'اطلاعات تماس کارخانه و دفتر تهران',
      copyright: '© ۱۴۰۵ تمامی حقوق برای شرکت صنایع بسته‌بندی آذین چاپ البرز محفوظ است.',
      langButton: 'English Version',
      watermark: 'AZIN CHAP',
    },
    contact: {
      addressLabel: 'آدرس کارخانه',
      addressValue: 'قزوین، شهرک صنعتی کاسپین ۱، میدان دهخدا، خیابان نهم — صندوق پستی: ۳۴۴۵۱-۸۱۵۶',
      phoneLabel: 'تلفن‌های تماس',
      phoneValue: 'کارخانه: ۰۲۸-۳۲۸۴۸۱۶۴-۷  |  دفتر تهران: ۰۲۱-۶۶۰۱۶۹۴۴',
      emailLabel: 'پست الکترونیک',
      emailValue: 'info@azinchap.ir',
    },
  },
  en: {
    brandName: 'Azin Chap Alborz',
    brandSub: 'Flexible Packaging & 7/8-Color Rotogravure',
    quoteCta: 'Quick Quote',
    langSwitchLabel: 'FA',
    footer: {
      description:
        'Azin Chap Alborz Packaging Industry (Est. 2009) — Iran’s sole producer of 900mm PVC shrink film, equipped with an in-house European cylinder engraving line and 7 & 8 color rotogravure printing.',
      quickLinksTitle: 'Navigation',
      productsTitle: 'Services',
      contactTitle: 'Factory & Tehran Office',
      copyright: '© 2026 Azin Chap Alborz Packaging Industry Co. All rights reserved.',
      langButton: 'نسخه فارسی',
      watermark: 'AZIN CHAP',
    },
    contact: {
      addressLabel: 'Factory Address',
      addressValue: '9th St., Dehkhoda Sq., Caspian Industrial City 1, Qazvin, Iran — P.O.Box: 34451-8156',
      phoneLabel: 'Direct Telephone',
      phoneValue: '+98 28 3284 8164-7  |  Tehran: +98 21 6601 6944',
      emailLabel: 'Email Address',
      emailValue: 'info@azinchap.ir',
    },
  },
};
