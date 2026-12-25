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
 * Titles follow the four approved service lines; keep them aligned with siteData.ts.
 */
export const CORE_SERVICES: ServiceShowcase[] = [
  {
    id: 'rotogravure',
    code: '۰۱',
    icon: 'printer',
    title: { fa: 'خط چاپ هفت‌وهشت‌رنگ تمام‌اتوماتیک', en: 'Fully Automatic 7 & 8-Color Printing Line' },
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
    id: 'cylinder',
    code: '۰۲',
    icon: 'layers',
    title: { fa: 'خط کامل سیلندسازی', en: 'Complete Cylinder Engraving Line' },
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
    id: 'sleeve-unit',
    code: '۰۳',
    icon: 'seam',
    title: { fa: 'خط درزگیری و Perforation / Sleeve Shrink', en: 'Seaming & Perforation Line / Sleeve Shrink' },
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
    id: 'pvc-shrink-production',
    code: '۰۴',
    icon: 'shrink',
    title: { fa: 'تولید فیلم PVC', en: 'PVC Film Production' },
    subtitle: {
      fa: 'تولید فیلم خام PVC شرینک',
      en: 'Raw PVC shrink film manufacturing',
    },
    description: {
      fa: 'تولید فیلم PVC شرینک با عرض ۱۰۵۰ میلی‌متر و ضخامت‌های صنعتی برای لیبل اسلیو بطری‌ها و ظروف.',
      en: 'Production of PVC shrink film up to 1050 mm wide in industrial gauges for bottle and container shrink sleeve labels.',
    },
    image: '/images/azin-film-rolls.webp',
    gallery: ['/images/azin-film-rolls.webp', '/images/azin-cat-pvc.jpg', '/images/azin-shrink-labels.webp'],
    specs: [
      { label: { fa: 'عرض تولید', en: 'Production width' }, value: { fa: 'تا ۱۰۵۰ میلی‌متر', en: 'Up to 1050 mm' } },
      { label: { fa: 'ضخامت', en: 'Thickness' }, value: { fa: '۳۰ تا ۵۰ میکرون', en: '30–50 μm' } },
      { label: { fa: 'کاربرد', en: 'Applications' }, value: { fa: 'لیبل اسلیو بطری و ظروف', en: 'Bottle and container shrink sleeves' } },
    ],
  },
];
