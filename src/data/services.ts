export interface Bilingual {
  fa: string;
  en: string;
}

export interface ServiceShowcase {
  id: string;
  code: string;
  icon: 'printer' | 'layers' | 'seam' | 'shrink';
  title: Bilingual;
  subtitle: Bilingual;
  description: Bilingual;
  image: string;
  gallery: string[];
  specs: { label: Bilingual; value: Bilingual }[];
}

/**
 * Four core services shown on the homepage and /services.
 * NOTE: titles for «خط درزگیری» and «پرفراژ / شرینک اسلیو» are provisional
 * and should be reconciled with the production team before final sign-off.
 */
export const CORE_SERVICES: ServiceShowcase[] = [
  {
    id: 'rotogravure',
    code: '۰۱',
    icon: 'printer',
    title: { fa: 'چاپ روتوگراور ۷ و ۸ رنگ', en: '7 & 8-Color Rotogravure Printing' },
    subtitle: {
      fa: 'وضوح تصویری بالا و ثبات رنگ در تیراژهای صنعتی',
      en: 'High print clarity and color consistency across industrial runs',
    },
    description: {
      fa: 'چاپ هم‌زمان روی فیلم‌های BOPP، PET، PVC، BOPP صدفی و متالایز با کنترل رجیستر اتوماتیک، خشک‌کن‌های کنترل‌شده و پایش رنگ با اسپکتروفتومتر. چاپ روی فیلم با «تولید فیلم خام PVC شرینک» دو خدمت جداگانه است؛ در چاپ، فیلم آماده (تولیدی یا تأمینی) به سفارش شما چاپ می‌شود.',
      en: 'Multi-color printing on BOPP, PET, PVC, pearlized and metallized films with automatic registration control, regulated dryers and spectrophotometer color monitoring. Printing on film is distinct from raw PVC shrink film production: here your artwork is printed on ready-made film.',
    },
    image: '/images/machine-gravure.jpg',
    gallery: ['/images/machine-gravure.jpg', '/images/machine-heliostar.jpg', '/images/azin-qc-lab.jpg'],
    specs: [
      { label: { fa: 'تعداد رنگ', en: 'Colors' }, value: { fa: '۷ و ۸ رنگ هم‌زمان + لاک مات/براق', en: '7 & 8 colors + matte/gloss varnish' } },
      { label: { fa: 'حداکثر عرض چاپ', en: 'Max print width' }, value: { fa: 'تا ۱۳۰۰ میلی‌متر', en: 'Up to 1300 mm' } },
      { label: { fa: 'کنترل کیفیت', en: 'Quality control' }, value: { fa: 'رجیستر اتوماتیک و پایش رنگ ΔE', en: 'Auto-register & ΔE color monitoring' } },
    ],
  },
  {
    id: 'cylinder-making',
    code: '۰۲',
    icon: 'layers',
    title: { fa: 'سیلندرسازی', en: 'Cylinder Making' },
    subtitle: {
      fa: 'حکاکی دقیق سیلندر با تجهیزات اروپایی در داخل مجموعه',
      en: 'Precision in-house cylinder engraving with European equipment',
    },
    description: {
      fa: 'خط کامل حکاکی و ساخت سیلندر روتوگراور برای چاپ‌های تکراری و تیراژ بالا؛ از تفکیک رنگ و پروف تا حکاکی سلول‌ها، آبکاری و کنترل عمق. تولید داخلی سیلندر، زمان آماده‌سازی را کوتاه و هزینه تمام‌شده سفارش را کاهش می‌دهد.',
      en: 'A complete rotogravure cylinder engraving line for repeat and high-volume jobs: color separation, proofing, cell engraving, plating and depth control. In-house production shortens lead time and lowers the total tooling cost.',
    },
    image: '/images/azin-engraving-line.jpg',
    gallery: ['/images/azin-engraving-line.jpg', '/images/machine-gravure.jpg', '/images/facility-drupa.jpg'],
    specs: [
      { label: { fa: 'کاربرد', en: 'Use' }, value: { fa: 'حکاکی سیلندر چاپ روتوگراور', en: 'Rotogravure print cylinder engraving' } },
      { label: { fa: 'مزیت', en: 'Advantage' }, value: { fa: 'کاهش هزینه و زمان آماده‌سازی', en: 'Lower cost & faster lead time' } },
      { label: { fa: 'پایش', en: 'Control' }, value: { fa: 'کنترل عمق و یکنواختی سلول', en: 'Cell depth & uniformity control' } },
    ],
  },
  {
    id: 'seaming-line',
    code: '۰۳',
    icon: 'seam',
    title: { fa: 'خط درزگیری', en: 'Seaming Line' },
    subtitle: {
      fa: 'تبدیل رول چاپی به لیبل اسلیو آماده نصب',
      en: 'Converting printed rolls into ready-to-apply sleeve labels',
    },
    description: {
      fa: 'درزگیری دقیق و یکنواخت رول‌های چاپی PVC و PETG برای تبدیل به لیبل شرینک اسلیو؛ با کنترل پیوسته درز، تنظیم تنش فیلم و تطبیق با دستگاه‌های اسلیو‌زن پرسرعت خطوط تولید مشتری.',
      en: 'Precise, uniform seaming of printed PVC and PETG rolls into shrink sleeve labels, with continuous seam inspection and film-tension control for high-speed customer sleeving lines.',
    },
    image: '/images/azin-shrink-labels.webp',
    gallery: ['/images/azin-shrink-labels.webp', '/images/product-all.webp', '/images/azin-cat-pvc.jpg'],
    specs: [
      { label: { fa: 'جنس فیلم', en: 'Film' }, value: { fa: 'PVC / PETG شرینک', en: 'PVC / PETG shrink' } },
      { label: { fa: 'خروجی', en: 'Output' }, value: { fa: 'لیبل اسلیو آماده نصب', en: 'Ready-to-apply sleeve labels' } },
      { label: { fa: 'کنترل', en: 'Control' }, value: { fa: 'بازرسی پیوسته درز و تنش', en: 'Inline seam & tension inspection' } },
    ],
  },
  {
    id: 'perforation-shrink-sleeve',
    code: '۰۴',
    icon: 'shrink',
    title: { fa: 'پرفراژ / شرینک اسلیو', en: 'Perforation / Shrink Sleeve' },
    subtitle: {
      fa: 'پرفراژ آسان‌بازشو و جمع‌شوندگی کنترل‌شده روی ظروف',
      en: 'Easy-open perforation and controlled shrink on containers',
    },
    description: {
      fa: 'اجرای پرفراژ دقیق (آسان‌بازشو، درب بطری و تمام‌طول) همراه با کنترل جمع‌شوندگی و تست شرینک روی نمونه بطری. مناسب لیبل‌های شرینک اسلیو بدنه، درپوش و ظروف با انحنای خاص.',
      en: 'Precision perforation (tamper-evident, cap and full-length) combined with shrink-rate control and bottle-shrink testing. Suitable for body, cap and high-contour shrink sleeve labels.',
    },
    image: '/images/azin-cat-pvc.jpg',
    gallery: ['/images/azin-cat-pvc.jpg', '/images/azin-shrink-labels.webp', '/images/product-all.webp'],
    specs: [
      { label: { fa: 'انواع پرفراژ', en: 'Perforation' }, value: { fa: 'آسان‌بازشو، درب بطری، تمام‌طول', en: 'Easy-tear, cap, full-length' } },
      { label: { fa: 'جمع‌شوندگی', en: 'Shrink rate' }, value: { fa: 'کنترل‌شده تا ۷۸٪ عرضی', en: 'Controlled up to 78% TD' } },
      { label: { fa: 'کاربرد', en: 'Applications' }, value: { fa: 'نوشیدنی، لبنیات، شوینده و بهداشتی', en: 'Beverage, dairy, detergent & care' } },
    ],
  },
];
