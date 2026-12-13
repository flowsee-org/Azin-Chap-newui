import type { LangMode } from '@/context/SiteContext';

export interface NavItem {
  id: string;
  href: string;
  labelFa: string;
  labelEn: string;
  fullLabelFa: string;
  fullLabelEn: string;
  children?: { href: string; labelFa: string; labelEn: string }[];
}

export interface FooterProductLink {
  id: string;
  href: string;
  labelFa: string;
  labelEn: string;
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
    fullLabelFa: 'درباره شرکت',
    fullLabelEn: 'About Company',
  },
  {
    id: 'capabilities',
    href: '/capabilities/',
    labelFa: 'توانمندی‌ها',
    labelEn: 'Capabilities',
    fullLabelFa: 'توانمندی‌ها و ماشین‌آلات',
    fullLabelEn: 'Capabilities & Machinery',
    children: [{ href: '/capabilities/', labelFa: 'همه خطوط تولید', labelEn: 'All Production Lines' }, { href: '/capabilities/#printing', labelFa: 'چاپ', labelEn: 'Printing' }, { href: '/capabilities/#lamination', labelFa: 'لمینت', labelEn: 'Lamination' }, { href: '/capabilities/#shrink-sleeve', labelFa: 'شرینک اسلیو', labelEn: 'Shrink Sleeve' }, { href: '/capabilities/#slitting-pouching', labelFa: 'برش و پاکت‌سازی', labelEn: 'Slitting & Pouching' }],
  },
  {
    id: 'products',
    href: '/products/',
    labelFa: 'محصولات',
    labelEn: 'Products',
    fullLabelFa: 'کاتالوگ محصولات',
    fullLabelEn: 'Product Catalog',
    children: [{ href: '/products/', labelFa: 'همه محصولات', labelEn: 'All Products' }, { href: '/products/?category=cylinder', labelFa: 'سیلندر', labelEn: 'Cylinder' }, { href: '/products/?category=label', labelFa: 'لیبل', labelEn: 'Labels' }],
  },
  {
    id: 'portfolio',
    href: '/portfolio/',
    labelFa: 'نمونه‌کارها',
    labelEn: 'Portfolio',
    fullLabelFa: 'نمونه‌کارها و مشتریان',
    fullLabelEn: 'Portfolio & Clients',
    children: [{ href: '/portfolio/', labelFa: 'همه پروژه‌ها', labelEn: 'All Projects' }, { href: '/portfolio/?filter=بسته‌بندی%20غذایی', labelFa: 'بسته‌بندی غذایی', labelEn: 'Food Packaging' }, { href: '/portfolio/?filter=شرینک%20اسلیو', labelFa: 'شرینک اسلیو', labelEn: 'Shrink Sleeve' }, { href: '/portfolio/?filter=پاکت%20قهوه%20و%20خشکبار', labelFa: 'پاکت قهوه و خشکبار', labelEn: 'Coffee & Nuts' }, { href: '/portfolio/?filter=شوینده%20و%20بهداشتی', labelFa: 'شوینده و بهداشتی', labelEn: 'Home & Personal Care' }],
  },
  {
    id: 'certifications',
    href: '/certifications/',
    labelFa: 'گواهینامه‌ها',
    labelEn: 'Certifications',
    fullLabelFa: 'افتخارات و گواهینامه‌ها',
    fullLabelEn: 'Honors & Certifications',
  },
  {
    id: 'articles',
    href: '/articles/',
    labelFa: 'مقالات',
    labelEn: 'Articles',
    fullLabelFa: 'مقالات و اخبار',
    fullLabelEn: 'Articles & News',
  },
  {
    id: 'contact',
    href: '/contact/',
    labelFa: 'تماس با ما',
    labelEn: 'Contact',
    fullLabelFa: 'تماس با ما و استعلام',
    fullLabelEn: 'Contact & Inquiry',
  },
];

export const FOOTER_PRODUCT_LINKS: FooterProductLink[] = [
  {
    id: 'cat-1',
    href: '/products/shrink-sleeve-pvc-360/',
    labelFa: 'تولید فیلم و لیبل PVC شرینک',
    labelEn: 'PVC Shrink Film & Sleeve',
  },
  {
    id: 'cat-2',
    href: '/products/ffs-snack-metallized-roll/',
    labelFa: 'چاپ لیبل رول OPP و BOPP',
    labelEn: 'OPP & BOPP Roll Labels',
  },
  {
    id: 'cat-3',
    href: '/products/stand-up-zipper-pouch/',
    labelFa: 'چاپ پلی‌استر (PET) ۷۰٪ شرینک',
    labelEn: 'PET 70% Shrink Labels',
  },
  {
    id: 'cat-4',
    href: '/products/high-barrier-alu-laminate/',
    labelFa: 'سیلندرسازی و چاپ روتوگراور',
    labelEn: 'Cylinder & Rotogravure',
  },
];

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
        'شرکت صنایع بسته‌بندی آذین چاپ البرز (تاسیس ۱۳۸۳) — تنها تولیدکننده فیلم PVC شرینک با عرض ۱۰۵۰ میلی‌متر در ایران، مجهز به خط کامل سیلندرسازی و چاپ روتوگراور ۷ و ۸ رنگ.',
      quickLinksTitle: 'دسترسی سریع',
      productsTitle: 'خدمات و محصولات',
      contactTitle: 'اطلاعات تماس کارخانه و دفتر تهران',
      copyright: '© ۱۴۰۵ تمامی حقوق برای شرکت صنایع بسته‌بندی آذین چاپ البرز محفوظ است.',
      langButton: 'English Version',
      watermark: 'AZIN CHAP',
    },
    contact: {
      addressLabel: 'آدرس کارخانه',
      addressValue: 'قزوین، شهرک صنعتی کاسپین ۱، میدان دهخدا، خیابان نهم — صندوق پستی: ۳۴۱۸۵-۳۱۴۱',
      phoneLabel: 'تلفن‌های تماس',
      phoneValue: '۰۲۸-۳۲۸۴۸۱۶۴-۷  |  دفتر تهران: ۰۲۱-۶۶۰۱۶۹۴۴',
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
        'Azin Chap Alborz Packaging Industry (Est. 2004) — Iran’s sole producer of 1050mm PVC shrink film, equipped with an in-house European cylinder engraving line and 7 & 8 color rotogravure printing.',
      quickLinksTitle: 'Navigation',
      productsTitle: 'Capabilities',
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
