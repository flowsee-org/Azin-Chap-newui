import type { LangMode } from '@/context/SiteContext';

export interface ServiceItem {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  image?: string;
  gallery?: string[];
  specs: { label: string; value: string }[];
}

export interface ProjectItem {
  id: string;
  slug: string;
  /** Product this sample belongs to; shown on that product page. */
  productSlug?: string;
  title: string;
  category: string;
  client: string;
  material: string;
  image: string;
  summary: string;
  featured?: boolean;
  content?: string;
  gallery?: string[];
  videos?: string[];
}

export interface WhyUsItem {
  num: string;
  title: string;
  description: string;
}

export interface TimelineStep {
  step: string;
  title: string;
  duration: string;
  description: string;
  /** Restored placeholder card (process step 08): shown as pending until the technical team confirms its final text. */
  pending?: boolean;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
}

export interface ProductCategoryItem {
  id: 'pouch' | 'sleeve' | 'roll' | 'laminate';
  specCode: string;
  title: string;
  shortLabel: string;
  subtitle: string;
  description: string;
  films: string[];
}

export interface ProductDetailItem {
  slug: string;
  category: 'pouch' | 'sleeve' | 'roll' | 'laminate';
  categoryLabel: string;
  specCode: string;
  title: string;
  subtitle: string;
  summary: string;
  image: string;
  gallery?: string[];
  layerStructure: string;
  thickness: string;
  barrierSpec: string;
  minOrder: string;
  applications: string[];
  specs: { label: string; value: string }[];
}

export interface BlogItem {
  id: string;
  category: string;
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  featured?: boolean;
}

export interface CertificateItem {
  image?: string;
  code: string;
  title: string;
  issuer: string;
  status: string;
  scope: string;
  description?: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface MachineryLine {
  id: string;
  code: string;
  category: string;
  title: string;
  subtitle: string;
  description: string;
  specs: { label: string; value: string }[];
}

export interface QcTestItem {
  code: string;
  title: string;
  standard: string;
  description: string;
}

export interface ContactInfoData {
  email: string;
  factoryPhoneLabel: string;
  factoryPhoneDisplay: string;
  factoryTel: string;
  factoryFaxLabel: string;
  factoryFaxDisplay: string;
  tehranPhoneLabel: string;
  tehranPhoneDisplay: string;
  tehranTel: string;
  salesLabel: string;
  salesMobile1Display: string;
  salesMobile2Display: string;
  mobileTel1: string;
  mobileTel2: string;
  whatsappLabel: string;
  whatsappDisplay: string;
  whatsapp: string;
  mapTitle: string;
  mapLatitude: number;
  mapLongitude: number;
  salesMobile1?: string;
  salesMobile2?: string;
  mapLinks?: { google: string; balad: string; neshan: string };
}

export interface SiteDataDictionary {
  brandName: string;
  brandSub: string;
  brandLogo: string;
  quoteCta: string;
  quoteCtaLink?: string;
  buttonLinks: Record<string, string>;
  langSwitchLabel: string;
  contactInfo: ContactInfoData;
  footer: {
    description: string;
    quickLinksTitle: string;
    productsTitle: string;
    contactTitle: string;
    watermark: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    image: string;
    images?: string[];
    metrics: { value: string; label: string }[];
  };
  services: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: ServiceItem[];
  };
  projects: {
    heroImage?: string;
    heroImages?: string[];
    eyebrow: string;
    title: string;
    subtitle: string;
    filterAll: string;
    filters: string[];
    inspectLabel: string;
    clientLabel: string;
    materialLabel: string;
    items: ProjectItem[];
  };
  whyUs: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: WhyUsItem[];
  };
  catalog: {
    eyebrow: string;
    title: string;
    subtitle: string;
    button: string;
    downloadPdfLabel: string;
    fileMeta: string;
  };
  timeline: {
    eyebrow: string;
    title: string;
    subtitle: string;
    steps: TimelineStep[];
  };
  contact: {
    heroImage?: string;
    heroImages?: string[];
    eyebrow: string;
    title: string;
    subtitle: string;
    addressLabel: string;
    addressValue: string;
    phoneLabel: string;
    phoneValue: string;
    emailLabel: string;
    emailValue: string;
    hoursLabel: string;
    hoursValue: string;
    formTitle: string;
    nameLabel: string;
    namePlaceholder: string;
    companyLabel: string;
    companyPlaceholder: string;
    phoneInputLabel: string;
    phonePlaceholder: string;
    emailInputLabel: string;
    emailPlaceholder: string;
    productLabel: string;
    productPlaceholder: string;
    quantityLabel: string;
    quantityPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitButton: string;
    successMessage: string;
    errors: {
      name: string;
      company: string;
      phone: string;
      email: string;
    };
  };
  testimonials: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: TestimonialItem[];
  };
  categories: {
    eyebrow: string;
    title: string;
    subtitle: string;
    allLabel: string;
    items: ProductCategoryItem[];
  };
  products: {
    heroImage?: string;
    heroImages?: string[];
    eyebrow: string;
    title: string;
    subtitle: string;
    viewDetailLabel: string;
    requestQuoteLabel: string;
    backToCatalogLabel: string;
    structureLabel: string;
    thicknessLabel: string;
    barrierLabel: string;
    minOrderLabel: string;
    applicationsLabel: string;
    items: ProductDetailItem[];
  };
  brands: {
    eyebrow: string;
    title: string;
    subtitle: string;
    list: { name: string; sector: string }[];
  };
  blog: {
    heroImage?: string;
    heroImages?: string[];
    eyebrow: string;
    title: string;
    subtitle: string;
    readMore: string;
    allCategoriesLabel: string;
    searchPlaceholder: string;
    emptySearch: string;
    items: BlogItem[];
  };
  certificates: {
    heroImage?: string;
    heroImages?: string[];
    eyebrow: string;
    title: string;
    subtitle: string;
    note: string;
    items: CertificateItem[];
    auditTitle: string;
    auditItems: { title: string; detail: string }[];
    milestonesEyebrow: string;
    milestonesTitle: string;
    milestones: { year: string; title: string; desc: string }[];
  };
  faq: {
    eyebrow: string;
    title: string;
    subtitle: string;
    supportTitle: string;
    supportText: string;
    items: FaqItem[];
  };
  about: {
    heroImage?: string;
    heroImages?: string[];
    eyebrow: string;
    title: string;
    subtitle: string;
    storyEyebrow: string;
    storyTitle: string;
    storyParagraphs: string[];
    facilityImage: string;
    gallery: { image: string; title: string; caption: string }[];
    stats: { value: string; label: string }[];
    missionEyebrow: string;
    missionTitle: string;
    missionCards: { title: string; description: string }[];
    valuesEyebrow: string;
    valuesTitle: string;
    values: { num: string; title: string; description: string }[];
  };
  capabilities: {
    heroImage?: string;
    heroImages?: string[];
    eyebrow: string;
    title: string;
    subtitle: string;
    allLinesLabel: string;
    lines: MachineryLine[];
    qcEyebrow: string;
    qcTitle: string;
    qcSubtitle: string;
    qcTests: QcTestItem[];
  };
  modal: {
    close: string;
  };
}

export const PRODUCT_SLUGS = [
  'stand-up-zipper-pouch',
  'three-side-seal-vacuum-pouch',
  'shrink-sleeve-pvc-360',
  'shrink-sleeve-petg-high-contour',
  'ffs-snack-metallized-roll',
  'ffs-pearlized-cold-seal-roll',
  'high-barrier-alu-laminate',
  'high-barrier-detergent-laminate',
] as const;

/**
 * Products retired from the public catalog by business decision (named in
 * the product review meeting). Their records stay in siteData — and in the
 * CMS/DB with status ARCHIVED — as the backup copy: never hard-delete
 * without a backup. Every public surface (catalog list, homepage cards,
 * detail route, related products) excludes these slugs, the detail route
 * is not generated, and the old URLs redirect to /products/ (next.config).
 */
export const ARCHIVED_PRODUCT_SLUGS = ['ffs-pearlized-cold-seal-roll'] as const;

export const isArchivedProductSlug = (slug: string) =>
  (ARCHIVED_PRODUCT_SLUGS as readonly string[]).includes(slug);

export const PROJECT_SLUGS = [
  'metallized-snack-film',
  'shrink-beverage-sleeve',
  'coffee-pouch',
  'detergent-laminate',
  'frozen-dairy-wrap',
] as const;

export const siteData: Record<LangMode, SiteDataDictionary> = {
  fa: {
    brandName: 'آذین چاپ البرز',
    brandSub: 'صنایع چاپ و بسته‌بندی انعطاف‌پذیر',
    brandLogo: '/images/arm-azin-chap.png',
    quoteCta: 'استعلام قیمت',
    quoteCtaLink: 'modal',
    buttonLinks: {
      homeSecondaryHero: '#projects',
      homeCapabilities: '/services/',
      homePortfolio: '/products/',
      homeProducts: '/products/',
      aboutCapabilities: '/services/',
      productQuote: '/contact/',
      productBack: '/products/',
      articleBack: '/articles/',
      contactMap: 'https://www.google.com/maps/search/?api=1&query=36.1942247%2C50.2802217',
    },
    langSwitchLabel: 'EN',
    contactInfo: {
      email: 'info@azinchap.ir',
      factoryPhoneLabel: 'تلفن کارخانه',
      factoryPhoneDisplay: '۰۲۸-۳۲۸۴۸۱۶۴-۷',
      factoryTel: 'tel:+982832848164',
      factoryFaxLabel: 'فاکس کارخانه',
      factoryFaxDisplay: '۰۲۸-۳۲۸۴۸۱۶۷',
      tehranPhoneLabel: 'دفتر تهران',
      tehranPhoneDisplay: '۰۲۱-۶۶۰۱۶۹۴۴',
      tehranTel: 'tel:+982166016944',
      salesLabel: 'کارشناس فروش',
      salesMobile1: '09107513004',
      salesMobile1Display: '۰۹۱۰۷۵۱۳۰۰۴',
      salesMobile2: '09107512005',
      salesMobile2Display: '۰۹۱۰۷۵۱۲۰۰۵',
      mobileTel1: 'tel:+989107513004',
      mobileTel2: 'tel:+989107512005',
      whatsappLabel: 'واتساپ',
      whatsappDisplay: '۰۹۱۰۷۵۱۳۰۰۴',
      whatsapp: 'https://wa.me/989107513004',
      mapTitle: 'موقعیت کارخانه: شهرک صنعتی کاسپین ۱، میدان دهخدا، خیابان نهم',
      mapLatitude: 36.1942247,
      mapLongitude: 50.2802217,
    },
    footer: {
      description:
        'شرکت صنایع بسته‌بندی آذین چاپ البرز (تأسیس ۱۳۸۸) — تنها تولیدکننده فیلم PVC شرینک با عرض ۹۰۰ میلی‌متر در ایران، مجهز به خط کامل سیلندرسازی و چاپ روتوگراور ۷ و ۸ رنگ.',
      quickLinksTitle: 'دسترسی سریع',
      productsTitle: 'خدمات و محصولات',
      contactTitle: 'اطلاعات تماس کارخانه و دفتر تهران',
      watermark: 'AZIN CHAP',
    },
    hero: {
      eyebrow: '',
      title: 'مهندسی چاپ و بسته‌بندی انعطاف‌پذیر برای برندهای پیشرو',
      subtitle:
        'تنها تولیدکننده فیلم PVC شرینک ۹۰۰ میلی‌متر در ایران؛ چاپ روتوگراور ۷ و ۸ رنگ، لیبل شرینک اسلیو و لفاف چندلایه با استانداردهای بهداشتی و صنعتی.',
      primaryCta: 'دریافت استعلام قیمت',
      secondaryCta: 'مشاهده محصولات',
      image: '/images/machine-gravure.jpg',
      images: [],
      metrics: [
        { value: 'تأسیس ۱۳۸۸', label: 'تجربه تخصصی در صنعت چاپ و بسته‌بندی' },
        { value: '۹۰۰ mm', label: 'فیلم PVC شرینک خام با پهن‌ترین عرض تولید در کشور' },
        { value: '۷ و ۸ رنگ', label: 'خطوط چاپ روتوگراور تمام‌اتوماتیک و خط کامل سیلندرسازی' },
        { value: 'تندیس زرین', label: 'برترین چاپخانه منتخب جشنواره‌های صنعت چاپ ایران' },
      ],
    },
    services: {
      eyebrow: '',
      title: 'خدمات یکپارچه چاپ و تبدیل فیلم‌های پلیمری',
      subtitle:
        'خط چاپ هفت‌وهشت‌رنگ تمام‌اتوماتیک، خط کامل سیلندرسازی، درزگیری و Perforation / Sleeve Shrink و تولید فیلم PVC — همه زیر یک سقف، با کنترل کیفیت دقیق در آذین چاپ البرز.',
      items: [
        {
          id: 'rotogravure',
          code: '۰۱',
          title: 'خط چاپ هفت‌وهشت‌رنگ تمام‌اتوماتیک',
          subtitle: 'دقت رجیستر اتوماتیک و دوربین بازرسی آنلاین (Web Video)',
          description:
            'مناسب چاپ روی فیلم‌های BOPP، PET، PVC، سلفون و فویل آلومینیوم با سرعت بالا و خشک‌کن‌های دوگانه کنترل‌شده.',
          specs: [
            { label: 'حداکثر عرض چاپ', value: '۱۳۰۰ میلی‌متر' },
            { label: 'سرعت خط تولید', value: 'تا ۳۰۰ متر بر دقیقه' },
            { label: 'ایستگاه رنگ', value: '۷ و ۸ رنگ + چاپ پشت و رو هم‌زمان' },
            { label: 'تست رنگ', value: 'اسپکتروفتومتر X-Rite (ΔE < 1.5)' },
          ],
        },
        {
          id: 'cylinder',
          code: '۰۲',
          title: 'خط کامل سیلندرسازی',
          subtitle: 'ساخت و حکاکی سیلندر با تجهیزات اروپایی',
          description:
            'خط کامل ساخت و حکاکی سیلندرهای روتوگراور با تجهیزات اروپایی که حداقل ۲۰ درصد قیمت تمام‌شده سیلندر را برای مشتریان کاهش می‌دهد.',
          specs: [
            { label: 'نوع خط', value: 'ساخت و حکاکی سیلندر اروپایی' },
            { label: 'صرفه‌جویی', value: 'حداقل ۲۰٪ کاهش هزینه سیلندر' },
            { label: 'خدمات مرتبط', value: 'لیتوگرافی، پروف رنگ و ساخت سیلندر' },
            { label: 'کاربرد', value: 'تأمین سیلندر خطوط چاپ روتوگراور' },
          ],
        },
        {
          id: 'sleeve-unit',
          code: '۰۳',
          title: 'خط درزگیری و Perforation / Sleeve Shrink',
          subtitle: 'تبدیل رول چاپی PVC و PETG به لیبل اسلیو آماده نصب',
          description:
            'مجهز به سنسور کنترل درز و پرفراژ عمودی و افقی با دقت زیر ۰٫۳ میلی‌متر برای دستگاه‌های اسلیور پرسرعت.',
          specs: [
            { label: 'محدوده لی‌فلت (Layflat)', value: '۳۰ تا ۲۸۰ میلی‌متر' },
            { label: 'سرعت درزگیری', value: 'تا ۴۰۰ متر بر دقیقه' },
            { label: 'پرفراژ', value: 'آسان‌بازشو درب بطری + تمام‌طول' },
            { label: 'تست کنترل', value: 'تونل بخار آزمایشگاهی برای هر بچ' },
          ],
        },
        {
          id: 'pvc-shrink-production',
          code: '۰۴',
          title: 'تولید فیلم PVC',
          subtitle: 'تولید فیلم خام PVC شرینک',
          description:
            'تولید فیلم PVC شرینک با عرض ۹۰۰ میلی‌متر و ضخامت‌های صنعتی برای لیبل اسلیو بطری‌ها و ظروف.',
          specs: [
            { label: 'عرض تولید', value: 'تا ۹۰۰ میلی‌متر' },
            { label: 'ضخامت', value: '۳۰ تا ۵۰ میکرون' },
            { label: 'کاربرد', value: 'لیبل اسلیو بطری و ظروف' },
          ],
        },
      ],
    },
    projects: {
      heroImage: '/images/machine-heliostar.jpg',
      heroImages: ['/images/azin-lineup.jpg', '/images/machine-gravure.jpg'],
      eyebrow: '',
      title: 'پروژه‌های اجرا شده برای صنایع مختلف',
      subtitle:
        'دقت رنگ، استحکام لمینت و درخشش در قفسه؛ نمونه‌هایی از چاپ و بسته‌بندی انعطاف‌پذیر برای صنایع غذایی، نوشیدنی و شوینده.',
      filterAll: 'همه پروژه‌ها',
      filters: ['بسته‌بندی غذایی', 'شرینک اسلیو', 'پاکت قهوه و خشکبار', 'شوینده و بهداشتی'],
      inspectLabel: 'مشاهده مشخصات فنی',
      clientLabel: 'کارفرما',
      materialLabel: 'ساختار فیلم',
      items: [
        {
          id: 'proj-1',
          slug: 'metallized-snack-film',
          productSlug: 'ffs-snack-metallized-roll',
          title: 'لفاف سه‌لایه متالایز اسنک و چیپس',
          category: 'بسته‌بندی غذایی',
          client: 'مزمز',
          material: 'BOPP 20μ + MET-BOPP 20μ + PE',
          image: '/images/azin-film-rolls.webp',
          content: '',
          gallery: ['/images/machine-gravure.jpg', '/images/azin-cat-snacks.jpg', '/images/azin-film-closeup.jpg', '/images/azin-qc-lab.jpg'],
          videos: [],
          summary:
            'چاپ روتوگراور ۷ و ۸ رنگ با لاک مات موضعی و مقاومت بالا در برابر نفوذ نور و اکسیژن برای حفظ تردی محصول. این ساختار سه‌لایه متالایز با سد نفوذپذیری تقویت‌شده، ثبات رنگ و چسبندگی لمینت را در خطوط بسته‌بندی پرسرعت تضمین می‌کند.',
          featured: true,
        },
        {
          id: 'proj-2',
          slug: 'shrink-beverage-sleeve',
          productSlug: 'shrink-sleeve-pvc-360',
          title: 'لیبل شرینک اسلیو ۵۵ تا ۶۰٪ برای بطری نوشیدنی',
          category: 'شرینک اسلیو',
          client: 'زمزم',
          material: 'PVC Shrink Film 45μ',
          image: '/images/product-all.webp',
          content: '',
          gallery: ['/images/product-all.webp', '/images/azin-shrink-labels.webp', '/images/azin-cat-pvc.jpg', '/images/machine-gravure.jpg'],
          videos: [],
          summary:
            'چاپ معکوس با جوهرهای مقاوم در برابر سایش و رطوبت سردخانه به همراه پرفراژ درب بطری و درزگیری دقیق.',
        },
        {
          id: 'proj-3',
          slug: 'coffee-pouch',
          productSlug: 'stand-up-zipper-pouch',
          title: 'چاپ لفاف چندلایه پلی‌استر و آلومینیوم',
          category: 'پاکت قهوه و خشکبار',
          client: 'هاراز',
          material: 'Matte BOPP + Aluminum Foil + LLDPE',
          image: '/images/product-pvc.webp',
          content: '',
          gallery: ['/images/facility-drupa.jpg', '/images/azin-cat-pouches.jpg', '/images/azin-cat-biscuits.jpg', '/images/azin-engraving-line.jpg'],
          videos: [],
          summary:
            'ساختار چهارلایه با سوپاپ یک‌طرفه خروج گاز و حس لمس مخملی (Soft-Touch Matte) جهت حفظ عطر دانه قهوه.',
        },
        {
          id: 'proj-4',
          slug: 'detergent-laminate',
          productSlug: 'high-barrier-detergent-laminate',
          title: 'لفاف بسته‌بندی پودر شوینده و کپسول لباسشویی',
          category: 'شوینده و بهداشتی',
          client: 'پاک‌نام',
          material: 'PET 12μ + High-Barrier PE 90μ',
          image: '/images/azin-shrink-labels.webp',
          content: '',
          gallery: ['/images/azin-shrink-labels.webp', '/images/azin-cat-pvc.jpg', '/images/azin-cat-bars.jpg', '/images/machine-gravure.jpg'],
          videos: [],
          summary:
            'مقاومت شیمیایی بالا در برابر مواد قلیایی و دوخت حرارتی تقویت‌شده برای اوزان بالا و خطوط پرکن اتوماتیک.',
        },
        {
          id: 'proj-5',
          slug: 'frozen-dairy-wrap',
          productSlug: 'ffs-pearlized-cold-seal-roll',
          title: 'لفاف بسته‌بندی بستنی و لبنیات سردخانه‌ای',
          category: 'بسته‌بندی غذایی',
          client: 'میهن',
          material: 'Pearlized BOPP 35μ + Cold-Seal',
          image: '/images/azin-labels-rolls.webp',
          content: '',
          gallery: ['/images/azin-film-rolls.webp', '/images/azin-film-closeup.jpg', '/images/azin-cat-biscuits.jpg', '/images/azin-qc-lab.jpg'],
          videos: [],
          summary:
            'مجهز به چسب سرد (Cold Seal) جهت بسته‌بندی بدون حرارت و حفظ بافت محصولات منجمد در زنجیره سرد.',
        },
      ],
    },
    whyUs: {
      eyebrow: '',
      title: 'مزیت‌های رقابتی آذین چاپ',
      subtitle:
        'ترکیب ماشین‌آلات اروپایی و آسیایی، خط کامل سیلندرسازی در محل کارخانه و آزمایشگاه کنترل کیفیت؛ همه در مجموعهٔ صنعتی آذین چاپ البرز در قزوین.',
      items: [
        {
          num: '۰۱',
          title: 'خط کامل سیلندرسازی اروپایی (۲۰٪ صرفه‌جویی)',
          description:
            'به دلیل مجهز بودن به خط ساخت و حکاکی سیلندر، حداقل ۲۰ درصد قیمت تمام‌شده سیلندر نسبت به سایر شرکت‌ها برای مشتریان کاهش می‌یابد.',
        },
        {
          num: '۰۲',
          title: 'تأمین بی‌واسطه فیلم PVC شرینک از تولیدکننده',
          description:
            'خودکفایی در تولید فیلم خام PVC شرینک تک‌لایه و دولایه با ۱۰۰٪ مواد اولیه مناسب و شرینک‌پذیری تا ۵۸٪ برای لیبل و کپ‌سیل.',
        },
        {
          num: '۰۳',
          title: 'چاپ روتوگراور ۷ و ۸ رنگ و لمینت چندلایه',
          description:
            'چاپ ۷ و ۸ رنگ و لمینت چندلایهٔ فیلم برای صنایع غذایی، لبنی، دارویی و شوینده.',
        },
        {
          num: '۰۴',
          title: 'واحد طراحی و گرافیک تخصصی بسته‌بندی',
          description:
            'طراحی و ویرایش تخصصی طرح‌های ارسالی مشتریان توسط گرافیست‌های آشنا به استانداردهای چاپ روتوگراور و شرینک اسلیو.',
        },
        {
          num: '۰۵',
          title: 'بسته‌بندی و تحویل در ۳ حالت درخواستی',
          description:
            'امکان تحویل سفارش‌ها مطابق نوع محصول و درخواست کارفرما به سه صورت پالت، کیسه پالت و کارتن.',
        },
        {
          num: '۰۶',
          title: 'برندهای مشتری آذین چاپ',
          description:
            'از مشتریان این مجموعه: تبرک، کاله، میهن، پگاه، زرین غزال (دایتی)، کشت و صنعت کوروش، اویلا، فامیلا، سمیرا، بینالود، بیدستان، می‌ماس، اتکا، مجید، پرژک و معجزه.',
        },
      ],
    },
    catalog: {
      eyebrow: '',
      title: 'کاتالوگ فنی ساختارهای فیلم و خدمات چاپ آذین چاپ',
      subtitle:
        'مشخصات کامل ضخامت فیلم‌ها، ساختارهای لمینت، ابعاد پاکت‌های استاندارد و راهنمای آماده‌سازی فایل‌های پیش‌ازچاپ را دریافت کنید.',
      button: 'دانلود کاتالوگ فنی (PDF)',
      downloadPdfLabel: 'دانلود کاتالوگ فنی (PDF)',
      fileMeta: 'PDF / 4.2 MB — نسخه به‌روزرسانی ۱۴۰۵',
    },
    timeline: {
      eyebrow: '',
      title: 'از فایل طراحی تا تحویل رول و پاکت نهایی',
      subtitle:
        'فرآیند مرحله‌به‌مرحلهٔ تولید، از بررسی فایل طراحی تا تحویل رول و پاکت نهایی به خط تولید شما.',
      steps: [
        {
          step: '۰۱',
          title: 'ارسال فایل و مشاوره مشتری',
          duration: '۱ تا ۲ روز کاری',
          description: 'بررسی فایل طراحی توسط واحد گرافیک و تأیید ساختار فیلم (PVC / OPP / PET / CPP).',
        },
        {
          step: '۰۲',
          title: 'ساخت لاشه سیلندر',
          duration: 'مرحله آماده‌سازی',
          description: 'تولید و بالانس دقیق لاشه فلزی سیلندر متناسب با عرض ماشین چاپ.',
        },
        {
          step: '۰۳',
          title: 'آبکاری و حکاکی سیلندر',
          duration: '۴ تا ۱۰ روز کاری',
          description: 'مس‌اندازی، حکاکی لیزری/الکترومکانیکی روی خط اروپایی و روکش کروم سخت.',
        },
        {
          step: '۰۴',
          title: 'تهیه پروف و تحویل سیلندر چاپ',
          duration: 'تأیید نهایی رنگ',
          description: 'تهیه نمونه پروف رنگ، تأیید مشتری و ارسال سیلندر به سالن چاپ روتوگراور.',
        },
        {
          step: '۰۵',
          title: 'چاپ و لمینت',
          duration: '۱۰ تا ۱۵ روز کاری',
          description: 'چاپ روتوگراور ۷ و ۸ رنگ و لمینت چندلایه فیلم‌های BOPP، PET، CPP، PVC و فویل آلومینیوم.',
        },
        {
          step: '۰۶',
          title: 'برش و اسلیت',
          duration: 'کنترل رجیستر و تنش',
          description: 'برش دقیق رول‌ها برای لیبل‌انداز اتوماتیک یا برش‌خورده برای سیستم دستی و پرفراژ اسلیو.',
        },
        {
          step: '۰۷',
          title: 'بسته‌بندی و ارسال',
          duration: 'پالت / کیسه پالت / کارتن',
          description: 'بسته‌بندی سفارش در ۳ حالت درخواستی مشتری (پالت، کیسه پالت و کارتن) و ارسال به خط تولید.',
        },
        {
          step: '۰۸',
          title: 'مرحله تکمیلی',
          duration: 'در انتظار تأیید',
          description: 'عنوان و شرح این مرحله پس از تأیید تیم فنی تکمیل و اعلام می‌شود.',
          pending: true,
        },
      ],
    },
    contact: {
      heroImage: '/images/machine-heliostar.jpg',
      heroImages: ['/images/facility-drupa.jpg', '/images/azin-qc-lab.jpg'],
      eyebrow: '',
      title: 'ثبت درخواست استعلام قیمت و مشاوره فنی',
      subtitle:
        'کارشناسان فنی و فروش آذین چاپ البرز آماده بررسی مشخصات بسته‌بندی شما و ارائه پیش‌فاکتور دقیق هستند.',
      addressLabel: 'آدرس کارخانه',
      addressValue: 'قزوین، شهرک صنعتی کاسپین ۱، میدان دهخدا، خیابان نهم — صندوق پستی: ۳۴۴۵۱-۸۱۵۶',
      phoneLabel: 'شماره تماس شرکت',
      phoneValue: 'کارخانه: ۰۲۸-۳۲۸۴۸۱۶۴-۷ (فاکس: ۳۲۸۴۸۱۶۷)  |  دفتر تهران: ۰۲۱۶۶۰۱۶۹۴۴',
      emailLabel: 'پست الکترونیک',
      emailValue: 'info@azinchap.ir',
      hoursLabel: 'ساعات پاسخگویی',
      hoursValue: 'شنبه تا چهارشنبه ۸:۰۰ الی ۱۷:۰۰  |  پنج‌شنبه ۸:۰۰ الی ۱۳:۰۰',
      formTitle: 'فرم ثبت استعلام تخصصی',
      nameLabel: 'نام و نام خانوادگی *',
      namePlaceholder: 'مثلاً: علی رضایی',
      companyLabel: 'نام شرکت یا برند *',
      companyPlaceholder: 'مثلاً: کاله',
      phoneInputLabel: 'شماره تماس مستقیم *',
      phonePlaceholder: 'مثلاً: ۰۹۱۲۳۴۵۶۷۸۹',
      emailInputLabel: 'پست الکترونیک (اختیاری)',
      emailPlaceholder: 'name@company.com',
      productLabel: 'نوع محصول یا ساختار فیلم',
      productPlaceholder: 'مثلاً: تولید فیلم PVC شرینک، چاپ لیبل OPP / BOPP، پلی‌استر ۵۵ تا ۶۰٪ شرینک...',
      quantityLabel: 'تیراژ یا وزن تقریبی',
      quantityPlaceholder: 'مثلاً: ۵۰۰ کیلوگرم یا ۵۰٬۰۰۰ عدد',
      messageLabel: 'توضیحات فنی و ابعاد',
      messagePlaceholder: 'ابعاد تقریبی، نوع دستگاه بسته‌بندی یا توضیحات فنی مورد نظر...',
      submitButton: 'ارسال درخواست استعلام',
      successMessage:
        'درخواست شما ثبت شد. کارشناسان فنی آذین چاپ به‌زودی با شما تماس می‌گیرند.',
      errors: {
        name: 'نام و نام خانوادگی خود را وارد کنید (حداقل ۲ کاراکتر).',
        company: 'نام شرکت یا برند را وارد کنید.',
        phone: 'شماره تماس باید حداقل ۷ رقم باشد.',
        email: 'پست الکترونیک باید به‌صورت name@company.com باشد.',
      },
    },
    testimonials: {
      eyebrow: '',
      title: 'اعتماد مدیران تولید و خرید صنایع کشور',
      subtitle:
        'تجربه همکاری برندهای غذایی، لبنی و بهداشتی با واحدهای چاپ و کنترل کیفیت آذین چاپ البرز.',
      items: [
        {
          id: 't-1',
          name: 'مهندس فرهاد رضایی',
          role: 'مدیر زنجیره تأمین',
          company: 'گروه صنایع غذایی کاسپین',
          quote:
            'ثبات رنگ در پارت‌های مختلف و دقت عرض برش رول‌ها باعث شد سرعت خطوط بسته‌بندی افقی ما بدون توقف و ضایعات حفظ شود.',
        },
        {
          id: 't-2',
          name: 'سارا محمدی',
          role: 'مدیر توسعه محصول و برند',
          company: 'شرکت نوشیدنی‌های طبیعی البرز',
          quote:
            'کیفیت چاپ و جمع‌شوندگی لیبل‌های شرینک اسلیو روی بطری‌های با انحنای زیاد کاملاً بی‌نقص و مطابق نمونه تأیید شده بود.',
        },
        {
          id: 't-3',
          name: 'مهندس امیرحسین کریمی',
          role: 'مدیر کارخانه',
          company: 'مجتمع تولیدی پاک‌شیمی',
          quote:
            'پشتیبانی فنی پیش از چاپ و پایبندی دقیق به زمان تحویل قراردادها، آذین چاپ را به شریک مطمئن بسته‌بندی ما تبدیل کرده است.',
        },
      ],
    },
    categories: {
      eyebrow: '',
      title: 'راهکارهای تخصصی برای هر نوع بسته‌بندی',
      subtitle:
        'طراحی ساختار فیلم بر اساس ویژگی‌های فیزیکی، شیمیایی و شرایط ماندگاری محصول شما.',
      allLabel: 'همه محصولات',
      items: [
        {
          id: 'pouch',
          specCode: 'SPEC // 01',
          title: 'چاپ و لمینت پلی‌استر (PET) و CPP چندلایه',
          shortLabel: 'پلی‌استر (PET) و CPP',
          subtitle: 'مناسب قهوه، خشکبار، ادویه، چای و غذای حیوانات خانگی',
          description:
            'ایستایی عالی در قفسه فروشگاه با قابلیت نصب زیپ کیپ، سوپاپ یک‌طرفه و پنجره شفاف.',
          films: ['MATTE BOPP', 'MET-PET', 'LLDPE'],
        },
        {
          id: 'sleeve',
          specCode: 'SPEC // 02',
          title: 'لیبل‌های شرینک اسلیو (55–60% Shrink Sleeve)',
          shortLabel: 'لیبل شرینک اسلیو',
          subtitle: 'مناسب بطری‌های لبنیات، آبمیوه، نوشابه و ظروف شوینده',
          description:
            'پوشش کامل بدنه و درب بطری با مقاومت بالا در برابر رطوبت و ضربه در زنجیره سرد.',
          films: ['PVC 30-50μ', 'PETG 45μ'],
        },
        {
          id: 'roll',
          specCode: 'SPEC // 03',
          title: 'رول‌های بسته‌بندی اتوماتیک (Form-Fill-Seal Rolls)',
          shortLabel: 'رول‌های FFS',
          subtitle: 'مناسب خطوط بسته‌بندی عمودی و افقی پرسرعت',
          description:
            'تولید شده با ضریب اصطکاک کنترل‌شده (COF) جهت حرکت روان روی یقه دستگاه‌های بسته‌بندی.',
          films: ['BOPP', 'CPP', 'PEARL BOPP'],
        },
        {
          id: 'laminate',
          specCode: 'SPEC // 04',
          title: 'لفاف‌های با مانعیت بالا (High-Barrier Laminates)',
          shortLabel: 'لفاف‌های با مانعیت بالا',
          subtitle: 'مناسب محصولات حساس به اکسیژن، رطوبت و اشعه UV',
          description:
            'ساختارهای چندلایه دارای فویل آلومینیوم یا فیلم‌های متالایز برای حداکثر ماندگاری.',
          films: ['PET / AL / PE', 'BOPP / MET-PET / PE'],
        },
      ],
    },
    products: {
      heroImage: '/images/machine-gravure.jpg',
      heroImages: ['/images/azin-lineup.jpg', '/images/azin-film-rolls.webp'],
      eyebrow: '',
      title: 'محصولات و ساختارهای مهندسی بسته‌بندی',
      subtitle:
        'انتخاب و بررسی مشخصات فنی پاکت‌ها، لیبل‌های شرینک اسلیو، رول‌های FFS و لفاف‌های چندلایه با مانعیت بالا.',
      viewDetailLabel: 'بررسی مشخصات و ساختار',
      requestQuoteLabel: 'استعلام این محصول',
      backToCatalogLabel: 'بازگشت به کاتالوگ محصولات',
      structureLabel: 'ساختار لایه‌ها',
      thicknessLabel: 'ضخامت کل',
      barrierLabel: 'شاخص مانعیت (Barrier)',
      minOrderLabel: 'حداقل تیراژ سفارش',
      applicationsLabel: 'کاربردهای صنعتی',
      items: [
        {
          slug: 'stand-up-zipper-pouch',
          category: 'pouch',
          categoryLabel: 'پلی‌استر (PET) و CPP',
          specCode: 'P-01',
          title: 'چاپ لفاف چندلایه پلی‌استر (PET) و آلومینیوم (۳۰ و ۳۵ میکرون)',
          subtitle: 'چهارلایه یا سه‌لایه با قابلیت نصب زیپ کیپ، پرفراژ Easy-Tear و سوپاپ خروج گاز',
          summary:
            'طراحی‌شده برای حفظ حداکثری عطر و تردی محصول در قفسه فروشگاه با ایستایی دقیق کف کاست‌دار و چاپ روتوگراور ۷ و ۸ رنگ.',
          image: '/images/azin-labels-rolls.webp',
          gallery: ['/images/azin-labels-rolls.webp', '/images/azin-cat-pouches.jpg', '/images/machine-gravure.jpg', '/images/azin-qc-lab.jpg'],
          layerStructure: 'Matte BOPP 20μ + AL 7μ / MET-PET 12μ + LLDPE 80μ',
          thickness: '۱۰۰ الی ۱۳۵ میکرون (μ)',
          barrierSpec: 'OTR < 1.0 cc/m²·day | WVTR < 0.8 g/m²·day',
          minOrder: '۱۰٬۰۰۰ عدد پاکت اختصاصی',
          applications: ['دانه و پودر قهوه تخصصی', 'آجیل و خشکبار صادراتی', 'چای و دمنوش‌های گیاهی', 'غذای حیوانات خانگی'],
          specs: [
            { label: 'نوع چاپ', value: 'روتوگراور ۸ رنگ + لاک مات مخملی یا موضعی' },
            { label: 'نوع دوخت', value: 'کاست ایستاده (Doypack) + زیپ فشاری' },
            { label: 'تجهیزات جانبی', value: 'سوپاپ یک‌طرفه، اسلات آویز، گوشه گرد' },
            { label: 'استاندارد تماس غذایی', value: 'چسب Solventless گرید غذایی ISO 22000' },
          ],
        },
        {
          slug: 'three-side-seal-vacuum-pouch',
          category: 'pouch',
          categoryLabel: 'پلی‌استر (PET) و CPP',
          specCode: 'P-02',
          title: 'پاکت سه‌طرف دوخت وکیوم و پاستوریزه',
          subtitle: 'مقاوم در برابر خلأ، انجماد و دمای پاستوریزاسیون تا ۹۵ درجه سانتی‌گراد',
          summary:
            'ساختار PA/PE و PET/PA/PE با شفافیت یا چاپ معکوس جهت بسته‌بندی فرآورده‌های پروتئینی، ترشیجات و مواد غذایی آماده.',
          image: '/images/product-pvc.webp',
          gallery: ['/images/product-pvc.webp', '/images/azin-cat-metalized.jpg', '/images/facility-drupa.jpg', '/images/azin-qc-lab.jpg'],
          layerStructure: 'PET 12μ + Nylon (BOPA) 15μ + Cast PP / LLDPE 70μ',
          thickness: '۹۰ الی ۱۲۰ میکرون (μ)',
          barrierSpec: 'OTR < 18 cc/m²·day | مقاومت حرارتی تا ۱۲۱°C (در مدل ریتورت)',
          minOrder: '۱۵٬۰۰۰ عدد یا ۳۰۰ کیلوگرم',
          applications: ['فرآورده‌های پروتئینی و سوسیس', 'زیتون و ترشیجات صنعتی', 'پنیر و لبنیات وکیوم', 'سبزیجات منجمد'],
          specs: [
            { label: 'مقاومت سوراخ‌شدگی', value: 'تقویت‌شده با لایه پلی‌آمید (BOPA)' },
            { label: 'استحکام دوخت', value: 'بیش از ۴۵ نیوتن بر ۱۵ میلی‌متر' },
            { label: 'شفافیت', value: 'امکان تولید تمام شفاف یا چاپ معکوس' },
            { label: 'کنترل کیفیت', value: 'تست نشتی در محفظه خلأ' },
          ],
        },
        {
          slug: 'shrink-sleeve-pvc-360',
          category: 'sleeve',
          categoryLabel: 'لیبل شرینک اسلیو',
          specCode: 'S-01',
          title: 'لیبل شرینک اسلیو PVC با جمع‌شوندگی ۵۵ تا ۶۰٪',
          subtitle: 'پوشش کامل بدنه و درب بطری با پرفراژ آسان‌بازشو (Tamper-Evident)',
          summary:
            'چاپ معکوس روتوگراور با مرکب‌های مقاوم در برابر رطوبت و سایش، درزگیری لیزری یکنواخت و جمع‌شوندگی عرضی ۵۵ تا ۶۰ درصد.',
          image: '/images/azin-shrink-labels.webp',
          gallery: ['/images/azin-shrink-labels.webp', '/images/azin-cat-pvc.jpg', '/images/azin-film-rolls.webp', '/images/machine-gravure.jpg'],
          layerStructure: 'PVC Cast Shrink Film (TD Shrink 55-60%)',
          thickness: '۳۰، ۳۵ الی ۵۰ میکرون (μ)',
          barrierSpec: 'مقاومت کامل در برابر بخار آب و زنجیره سرد ۴°C',
          minOrder: '۳۰۰ کیلوگرم رول یا ۵۰٬۰۰۰ عدد شیت/برش',
          applications: ['بطری‌های دوغ، شیر و آبمیوه', 'نوشابه‌های گازدار و انرژی‌زا', 'بطری‌های سس و سرکه', 'پلمپ درب ظروف دارویی'],
          specs: [
            { label: 'ضریب جمع‌شوندگی', value: '۵۵٪ تا ۶۰٪ در جهت عرضی (TD)' },
            { label: 'پرفراژ', value: 'پرفراژ عمودی و افقی درب بطری' },
            { label: 'جبران اعوجاج', value: 'Pre-Distortion مهندسی پیش‌ازچاپ' },
            { label: 'نوع تحویل', value: 'رول پیوسته برای اسلیور اتوماتیک' },
          ],
        },
        {
          slug: 'shrink-sleeve-petg-high-contour',
          category: 'sleeve',
          categoryLabel: 'لیبل شرینک اسلیو',
          specCode: 'S-02',
          title: 'لیبل شرینک اسلیو PETG با انحنای بالا',
          subtitle: 'جمع‌شوندگی تا ۷۸٪ برای بطری‌های با فرم‌های خاص و کمر باریک',
          summary:
            'فیلم PETG دوستدار محیط زیست و قابل بازیافت با شفافیت کریستالی و تطابق کامل روی ظروف آرایشی، بهداشتی و نوشیدنی‌های لوکس.',
          image: '/images/azin-cat-pvc.jpg',
          gallery: ['/images/product-all.webp', '/images/azin-cat-pet.jpg', '/images/azin-shrink-labels.webp', '/images/azin-film-closeup.jpg'],
          layerStructure: 'High-Shrink PETG Film (TD Shrink up to 78%)',
          thickness: '۴۵ الی ۵۰ میکرون (μ)',
          barrierSpec: 'مقاومت شیمیایی بالا در برابر الکل و مواد شوینده',
          minOrder: '۴۰۰ کیلوگرم',
          applications: ['بطری‌های شامپو و آرایشی', 'ظروف شوینده با دسته و انحنا', 'بطری‌های شیشه‌ای نوشیدنی'],
          specs: [
            { label: 'نرخ شرینک', value: 'تا ۷۸٪ عرضی با حداقل جمع‌شدگی طولی' },
            { label: 'براقیت سطح', value: 'شفافیت بالا + قابلیت متالیک سرد' },
            { label: 'درزگیری', value: 'حلالی دقیق بدون موج یا بازشدگی در تونل بخار' },
            { label: 'قابلیت بازیافت', value: 'سازگار با گرید بازیافت بطری PET' },
          ],
        },
        {
          slug: 'ffs-snack-metallized-roll',
          category: 'roll',
          categoryLabel: 'رول‌های FFS',
          specCode: 'R-01',
          title: 'رول بسته‌بندی اتوماتیک اسنک و چیپس (FFS)',
          subtitle: 'حرکت روان روی یقه دستگاه‌های VFFS با ضریب اصطکاک کنترل‌شده',
          summary:
            'لفاف دولایه یا سه‌لایه متالایز مخصوص خطوط پرسرعت چیپس، پفک، بیسکویت و غلات صبحانه با دوخت حرارتی سریع.',
          image: '/images/product-opp.webp',
          gallery: ['/images/product-opp.webp', '/images/azin-cat-snacks.jpg', '/images/machine-gravure.jpg', '/images/azin-print-closeup.jpg'],
          layerStructure: 'BOPP 20μ + MET-BOPP 20μ / MET-PET 12μ + CPP 25μ',
          thickness: '۴۰ الی ۶۵ میکرون (μ)',
          barrierSpec: 'OTR < 1.5 cc/m²·day | ممانعت ۹۹٫۸٪ از نور UV',
          minOrder: '۴۰۰ کیلوگرم',
          applications: ['چیپس سیب‌زمینی و اسنک‌های حجیم', 'بیسکویت، ویفر و کیک', 'ماکارونی و حبوبات'],
          specs: [
            { label: 'ضریب اصطکاک (COF)', value: '۰٫۱۸ الی ۰٫۲۵ کالیبره‌شده' },
            { label: 'سرعت خط سازگار', value: 'تا ۱۲۰ بسته در دقیقه' },
            { label: 'قطر بوبین', value: '۷۶ میلی‌متر یا ۱۵۲ میلی‌متر' },
            { label: 'کنترل فوتوسل', value: 'چاپ علامت چشمی با کنتراست دقیق' },
          ],
        },
        {
          slug: 'ffs-pearlized-cold-seal-roll',
          category: 'roll',
          categoryLabel: 'رول‌های FFS',
          specCode: 'R-02',
          title: 'رول صدفی چسب‌سرد (Cold-Seal) بستنی و شکلات',
          subtitle: 'بسته‌بندی بدون نیاز به حرارت جهت جلوگیری از ذوب شدن محصول',
          summary:
            'تولیدشده روی فیلم BOPP صدفی حباب‌دار با پوشش رجیستر چسب سرد لاتکس/آکریلیک و لاک رهایی‌دهنده (Release Lacquer).',
          image: '/images/azin-film-rolls.webp',
          gallery: ['/images/azin-film-rolls.webp', '/images/azin-film-closeup.jpg', '/images/azin-cat-bars.jpg', '/images/facility-drupa.jpg'],
          layerStructure: 'Pearlized BOPP 35μ + Pattern Cold-Seal Coating',
          thickness: '۳۵ الی ۴۵ میکرون (μ)',
          barrierSpec: 'چسبندگی آنی در دمای محیط و پایداری در دمای منفی ۱۸ درجه سانتی‌گراد',
          minOrder: '۵۰۰ کیلوگرم',
          applications: ['بستنی‌های چوبی و لیوانی', 'شکلات و تافی‌های حساس به حرارت', 'ویفرهای روکش‌دار'],
          specs: [
            { label: 'دمای دوخت', value: 'فشاری در دمای محیط (بدون المنت حرارتی)' },
            { label: 'سرعت خط', value: 'تا ۳۰۰ بسته در دقیقه (Flow-Pack)' },
            { label: 'رجیستر چسب', value: 'اعمال موضعی دقیق روی نواحی دوخت' },
            { label: 'بهداشت', value: 'عاری از بوی نامطبوع و ایمن برای مواد غذایی' },
          ],
        },
        {
          slug: 'high-barrier-alu-laminate',
          category: 'laminate',
          categoryLabel: 'لفاف‌های با مانعیت بالا',
          specCode: 'L-01',
          title: 'لفاف چهارلایه فویل آلومینیوم (High-Barrier Foil)',
          subtitle: 'حداکثر سد نفوذپذیری اکسیژن و رطوبت برای صنایع دارویی و پودرها',
          summary:
            'ترکیب فویل آلومینیوم خالص با لایه‌های پلی‌استر و پلی‌اتیلن جهت بسته‌بندی ساشه‌های دارویی، پودرهای فوری و مکمل‌های ورزشی.',
          image: '/images/azin-cat-metalized.jpg',
          gallery: ['/images/azin-cat-metalized.jpg', '/images/azin-cat-bars.jpg', '/images/facility-drupa.jpg', '/images/azin-qc-lab.jpg'],
          layerStructure: 'PET 12μ + PE 15μ + AL Foil 9μ + LLDPE 50μ',
          thickness: '۸۵ الی ۱۱۵ میکرون (μ)',
          barrierSpec: 'OTR ≈ 0.00 cc/m²·day | WVTR ≈ 0.00 g/m²·day',
          minOrder: '۴۰۰ کیلوگرم',
          applications: ['ساشه‌های دارویی و مکمل‌ها', 'پودر کاپوچینو و نسکافه ۳ در ۱', 'ادویه‌جات و عصاره‌های غذایی'],
          specs: [
            { label: 'ضخامت فویل', value: '۷ تا ۹ میکرون بدون پین‌هول' },
            { label: 'کیورینگ', value: '۴۸ ساعت پخت در اتاق کنترل دما' },
            { label: 'مقاومت اسیدی', value: 'قابل ارائه با لایه EAA یا Surlyn' },
            { label: 'تأییدیه', value: 'منطبق با GMP و ISO 22000' },
          ],
        },
        {
          slug: 'high-barrier-detergent-laminate',
          category: 'laminate',
          categoryLabel: 'لفاف‌های با مانعیت بالا',
          specCode: 'L-02',
          title: 'لفاف مقاوم شیمیایی شوینده و کپسول لباسشویی',
          subtitle: 'مقاومت بالا در برابر مواد قلیایی، اسانس‌ها و فشار سقوط',
          summary:
            'ساختار تقویت‌شده PET/PE و BOPP/PE با ضخامت دوخت بالا برای بسته‌بندی پودرهای ماشین لباسشویی و محصولات بهداشتی سنگین.',
          image: '/images/product-all.webp',
          gallery: ['/images/azin-cat-pvc.jpg', '/images/product-pvc.webp', '/images/machine-gravure.jpg', '/images/azin-qc-lab.jpg'],
          layerStructure: 'PET 12μ + High-Tensile Co-Ex PE 90μ',
          thickness: '۱۰۰ الی ۱۳۰ میکرون (μ)',
          barrierSpec: 'مقاوم در برابر مهاجرت اسانس و پارگی در حمل‌ونقل',
          minOrder: '۵۰۰ کیلوگرم',
          applications: ['پودر و ژل ماشین لباسشویی', 'قرص ماشین ظرفشویی', 'کود و سموم کشاورزی گرانوله'],
          specs: [
            { label: 'استحکام کششی', value: 'تحمل بار تا ۵ کیلوگرم در سقوط آزمایشگاهی' },
            { label: 'مقاومت مرکب', value: 'چاپ معکوس محافظت‌شده بین دو لایه فیلم' },
            { label: 'ضد الکتریسیته ساکن', value: 'آنتی‌استاتیک برای جلوگیری از چسبیدن پودر به دوخت' },
            { label: 'عرض رول', value: 'تا ۱۳۰۰ میلی‌متر با دقت برش ±۰٫۵ میلی‌متر' },
          ],
        },
      ],
    },
    brands: {
      eyebrow: '',
      title: 'برندهایی که به کیفیت چاپ ما اعتماد کرده‌اند',
      subtitle:
        'همکاری مستمر با بیش از ۲۴۰ واحد تولیدی در حوزه‌های صنایع غذایی، نوشیدنی، لبنیات، دارویی و شوینده.',
      list: [
        { name: 'تبرک', sector: 'صنایع غذایی' },
        { name: 'کاله', sector: 'لبنیات و پروتئین' },
        { name: 'میهن', sector: 'لبنیات و بستنی' },
        { name: 'پگاه', sector: 'لبنیات' },
        { name: 'اویلا', sector: 'لبنیات' },
        { name: 'فامیلا', sector: 'لبنیات' },
        { name: 'زر ماکارون', sector: 'صنایع غذایی' },
        { name: 'کشت و صنعت کوروش', sector: 'گروه صنعتی غذایی' },
      ],
    },
    blog: {
      heroImage: '/images/machine-gravure.jpg',
      heroImages: ['/images/azin-lineup.jpg', '/images/facility-drupa.jpg'],
      eyebrow: '',
      title: 'مقالات تخصصی مهندسی چاپ و فیلم‌های پلیمری',
      subtitle:
        'بررسی فنی تکنولوژی‌های چاپ، انتخاب ساختار فیلم و استانداردهای روز صنعت بسته‌بندی انعطاف‌پذیر.',
      readMore: 'مطالعه مقاله کامل',
      allCategoriesLabel: 'همه مقالات',
      searchPlaceholder: 'جست‌وجو در مقالات (مثلاً: روتوگراور، لمینت، شرینک)…',
      emptySearch: 'مقاله‌ای با این عبارت یافت نشد. عبارت دیگری جست‌وجو کنید یا فیلتر را بازنشانی کنید.',
      items: [
        {
          id: 'blog-1',
          category: 'مهندسی مواد و لمینت',
          date: '۱۸ آبان ۱۴۰۵',
          readTime: '۶ دقیقه مطالعه',
          title: 'مقایسه لمینت بدون حلال (Solventless) و حلالی در بسته‌بندی مواد غذایی',
          excerpt:
            'بررسی تفاوت‌های ساختاری، ایمنی بهداشتی، سرعت کیورینگ و کاربرد هر روش در تولید لفاف‌های چندلایه غذایی.',
          content:
            'در صنعت بسته‌بندی انعطاف‌پذیر مدرن، انتخاب سیستم لمینت مناسب نقش تعیین‌کننده‌ای در ایمنی محصول و هزینه تمام‌شده دارد. لمینت بدون حلال (Solventless) به دلیل حذف کامل ترکیبات آلی فرار (VOC)، ایمنی بسیار بالایی برای تماس غیرمستقیم با مواد غذایی فراهم می‌کند و مصرف انرژی خشک‌کن را به صفر می‌رساند. در مقابل، برای ساختارهای بسیار حساس نظیر بسته‌بندی‌های استریل یا محصولات اسیدی با فویل آلومینیوم، لمینت حلالی همچنان بالاترین مقاومت شیمیایی و حرارتی را ارائه می‌دهد.',
          image: '/images/facility-drupa.jpg',
          featured: true,
        },
        {
          id: 'blog-2',
          category: 'تکنولوژی چاپ',
          date: '۴ آبان ۱۴۰۵',
          readTime: '۴ دقیقه مطالعه',
          title: 'چرا چاپ روتوگراور انتخاب اول تیراژهای بالا در صنعت بسته‌بندی است؟',
          excerpt:
            'تحلیل دوام سیلندرهای حکاکی‌شده، یکنواختی انتقال مرکب و دقت بازتولید ترام‌های ظریف در چاپ گراور.',
          content:
            'چاپ روتوگراور به دلیل انتقال مستقیم مرکب از سلول‌های حکاکی‌شده روی سیلندر فولادی به سطح فیلم، قادر است تراکم رنگ یکنواختی را از اولین متر تا آخرین متر یک سفارش چندصدهزار متری حفظ کند. علاوه بر این، امکان استفاده هم‌زمان از رنگ‌های پنتون، لاک‌های مات موضعی و مرکب‌های متالیک، این روش را به استاندارد طلایی برندهای بزرگ تبدیل کرده است.',
          image: '/images/machine-gravure.jpg',
        },
        {
          id: 'blog-3',
          category: 'شرینک اسلیو',
          date: '۲۲ مهر ۱۴۰۵',
          readTime: '۵ دقیقه مطالعه',
          title: 'نکات کلیدی طراحی گرافیک برای لیبل‌های شرینک اسلیو بدون اعوجاج',
          excerpt:
            'چگونه میزان جمع‌شوندگی فیلم PVC و PETG را پیش از چاپ در طراحی قالب بطری محاسبه کنیم؟',
          content:
            'هنگامی که یک لیبل شرینک اسلیو وارد تونل بخار یا هوای گرم می‌شود، در نقاط دارای انحنای بیشتر بطری جمع‌شوندگی بیشتری رخ می‌دهد. جبران‌سازی (Pre-distortion) گرافیک در مرحله پیش‌ازچاپ تضمین می‌کند که لوگو، بارکد و تایپوگرافی پس از شرینک کاملاً متناسب و بدون کشیدگی دیده شوند.',
          image: '/images/azin-shrink-labels.webp',
        },
        {
          id: 'blog-4',
          category: 'مهندسی مواد و لمینت',
          date: '۱۰ مهر ۱۴۰۵',
          readTime: '۵ دقیقه مطالعه',
          title: 'نقش ضریب اصطکاک (COF) در افزایش راندمان دستگاه‌های بسته‌بندی پرسرعت',
          excerpt:
            'چگونه تنظیم نادرست COF باعث چروک شدن فیلم یا گیر کردن رول روی یقه دستگاه‌های VFFS می‌شود؟',
          content:
            'ضریب اصطکاک بین سطح داخلی لفاف و یقه فلزی دستگاه بسته‌بندی باید در بازه ۰٫۱۸ تا ۰٫۲۵ کالیبره شود. در آزمایشگاه کنترل کیفیت آذین چاپ البرز، تمام رول‌های تولیدی پیش از ارسال تحت تست COF دینامیک و استاتیک قرار می‌گیرند تا خطوط بسته‌بندی مشتری بدون توقف کار کنند.',
          image: '/images/product-opp.webp',
        },
      ],
    },
    certificates: {
      heroImage: '/images/award-1.jpg',
      heroImages: ['/images/award-2.jpg', '/images/award-3.jpg'],
      eyebrow: '',
      title: 'گواهی‌ها و استانداردهای موجود',
      subtitle:
        'در این بخش، گواهی‌ها و استانداردهایی معرفی می‌شوند که مدارک معتبر آن‌ها در اختیار شرکت است.',
      note: '',
      // No certificate item is listed: the project holds no valid certificate
      // document for ISO 9001, ISO 22000, HACCP, or GMP (the previously used
      // images are festival trophies, not certificates). Sections guarded by
      // items.length stay hidden until a real document is added here.
      items: [],
      auditTitle: 'پروتکل‌های کنترل و ممیزی سالانه کارخانه',
      auditItems: [
        {
          title: 'ردیابی کامل بچ‌های مواد اولیه (Full Lot Traceability)',
          detail: 'تمامی رول‌های فیلم، مرکب و چسب با کد بچ منحصربه‌فرد از زمان ورود تا تحویل پاکت یا رول نهایی ثبت می‌شوند.',
        },
        {
          title: 'تست آزمایشگاهی حلال باقیمانده (Residual Solvent GC Test)',
          detail: 'پایش منظم میزان حلال باقیمانده در ساختارهای لمینت حلالی مطابق با حدود مجاز استانداردهای غذایی اروپا و ایران.',
        },
        {
          title: 'کالیبراسیون سالانه اسپکتروفتومتر و تجهیزات تست',
          detail: 'تطبیق دلتا-ای (ΔE < 1.5) رنگ‌ها و کالیبراسیون دوره‌ای دستگاه‌های تست کشش، دوخت و ضخامت‌سنج.',
        },
      ],
      milestonesEyebrow: '',
      milestonesTitle: 'مسیر رشد و استانداردسازی آذین چاپ البرز',
      milestones: [
        { year: '۱۳۸۸', title: 'تأسیس شرکت صنایع بسته‌بندی آذین چاپ البرز', desc: 'تأسیس کامل‌ترین مجموعه تخصصی تولید فیلم PVC شرینک با عرض ۹۰۰ میلی‌متر (به‌عنوان تنها تولیدکننده در ایران).' },
        { year: '۱۳۹۰', title: 'راه‌اندازی خط کامل سیلندرسازی اروپایی', desc: 'تجهیز کارخانه به ماشین‌آلات حکاکی سیلندر و کاهش حداقل ۲۰٪ هزینه تمام‌شده سیلندر برای مشتریان.' },
        { year: '۱۳۹۷', title: 'توسعه خطوط چاپ روتوگراور ۷ و ۸ رنگ و لمینت', desc: 'گسترش چاپ و لمینت چندلایه فیلم‌های BOPP، CPP، PET، PE، کاغذ و فویل آلومینیوم.' },
        { year: '۱۴۰۵', title: 'برنده تندیس‌های زرین و شریک برندهای پیشرو', desc: 'انتخاب به‌عنوان برترین چاپخانه در جشنواره‌های صنعت چاپ ایران و همکاری با برندهای تبرک، کاله، پگاه، اویلا، فامیلا و...' },
      ],
    },
    faq: {
      eyebrow: '',
      title: 'پاسخ به سؤالات رایج مشتریان و مدیران خرید',
      subtitle:
        'اطلاعات کاربردی درباره حداقل تیراژ سفارش، ساخت سیلندر، زمان تحویل و نحوه ارسال فایل‌های طراحی.',
      supportTitle: 'سؤال فنی دیگری دارید؟',
      supportText:
        'تیم پیش‌ازچاپ و مهندسی فروش ما آماده بررسی فایل طراحی یا نمونه بسته‌بندی فعلی شما هستند.',
      items: [
        {
          q: 'حداقل تیراژ سفارش برای چاپ روتوگراور و پاکت‌سازی چقدر است؟',
          a: 'حداقل تیراژ بسته به عرض رول، تعداد رنگ و ساختار فیلم معمولاً از ۳۰۰ تا ۵۰۰ کیلوگرم برای رول‌های چاپی و حدود ۱۰٬۰۰۰ عدد برای پاکت‌های اختصاصی آغاز می‌شود.',
        },
        {
          q: 'آیا امکان ارسال نمونه فیزیکی ساختار فیلم قبل از تولید انبوه وجود دارد؟',
          a: 'بله؛ پکیج نمونه شامل فیلم، پاکت‌های لمینت‌شده و لیبل‌های شرینک را برای تست روی دستگاه بسته‌بندی شما می‌فرستیم.',
        },
        {
          q: 'مدت زمان ساخت سیلندرهای روتوگراور و تحویل اولین پارت چقدر است؟',
          a: 'پس از تأیید نهایی طرح و پروف رنگ، ساخت سیلندرها حدود ۵ روز کاری و فرآیند چاپ، لمینت، کیورینگ و برش بین ۷ تا ۱۰ روز کاری زمان می‌برد.',
        },
        {
          q: 'فایل‌های طراحی گرافیک را با چه فرمتی باید ارسال کنیم؟',
          a: 'فایل وکتور لایه‌باز (Adobe Illustrator یا PDF/X-4) را با فونت‌های تبدیل‌شده به Outline، کدهای رنگ Pantone یا CMYK و نقشه دقیق فوتوسل و برش ارسال کنید.',
        },
      ],
    },
    about: {
      heroImage: '/images/machine-heliostar.jpg',
      heroImages: ['/images/azin-lineup.jpg', '/images/facility-drupa.jpg'],
      eyebrow: '',
      title: 'درباره مجتمع چاپ و بسته‌بندی آذین چاپ البرز',
      subtitle:
        'تجربه تخصصی در مهندسی چاپ و تولید لفاف‌های بسته‌بندی انعطاف‌پذیر در شهرک صنعتی کاسپین قزوین.',
      storyEyebrow: '',
      storyTitle: 'پیشینه و افتخارات شرکت صنایع بسته‌بندی آذین چاپ البرز (تأسیس ۱۳۸۸)',
      storyParagraphs: [
        'شرکت صنایع بسته‌بندی آذین چاپ البرز در سال ۱۳۸۸ با هدف برآورده نمودن نیاز کشور به فیلم PVC شرینک، لیبل‌های PVC و PET شرینک (اسلیو)، لیبل‌های رول BOPP، درپوش انواع ظروف (کپ‌سیل) و چاپ انواع فیلم‌های BOPP، PET، PE، PP، PVC و فویل آلومینیوم تأسیس گردید.',
        'این مجموعه به‌عنوان تنها تولیدکننده فیلم خام PVC شرینک با عرض ۹۰۰ میلی‌متر در ایران و با بهره‌مندی از ماشین‌آلات چاپ روتوگراور ۷ و ۸ رنگ، خط کامل سیلندرسازی اروپایی و واحد گرافیک تخصصی، توانسته در جشنواره‌های صنعت چاپ ایران به‌عنوان برترین چاپخانه انتخاب و برنده تندیس‌های زرین شود. برندهای معتبری همچون تبرک، کاله، میهن، پگاه، زرین غزال (دایتی)، کشت و صنعت کوروش، اویلا، فامیلا، سمیرا، بینالود، بیدستان، می‌ماس، اتکا، مجید، پرژک و معجزه از مشتریان این مجموعه هستند.',
      ],
      facilityImage: '/images/facility-drupa.jpg',
      gallery: [
        {
          image: '/images/machine-gravure.jpg',
          title: 'خط چاپ روتوگراور ۷ و ۸ رنگ',
          caption: 'چاپ هم‌زمان چند رنگ روی فیلم‌های BOPP، PET، PVC و فویل آلومینیوم با کنترل رجیستر اتوماتیک.',
        },
        {
          image: '/images/facility-drupa.jpg',
          title: 'خط لمینت چندلایه',
          caption: 'ترکیب ۲ تا ۴ لایه با لمینت حلالی و بدون حلال و اتاق کیورینگ کنترل‌شده.',
        },
        {
          image: '/images/azin-engraving-line.jpg',
          title: 'خط کامل سیلندرسازی اروپایی',
          caption: 'حکاکی سیلندر با تجهیزات اروپایی و کاهش حداقل ۲۰٪ هزینه سیلندر برای مشتریان.',
        },
        {
          image: '/images/azin-qc-lab.jpg',
          title: 'آزمایشگاه کنترل کیفیت',
          caption: 'پایش رنگ، ضخامت، ضریب اصطکاک و استحکام دوخت پیش از ارسال هر سفارش.',
        },
        {
          image: '/images/machine-heliostar.jpg',
          title: 'ناوگان ماشین‌آلات چاپ',
          caption: 'خطوط چاپ و تبدیل مجهز در شهرک صنعتی کاسپین ۱ قزوین برای تیراژهای صنعتی.',
        },
        {
          image: '/images/award-1.jpg',
          title: 'تندیس‌های زرین صنعت چاپ',
          caption: 'برترین چاپخانه منتخب جشنواره‌های صنعت چاپ ایران با تندیس‌های زرین.',
        },
      ],
      stats: [
        { value: 'تأسیس ۱۳۸۸', label: 'تجربه تخصصی چاپ و بسته‌بندی' },
        { value: '۹۰۰ mm', label: 'تنها تولیدکننده فیلم PVC شرینک ۹۰۰ میلی‌متر در ایران' },
        { value: '۲۰٪ کاهش', label: 'صرفه‌جویی در هزینه سیلندرسازی اختصاصی' },
        { value: 'تندیس زرین', label: 'برترین چاپخانه جشنواره صنعت چاپ ایران' },
      ],
      missionEyebrow: '',
      missionTitle: 'مأموریت و چشم‌انداز',
      missionCards: [
        {
          title: 'مأموریت سازمانی (Mission)',
          description:
            'ارائه راهکارهای مهندسی‌شده چاپ و بسته‌بندی انعطاف‌پذیر که علاوه بر حفاظت حداکثری از کیفیت محصول، زیبایی بصری برند را در قفسه فروشگاه متمایز کند.',
        },
        {
          title: 'چشم‌انداز (Vision)',
          description:
            'تبدیل شدن به مرجع نخست تولید لفاف‌های چندلایه با مانعیت بالا و پاکت‌های صادراتی در منطقه با تکیه بر فناوری‌های سبز و لمینت بدون حلال.',
        },
      ],
      valuesEyebrow: '',
      valuesTitle: 'اصول حرفه‌ای در همکاری با برندها',
      values: [
        {
          num: '۰۱',
          title: 'دقت مهندسی و ثبات رنگ',
          description: 'حفظ یکنواختی رنگ در تمامی تیراژها و سفارش‌های تکراری با اسپکتروفتومتر دیجیتال.',
        },
        {
          num: '۰۲',
          title: 'ایمنی و بهداشت مواد تماس غذایی',
          description: 'استفاده از مرکب‌ها، چسب‌ها و فیلم‌های گرید غذایی در مراحل چاپ و لمینت.',
        },
        {
          num: '۰۳',
          title: 'پشتیبانی فنی پیش از تولید',
          description: 'مشاوره رایگان مهندسی ساختار فیلم برای کاهش ضایعات و بهینه‌سازی هزینه بسته‌بندی.',
        },
      ],
    },
    capabilities: {
      heroImage: '/images/machine-heliostar.jpg',
      heroImages: ['/images/azin-engraving-line.jpg', '/images/machine-gravure.jpg'],
      eyebrow: '',
      title: 'توانمندی‌های تولیدی و ناوگان ماشین‌آلات',
      subtitle:
        'آشنایی با خطوط چاپ روتوگراور ۷ و ۸ رنگ و خط کامل سیلندرسازی، واحد لمینت بدون حلال و حلالی، تولید شرینک اسلیو و برش و پاکت‌سازی.',
      allLinesLabel: 'همه خطوط تولید',
      lines: [
        {
          id: 'roto-10',
          code: 'LINE // 01',
          category: 'چاپ',
          title: 'خط چاپ روتوگراور ۷ و ۸ رنگ تمام‌اتوماتیک',
          subtitle: 'دقت رجیستر اتوماتیک و دوربین بازرسی آنلاین (Web Video)',
          description:
            'مناسب چاپ روی فیلم‌های BOPP، PET، PVC، سلفون و فویل آلومینیوم با سرعت بالا و خشک‌کن‌های دوگانه کنترل‌شده.',
          specs: [
            { label: 'حداکثر عرض چاپ', value: '۱۳۰۰ میلی‌متر' },
            { label: 'سرعت خط تولید', value: 'تا ۳۰۰ متر بر دقیقه' },
            { label: 'ایستگاه رنگ', value: '۷ و ۸ رنگ + چاپ پشت و رو هم‌زمان' },
            { label: 'تست رنگ', value: 'اسپکتروفتومتر X-Rite (ΔE < 1.5)' },
          ],
        },
        {
          id: 'lam-solventless',
          code: 'LINE // 02',
          category: 'لمینت',
          title: 'واحد لمینت بدون حلال (Solventless) و حلالی',
          subtitle: 'ترکیب ۲ تا ۴ لایه فیلم با اتاق کیورینگ کنترل‌شده',
          description:
            'چسبندگی یکنواخت بدون حباب و حذف ترکیبات آلی فرار (VOC) در خطوط لمینت بدون حلال جهت ایمنی کامل مواد غذایی.',
          specs: [
            { label: 'عرض لمینت', value: 'تا ۱۳۰۰ میلی‌متر' },
            { label: 'انواع لایه‌ها', value: 'BOPP / PET / AL / MET-PET / PE / CPP' },
            { label: 'کیورینگ', value: 'اتاق پخت ۴۸ ساعته با پایش دما' },
            { label: 'چسب', value: 'دو جزئی پلی‌اورتان گرید غذایی' },
          ],
        },
        {
          id: 'sleeve-unit',
          code: 'LINE // 03',
          category: 'شرینک اسلیو',
          title: 'خط درزگیری لیزری و پرفراژ شرینک اسلیو',
          subtitle: 'تبدیل رول چاپی PVC و PETG به لیبل اسلیو آماده نصب',
          description:
            'مجهز به سنسور کنترل درز و پرفراژ عمودی و افقی با دقت زیر ۰٫۳ میلی‌متر برای دستگاه‌های اسلیور پرسرعت.',
          specs: [
            { label: 'محدوده لی‌فلت (Layflat)', value: '۳۰ تا ۲۸۰ میلی‌متر' },
            { label: 'سرعت درزگیری', value: 'تا ۴۰۰ متر بر دقیقه' },
            { label: 'پرفراژ', value: 'آسان‌بازشو درب بطری + تمام‌طول' },
            { label: 'تست کنترل', value: 'تونل بخار آزمایشگاهی برای هر بچ' },
          ],
        },
        {
          id: 'slit-pouch',
          code: 'LINE // 04',
          category: 'برش و پاکت‌سازی',
          title: 'واحد اسلیتر پرسرعت و پاکت‌سازی چندکاره',
          subtitle: 'چاپ و لمینت لفاف‌های ۳۰ و ۳۵ میکرون و برش رول‌های اتوماتیک',
          description:
            'برش دقیق رول‌های مادر به بوبین‌های آماده بسته‌بندی و تبدیل مستقیم به انواع پاکت‌های فروشگاهی و صنعتی.',
          specs: [
            { label: 'دقت عرض برش', value: '±۰٫۵ میلی‌متر با کنترل تنش دیجیتال' },
            { label: 'انواع پاکت', value: 'Doypack / Box Pouch / 3-Side / Center Seal' },
            { label: 'آپشن‌ها', value: 'زیپ، اسلایدر، سوپاپ قهوه، پانچ یورو' },
            { label: 'تست نهایی', value: 'تست فشار و نشتی پاکت' },
          ],
        },
        {
          id: 'pvc-shrink-production',
          code: 'LINE // 05',
          category: 'تولید فیلم و لیبل',
          title: 'تولید فیلم و لیبل PVC شرینک',
          subtitle: 'تولید فیلم خام PVC شرینک و تبدیل آن به لیبل آماده نصب',
          description: 'تولید فیلم PVC شرینک با عرض ۹۰۰ میلی‌متر و ضخامت‌های صنعتی، همراه با چاپ و تبدیل به لیبل اسلیو برای بطری‌ها و ظروف.',
          specs: [
            { label: 'عرض تولید', value: 'تا ۹۰۰ میلی‌متر' },
            { label: 'ضخامت', value: '۳۰ تا ۵۰ میکرون' },
            { label: 'کاربرد', value: 'لیبل اسلیو بطری و ظروف' },
            { label: 'مراحل', value: 'تولید فیلم، چاپ و تبدیل' },
          ],
        },
      ],
      qcEyebrow: '',
      qcTitle: 'پایش آزمایشگاهی در تمامی مراحل تولید',
      qcSubtitle:
        'هیچ محموله‌ای بدون تأیید برگه آنالیز آزمایشگاهی (COA) شامل تست‌های مکانیکی و بهداشتی از کارخانه خارج نمی‌شود.',
      qcTests: [
        {
          code: 'COF-01',
          title: 'تست ضریب اصطکاک (COF)',
          standard: 'ASTM D1894',
          description: 'اندازه‌گیری اصطکاک استاتیک و دینامیک سطح داخلی فیلم جهت عملکرد بی‌وقفه روی دستگاه‌های FFS.',
        },
        {
          code: 'SEAL-02',
          title: 'تست استحکام دوخت و لمینت (Seal & Bond Strength)',
          standard: 'ASTM F88 / F904',
          description: 'تست جداشدگی لایه‌ها (Delamination) و استحکام خط دوخت حرارتی در بارهای مختلف.',
        },
        {
          code: 'TENS-03',
          title: 'تست مقاومت کششی و پارگی (Tensile)',
          standard: 'ASTM D882',
          description: 'سنجش مقاومت طولی و عرضی فیلم در برابر کشش خطوط پرسرعت و ضربه سقوط.',
        },
        {
          code: 'COLOR-04',
          title: 'اسپکتروفتومتر و تطبیق رنگ دیجیتال',
          standard: 'CIELAB ΔE < 1.5',
          description: 'کنترل دقیق شید رنگ پنتون و CMYK در ابتدای چاپ، میانه تولید و سفارش‌های تکراری.',
        },
        {
          code: 'PVC-05',
          title: 'تولید فیلم PVC شرینک',
          standard: 'عرض ۹۰۰ میلی‌متر',
          description: 'تولید فیلم خام PVC شرینک تک‌لایه و دولایه با قابلیت شرینک‌پذیری تا ۵۸٪ برای تولید لیبل و کپ‌سیل.',
        },
      ],
    },
    modal: {
      close: 'بستن پنجره',
    },
  },
  en: {
    brandName: 'Azin Chap Alborz',
    brandSub: 'Flexible Packaging & Rotogravure Printing',
    brandLogo: '/images/arm-azin-chap.png',
    quoteCta: 'Quick Quote',
    quoteCtaLink: 'modal',
    buttonLinks: {
      homeSecondaryHero: '#projects', homeCapabilities: '/services/', homePortfolio: '/products/', homeProducts: '/products/', aboutCapabilities: '/services/', productQuote: '/contact/', productBack: '/products/', articleBack: '/articles/', contactMap: 'https://www.google.com/maps/search/?api=1&query=36.1942247%2C50.2802217',
    },
    langSwitchLabel: 'FA',
    contactInfo: {
      email: 'info@azinchap.ir',
      factoryPhoneLabel: 'Factory phone',
      factoryPhoneDisplay: '+98 28 3284 8164-7',
      factoryTel: 'tel:+982832848164',
      factoryFaxLabel: 'Factory fax',
      factoryFaxDisplay: '+98 28 3284 8167',
      tehranPhoneLabel: 'Tehran office',
      tehranPhoneDisplay: '+98 21 6601 6944',
      tehranTel: 'tel:+982166016944',
      salesLabel: 'Sales expert',
      salesMobile1: '09107513004',
      salesMobile1Display: '+98 910 751 3004',
      salesMobile2: '09107512005',
      salesMobile2Display: '+98 910 751 2005',
      mobileTel1: 'tel:+989107513004',
      mobileTel2: 'tel:+989107512005',
      whatsappLabel: 'WhatsApp',
      whatsappDisplay: '+98 910 751 3004',
      whatsapp: 'https://wa.me/989107513004',
      mapTitle: 'Factory location: Caspian Industrial City 1, Dehkhoda Sq., 9th St., Qazvin',
      mapLatitude: 36.1942247,
      mapLongitude: 50.2802217,
    },
    footer: {
      description:
        'Azin Chap Alborz Packaging Industry (Est. 2009) — Iran’s sole producer of 900mm PVC shrink film, equipped with an in-house European cylinder engraving line and 7 & 8 color rotogravure printing.',
      quickLinksTitle: 'Navigation',
      productsTitle: 'Capabilities',
      contactTitle: 'Factory & Tehran Office',
      watermark: 'AZIN CHAP',
    },
    hero: {
      eyebrow: '',
      title: 'Precision Flexible Packaging & Commercial Printing for Leading Brands',
      subtitle:
        'Iran’s sole producer of 900mm PVC shrink film — 7 & 8-color rotogravure, shrink sleeves and multi-layer laminates to food-grade standards.',
      primaryCta: 'Request a Quote',
      secondaryCta: 'View Products',
      image: '/images/machine-gravure.jpg',
      images: [],
      metrics: [
        { value: 'Est. 2009', label: 'Specialized experience in industrial print & packaging' },
        { value: '900 mm', label: 'Widest PVC shrink film produced in Iran' },
        { value: '7 & 8 Color', label: 'Automated Rotogravure & In-House Cylinder Line' },
        { value: 'Gold Trophy', label: 'Top Printing House at Iran Print Industry Festival' },
      ],
    },
    services: {
      eyebrow: '',
      title: 'End-to-End Polymer Printing & Converting',
      subtitle:
        'Fully automatic 7 & 8-color printing line, complete cylinder engraving line, seaming & perforation / sleeve shrink, and PVC film production — all under one roof with in-house quality control at Azin Chap Alborz.',
      items: [
        {
          id: 'rotogravure',
          code: '01',
          title: 'Fully Automatic 7 & 8-Color Printing Line',
          subtitle: 'Auto-register control and online web-video inspection',
          description:
            'High-speed printing on BOPP, PET, PVC, and aluminum foil with dual-zone controlled drying tunnels.',
          specs: [
            { label: 'Max Print Width', value: '1300 mm' },
            { label: 'Line Speed', value: 'Up to 300 m/min' },
            { label: 'Stations', value: '7 & 8 Colors + Reverse/Surface Lacquer' },
            { label: 'Color QC', value: 'X-Rite Spectrophotometer (ΔE < 1.5)' },
          ],
        },
        {
          id: 'cylinder',
          code: '02',
          title: 'Complete Cylinder Engraving Line',
          subtitle: 'In-house cylinder manufacturing with European machinery',
          description:
            'Complete rotogravure cylinder manufacturing and engraving line with European equipment, reducing finished cylinder costs for customers by at least 20%.',
          specs: [
            { label: 'Line Type', value: 'European Cylinder Manufacturing & Engraving' },
            { label: 'Savings', value: 'At least 20% lower cylinder cost' },
            { label: 'Related Services', value: 'Pre-press, color proof & cylinder engraving' },
            { label: 'Application', value: 'Supplying rotogravure printing lines' },
          ],
        },
        {
          id: 'sleeve-unit',
          code: '03',
          title: 'Seaming & Perforation Line / Sleeve Shrink',
          subtitle: 'Converting printed PVC & PETG reels into applicator-ready sleeves',
          description:
            'Equipped with seam-width sensors and vertical/horizontal cap perforation accurate to ±0.3 mm.',
          specs: [
            { label: 'Layflat Range', value: '30 – 280 mm' },
            { label: 'Seaming Speed', value: 'Up to 400 m/min' },
            { label: 'Perforation', value: 'Tamper-evident cap & full-length' },
            { label: 'Verification', value: 'In-lab steam tunnel test per batch' },
          ],
        },
        {
          id: 'pvc-shrink-production',
          code: '04',
          title: 'PVC Film Production',
          subtitle: 'Raw PVC shrink film manufacturing',
          description:
            'Production of PVC shrink film up to 900 mm wide in industrial gauges for bottle and container shrink sleeve labels.',
          specs: [
            { label: 'Production Width', value: 'Up to 900 mm' },
            { label: 'Thickness', value: '30–50 μm' },
            { label: 'Applications', value: 'Bottle and container shrink sleeves' },
          ],
        },
      ],
    },
    projects: {
      heroImage: '/images/machine-heliostar.jpg',
      heroImages: ['/images/azin-lineup.jpg', '/images/machine-gravure.jpg'],
      eyebrow: '',
      title: 'Industrial Packaging Delivered Across Key Sectors',
      subtitle:
        'A selection of flexible packaging and print runs focused on color accuracy, lamination bond strength, and shelf impact.',
      filterAll: 'All Projects',
      filters: ['Food Packaging', 'Shrink Sleeve', 'Coffee & Nuts', 'Home & Personal Care'],
      inspectLabel: 'Inspect Technical Specs',
      clientLabel: 'Client',
      materialLabel: 'Film Structure',
      items: [
        {
          id: 'proj-1',
          slug: 'metallized-snack-film',
          productSlug: 'ffs-snack-metallized-roll',
          title: '3-Layer Metallized Snack & Chips Film',
          category: 'Food Packaging',
          client: 'MazMaz',
          material: 'BOPP 20μ + MET-BOPP 20μ + PE',
          image: '/images/azin-film-rolls.webp',
          content: '',
          gallery: ['/images/machine-gravure.jpg', '/images/azin-cat-snacks.jpg', '/images/azin-film-closeup.jpg', '/images/azin-qc-lab.jpg'],
          videos: [],
          summary:
            '7 & 8-color rotogravure print with spot matte varnish and high oxygen/UV barrier to preserve crunch and shelf freshness on high-speed VFFS lines.',
          featured: true,
        },
        {
          id: 'proj-2',
          slug: 'shrink-beverage-sleeve',
          productSlug: 'shrink-sleeve-pvc-360',
          title: '55–60% Shrink Beverage Bottle Sleeve',
          category: 'Shrink Sleeve',
          client: 'Zamzam',
          material: 'PVC Shrink Film 45μ',
          image: '/images/product-all.webp',
          content: '',
          gallery: ['/images/product-all.webp', '/images/azin-shrink-labels.webp', '/images/azin-cat-pvc.jpg', '/images/machine-gravure.jpg'],
          videos: [],
          summary:
            'Reverse-printed scuff-resistant inks engineered for chilled supply chains with tamper-evident cap perforation.',
        },
        {
          id: 'proj-3',
          slug: 'coffee-pouch',
          productSlug: 'stand-up-zipper-pouch',
          title: 'Zippered & Valved Specialty Coffee Pouch',
          category: 'Coffee & Nuts',
          client: 'Haraz',
          material: 'Matte BOPP + Aluminum Foil + LLDPE',
          image: '/images/product-pvc.webp',
          content: '',
          gallery: ['/images/facility-drupa.jpg', '/images/azin-cat-pouches.jpg', '/images/azin-cat-biscuits.jpg', '/images/azin-engraving-line.jpg'],
          videos: [],
          summary:
            '4-ply structure with one-way degassing valve and soft-touch matte finish for specialty roasted coffee.',
        },
        {
          id: 'proj-4',
          slug: 'detergent-laminate',
          productSlug: 'high-barrier-detergent-laminate',
          title: 'Heavy-Duty Detergent & Pod Laminate',
          category: 'Home & Personal Care',
          client: 'Paknam',
          material: 'PET 12μ + High-Barrier PE 90μ',
          image: '/images/azin-shrink-labels.webp',
          content: '',
          gallery: ['/images/azin-shrink-labels.webp', '/images/azin-cat-pvc.jpg', '/images/azin-cat-bars.jpg', '/images/machine-gravure.jpg'],
          videos: [],
          summary:
            'High chemical resistance against alkaline powders with reinforced heat-seal strength for heavy retail packs.',
        },
        {
          id: 'proj-5',
          slug: 'frozen-dairy-wrap',
          productSlug: 'ffs-pearlized-cold-seal-roll',
          title: 'Cold-Seal Ice Cream & Frozen Dairy Wrap',
          category: 'Food Packaging',
          client: 'Mihan',
          material: 'Pearlized BOPP 35μ + Cold-Seal',
          image: '/images/azin-labels-rolls.webp',
          content: '',
          gallery: ['/images/azin-film-rolls.webp', '/images/azin-film-closeup.jpg', '/images/azin-cat-biscuits.jpg', '/images/azin-qc-lab.jpg'],
          videos: [],
          summary:
            'Pattern-applied cold-seal adhesive enabling heat-free flow-pack sealing for frozen dairy products.',
        },
      ],
    },
    whyUs: {
      eyebrow: '',
      title: 'Azin Chap Competitive Advantages',
      subtitle:
        'European and Asian machinery, a complete in-house cylinder engraving line, and a QC laboratory — all at the Azin Chap Alborz plant in Qazvin.',
      items: [
        {
          num: '01',
          title: 'Complete European Cylinder Engraving Line (20% Savings)',
          description:
            'In-house cylinder manufacturing and engraving reduces the finished cylinder cost for customers by at least 20% compared with other suppliers.',
        },
        {
          num: '02',
          title: 'Direct PVC Shrink Film Supply from the Producer',
          description:
            'Self-sufficient production of single- and double-layer raw PVC shrink film using 100% suitable raw materials, with up to 58% shrinkability for labels and cap seals.',
        },
        {
          num: '03',
          title: '7 & 8-Color Rotogravure Printing & Multi-Layer Lamination',
          description:
            '7 & 8-color printing and multi-layer film lamination for the food, dairy, pharmaceutical, and detergent industries.',
        },
        {
          num: '04',
          title: 'Dedicated Packaging Design & Graphics Unit',
          description:
            'Specialist design and editing of customer artwork by graphic designers familiar with rotogravure and shrink sleeve standards.',
        },
        {
          num: '05',
          title: 'Delivery in 3 Requested Formats',
          description:
            'Orders can be delivered according to product type and customer preference in three formats: pallet, pallet bag, or carton.',
        },
        {
          num: '06',
          title: 'Azin Chap’s Brand Customers',
          description:
            'Customers of Azin Chap include Tabarok, Kalleh, Mihan, Pegah, Zarrin Ghazal (Daity), Kourosh Agro-Industry, Oila, Famila, Samira, Binalood, Bidestan, Mimas, Etka, Majid, Porzhak, and Mojezeh.',
        },
      ],
    },
    catalog: {
      eyebrow: '',
      title: 'Azin Chap Technical Film & Packaging Specification Book',
      subtitle:
        'Download full film thickness charts, laminate structures, standard pouch dimensions, and pre-press artwork guidelines.',
      button: 'Download Technical Catalog (PDF)',
      downloadPdfLabel: 'Download Technical Catalog (PDF)',
      fileMeta: 'PDF / 4.2 MB — 2026 Edition',
    },
    timeline: {
      eyebrow: '',
      title: 'From Artwork File to Finished Roll & Pouch Delivery',
      subtitle:
        'A step-by-step production workflow, from artwork review to finished roll and pouch delivery.',
      steps: [
        {
          step: '01',
          title: 'Artwork & Consultation',
          duration: '1–2 Days',
          description: 'Pre-press review and optimal film structure selection (PVC / OPP / PET / CPP).',
        },
        {
          step: '02',
          title: 'Cylinder Base Fabrication',
          duration: 'Base Prep',
          description: 'Precision steel cylinder base manufacturing and dynamic balancing.',
        },
        {
          step: '03',
          title: 'Plating & Engraving',
          duration: '4–10 Days',
          description: 'Copper plating, European engraving, and hard chrome finishing.',
        },
        {
          step: '04',
          title: 'Color Proof & Cylinder Delivery',
          duration: 'Sign-off',
          description: 'Color proof approval and cylinder transfer to 7/8-color presses.',
        },
        {
          step: '05',
          title: 'Printing & Lamination',
          duration: '10–15 Days',
          description: '7/8-color rotogravure printing and multi-layer lamination.',
        },
        {
          step: '06',
          title: 'Cutting & Slitting',
          duration: 'Precision Finish',
          description: 'Automatic roll slitting, sleeve seaming/perforation, or manual sheet cutting.',
        },
        {
          step: '07',
          title: 'Packaging & Dispatch',
          duration: 'Pallet / Bag / Carton',
          description: 'Delivered in pallet, pallet-bag, or carton format per client request.',
        },
        {
          step: '08',
          title: 'Additional Step',
          duration: 'Pending',
          description: 'This step will be completed and announced once confirmed by the technical team.',
          pending: true,
        },
      ],
    },
    contact: {
      heroImage: '/images/machine-heliostar.jpg',
      heroImages: ['/images/facility-drupa.jpg', '/images/azin-qc-lab.jpg'],
      eyebrow: '',
      title: 'Request a Packaging Quotation & Technical Consultation',
      subtitle:
        'Our technical sales engineers at Azin Chap Alborz are ready to review your packaging specs and issue a detailed quote.',
      addressLabel: 'Factory Address',
      addressValue: '9th St., Dehkhoda Sq., Caspian Industrial City 1, Qazvin, Iran — P.O.Box: 34451-8156',
      phoneLabel: 'Company Phone',
      phoneValue: 'Factory: +98 28 3284 8164-7 (Fax: 32848167)  |  Tehran: +98 21 6601 6944',
      emailLabel: 'Email Address',
      emailValue: 'info@azinchap.ir',
      hoursLabel: 'Working Hours',
      hoursValue: 'Sat–Wed 08:00–17:00  |  Thu 08:00–13:00 (IRST)',
      formTitle: 'Technical Inquiry Form',
      nameLabel: 'Full Name *',
      namePlaceholder: 'e.g. Ali Rezaei',
      companyLabel: 'Company / Brand *',
      companyPlaceholder: 'e.g. Kalleh',
      phoneInputLabel: 'Direct Phone *',
      phonePlaceholder: 'e.g. +98 912 345 6789',
      emailInputLabel: 'Email Address',
      emailPlaceholder: 'name@company.com',
      productLabel: 'Product / Film Structure',
      productPlaceholder: 'e.g. PVC Shrink Film, OPP Roll Label, PET 55–60% Shrink...',
      quantityLabel: 'Estimated Volume / Weight',
      quantityPlaceholder: 'e.g. 500 kg or 50,000 pouches',
      messageLabel: 'Technical Notes & Dimensions',
      messagePlaceholder: 'Approximate dimensions, machine type, or technical requirements...',
      submitButton: 'Submit Inquiry',
      successMessage:
        'Your inquiry has been received successfully. Our technical specialists will contact you shortly.',
      errors: {
        name: 'Please enter your full name (at least 2 characters).',
        company: 'Please enter your company or brand name.',
        phone: 'Please enter a valid phone number (at least 7 digits).',
        email: 'Please enter a valid email address.',
      },
    },
    testimonials: {
      eyebrow: '',
      title: 'Trusted by Production & Procurement Leaders',
      subtitle:
        'How food, dairy, and home-care brands rate Azin Chap Alborz print quality and delivery.',
      items: [
        {
          id: 't-1',
          name: 'Eng. Farhad Rezaei',
          role: 'Supply Chain Director',
          company: 'Caspian Food Group',
          quote:
            'Consistent color across batches and exact reel slitting tolerances kept our horizontal FFS lines running with zero downtime.',
        },
        {
          id: 't-2',
          name: 'Sara Mohammadi',
          role: 'Brand & Product Manager',
          company: 'Alborz Natural Beverages',
          quote:
            'Print sharpness and shrink sleeve conformance on our high-contour bottles matched our approved proof 100%.',
        },
        {
          id: 't-3',
          name: 'Eng. Amirhossein Karimi',
          role: 'Plant Manager',
          company: 'Pakshimi Manufacturing',
          quote:
            'Responsive pre-press engineering and strict adherence to contract schedules make Azin Chap our reliable packaging partner.',
        },
      ],
    },
    categories: {
      eyebrow: '',
      title: 'Engineered Structures for Every Product Type',
      subtitle:
        'Custom multi-layer film combinations tailored to your product chemistry and shelf-life goals.',
      allLabel: 'All Products',
      items: [
        {
          id: 'pouch',
          specCode: 'SPEC // 01',
          title: 'PET & CPP Multi-Layer Laminates',
          shortLabel: 'Pouches',
          subtitle: 'Ideal for coffee, nuts, spices, tea, and pet food',
          description:
            'Superior shelf presence with optional press-to-close zippers, degassing valves, and clear windows.',
          films: ['MATTE BOPP', 'MET-PET', 'LLDPE'],
        },
        {
          id: 'sleeve',
          specCode: 'SPEC // 02',
          title: '55–60% Shrink Sleeve Labels',
          shortLabel: 'Shrink Sleeves',
          subtitle: 'Ideal for dairy, juice, beverage, and detergent bottles',
          description:
            'Full-body & cap coverage engineered for moisture resistance in chilled supply chains.',
          films: ['PVC 30-50μ', 'PETG 45μ'],
        },
        {
          id: 'roll',
          specCode: 'SPEC // 03',
          title: 'Form-Fill-Seal (FFS) Rolls',
          shortLabel: 'FFS Rolls',
          subtitle: 'Ideal for high-speed vertical and horizontal lines',
          description:
            'Calibrated coefficient of friction (COF) for smooth tracking over forming collars.',
          films: ['BOPP', 'CPP', 'PEARL BOPP'],
        },
        {
          id: 'laminate',
          specCode: 'SPEC // 04',
          title: 'High-Barrier Foil Laminates',
          shortLabel: 'High-Barrier',
          subtitle: 'Ideal for oxygen-, moisture-, and UV-sensitive goods',
          description:
            'Multi-ply aluminum foil and metallized laminates for maximum shelf stability.',
          films: ['PET / AL / PE', 'BOPP / MET-PET / PE'],
        },
      ],
    },
    products: {
      heroImage: '/images/machine-gravure.jpg',
      heroImages: ['/images/azin-lineup.jpg', '/images/azin-film-rolls.webp'],
      eyebrow: '',
      title: 'Flexible Packaging Products & Film Structures',
      subtitle:
        'Explore technical specifications for custom pouches, 55–60% shrink sleeves, FFS rolls, and high-barrier foil laminates.',
      viewDetailLabel: 'View Specifications',
      requestQuoteLabel: 'Request Quote for This Product',
      backToCatalogLabel: 'Back to Product Catalog',
      structureLabel: 'Layer Structure',
      thicknessLabel: 'Total Thickness',
      barrierLabel: 'Barrier Performance',
      minOrderLabel: 'Minimum Order Quantity',
      applicationsLabel: 'Industrial Applications',
      items: [
        {
          slug: 'stand-up-zipper-pouch',
          category: 'pouch',
          categoryLabel: 'Pouches',
          specCode: 'P-01',
          title: 'PET & Aluminum Multi-Layer Laminate (30μ / 35μ)',
          subtitle: '3- or 4-ply structure with press-to-close zipper, tear notch, and degassing valve',
          summary:
            'Engineered for maximum aroma retention and upright retail display with bottom gusset stability and up to 8-color rotogravure print.',
          image: '/images/azin-labels-rolls.webp',
          layerStructure: 'Matte BOPP 20μ + AL 7μ / MET-PET 12μ + LLDPE 80μ',
          thickness: '100 – 135 μm',
          barrierSpec: 'OTR < 1.0 cc/m²·day | WVTR < 0.8 g/m²·day',
          minOrder: '10,000 custom pouches',
          applications: ['Specialty Coffee Beans & Ground', 'Export Nuts & Dried Fruit', 'Loose-Leaf Tea & Herbs', 'Pet Treats'],
          specs: [
            { label: 'Print Method', value: '8-Color Rotogravure + Soft-Touch Matte' },
            { label: 'Pouch Format', value: 'Doypack Stand-Up + Press Zipper' },
            { label: 'Add-Ons', value: 'One-way valve, Euro-slot, Rounded corners' },
            { label: 'Food Compliance', value: 'Solventless food-grade adhesive (ISO 22000)' },
          ],
        },
        {
          slug: 'three-side-seal-vacuum-pouch',
          category: 'pouch',
          categoryLabel: 'Pouches',
          specCode: 'P-02',
          title: '3-Side Seal Vacuum & Pasteurizable Pouch',
          subtitle: 'High puncture resistance for vacuum-packed and chilled food up to 95°C',
          summary:
            'PA/PE and PET/PA/PE high-clarity or reverse-printed pouches built for processed meats, olives, cheeses, and frozen foods.',
          image: '/images/product-pvc.webp',
          layerStructure: 'PET 12μ + Nylon (BOPA) 15μ + Cast PP / LLDPE 70μ',
          thickness: '90 – 120 μm',
          barrierSpec: 'OTR < 18 cc/m²·day | Thermal stability up to 121°C (retort grade)',
          minOrder: '15,000 pouches or 300 kg',
          applications: ['Processed Meats & Sausages', 'Pickles & Olives', 'Vacuum Dairy & Cheese', 'Frozen Vegetables'],
          specs: [
            { label: 'Puncture Resistance', value: 'Reinforced BOPA polyamide core layer' },
            { label: 'Seal Strength', value: '> 45 N / 15 mm' },
            { label: 'Clarity', value: 'Available in crystal clear or reverse print' },
            { label: 'Quality Check', value: 'Vacuum chamber leak testing per batch' },
          ],
        },
        {
          slug: 'shrink-sleeve-pvc-360',
          category: 'sleeve',
          categoryLabel: 'Shrink Sleeves',
          specCode: 'S-01',
          title: 'PVC Shrink Sleeve Label (55–60% TD Shrink)',
          subtitle: 'Full-body & cap wrapping with tamper-evident perforation',
          summary:
            'Reverse rotogravure printed with scuff- and moisture-resistant inks, precision laser seaming, and 55–60% transverse shrinkage.',
          image: '/images/azin-shrink-labels.webp',
          layerStructure: 'PVC Cast Shrink Film (TD Shrink 55-60%)',
          thickness: '40 – 50 μm',
          barrierSpec: 'Full resistance to steam condensation & 4°C cold chain',
          minOrder: '300 kg reels or 50,000 cut sleeves',
          applications: ['Dairy & Juice Bottles', 'Carbonated & Energy Drinks', 'Sauces & Condiments', 'Tamper-Evident Cap Bands'],
          specs: [
            { label: 'Shrink Ratio', value: '55% – 60% Transverse Direction (TD)' },
            { label: 'Perforation', value: 'Vertical & horizontal cap-seal lines' },
            { label: 'Pre-Distortion', value: '3D pre-press contour compensation' },
            { label: 'Delivery Format', value: 'Continuous reels for automatic applicators' },
          ],
        },
        {
          slug: 'shrink-sleeve-petg-high-contour',
          category: 'sleeve',
          categoryLabel: 'Shrink Sleeves',
          specCode: 'S-02',
          title: 'High-Contour PETG Shrink Sleeve',
          subtitle: 'Up to 78% shrinkage for complex asymmetric bottle geometries',
          summary:
            'Recyclable crystal-clear PETG sleeve engineered for waisted cosmetic, personal care, and premium glass beverage bottles.',
          image: '/images/azin-cat-pvc.jpg',
          layerStructure: 'High-Shrink PETG Film (TD Shrink up to 78%)',
          thickness: '45 – 50 μm',
          barrierSpec: 'High chemical resistance to alcohols and surfactants',
          minOrder: '400 kg',
          applications: ['Shampoo & Cosmetic Bottles', 'Handled Detergent Containers', 'Premium Glass Beverage Bottles'],
          specs: [
            { label: 'Shrink Rate', value: 'Up to 78% TD with minimal MD distortion' },
            { label: 'Surface Gloss', value: 'High clarity + optional cold-foil metallic' },
            { label: 'Seam Integrity', value: 'Zero seam opening inside steam tunnels' },
            { label: 'Sustainability', value: 'Compatible with PET bottle recycling streams' },
          ],
        },
        {
          slug: 'ffs-snack-metallized-roll',
          category: 'roll',
          categoryLabel: 'FFS Rolls',
          specCode: 'R-01',
          title: 'High-Speed Metallized Snack FFS Roll',
          subtitle: 'Calibrated COF for smooth tracking on vertical & horizontal baggers',
          summary:
            '2- or 3-layer metallized laminate for potato chips, extruded snacks, biscuits, and pasta with rapid heat-seal initiation.',
          image: '/images/product-opp.webp',
          layerStructure: 'BOPP 20μ + MET-BOPP 20μ / MET-PET 12μ + CPP 25μ',
          thickness: '40 – 65 μm',
          barrierSpec: 'OTR < 1.5 cc/m²·day | 99.8% UV light block',
          minOrder: '400 kg',
          applications: ['Potato Chips & Extruded Snacks', 'Biscuits, Wafers & Cakes', 'Pasta & Dry Grains'],
          specs: [
            { label: 'COF Range', value: '0.18 – 0.25 calibrated dynamic friction' },
            { label: 'Line Speed', value: 'Up to 120 packs/minute' },
            { label: 'Core ID', value: '76 mm or 152 mm industrial cores' },
            { label: 'Eye-Mark', value: 'High-contrast photocell registration mark' },
          ],
        },
        {
          slug: 'ffs-pearlized-cold-seal-roll',
          category: 'roll',
          categoryLabel: 'FFS Rolls',
          specCode: 'R-02',
          title: 'Pearlized BOPP Cold-Seal Ice Cream Roll',
          subtitle: 'Heat-free pressure sealing for frozen & heat-sensitive confections',
          summary:
            'Cavitated pearlized BOPP coated with pattern-registered food-grade cold-seal adhesive and outer release lacquer.',
          image: '/images/azin-film-rolls.webp',
          layerStructure: 'Pearlized BOPP 35μ + Pattern Cold-Seal Coating',
          thickness: '35 – 45 μm',
          barrierSpec: 'Instant ambient pressure seal stable at -18°C',
          minOrder: '500 kg',
          applications: ['Ice Cream Bars & Cones', 'Chocolate Bars & Toffees', 'Coated Wafers'],
          specs: [
            { label: 'Sealing Temp', value: 'Ambient pressure (zero heat jaws required)' },
            { label: 'Line Speed', value: 'Up to 300 packs/min (Flow-Pack)' },
            { label: 'Adhesive Register', value: 'Exact pattern-coated seal zones' },
            { label: 'Hygiene', value: 'Low-odor food-safe formulation' },
          ],
        },
        {
          slug: 'high-barrier-alu-laminate',
          category: 'laminate',
          categoryLabel: 'High-Barrier',
          specCode: 'L-01',
          title: '4-Ply Aluminum Foil High-Barrier Laminate',
          subtitle: 'Near-zero oxygen & moisture transmission for pharma and instant powders',
          summary:
            'Pinhole-free aluminum foil laminated with PET and LLDPE for pharmaceutical sachets, 3-in-1 coffee sticks, and sports nutrition.',
          image: '/images/azin-cat-metalized.jpg',
          layerStructure: 'PET 12μ + PE 15μ + AL Foil 9μ + LLDPE 50μ',
          thickness: '85 – 115 μm',
          barrierSpec: 'OTR ≈ 0.00 cc/m²·day | WVTR ≈ 0.00 g/m²·day',
          minOrder: '400 kg',
          applications: ['Pharma Sachets & Supplements', 'Instant Coffee & Drink Mixes', 'Spices & Flavor Extracts'],
          specs: [
            { label: 'Foil Gauge', value: '7–9 μm pinhole-free aluminum' },
            { label: 'Curing', value: '48h controlled-temp curing cycle' },
            { label: 'Acid Resistance', value: 'Optional EAA or Surlyn sealant layer' },
            { label: 'Compliance', value: 'GMP & ISO 22000 certified' },
          ],
        },
        {
          slug: 'high-barrier-detergent-laminate',
          category: 'laminate',
          categoryLabel: 'High-Barrier',
          specCode: 'L-02',
          title: 'Chemical-Resistant Detergent & Pod Laminate',
          subtitle: 'Engineered against alkaline powders, fragrances, and drop impact',
          summary:
            'Heavy-gauge PET/PE laminate with anti-static sealant for laundry powder, dishwasher tablets, and granular home-care packs.',
          image: '/images/product-all.webp',
          layerStructure: 'PET 12μ + High-Tensile Co-Ex PE 90μ',
          thickness: '100 – 130 μm',
          barrierSpec: 'Prevents fragrance migration & seam bursting',
          minOrder: '500 kg',
          applications: ['Laundry Powder & Gel Packs', 'Dishwasher Tablets', 'Granular Agrochemicals'],
          specs: [
            { label: 'Drop Strength', value: 'Lab drop-tested up to 5 kg pack weight' },
            { label: 'Ink Protection', value: 'Reverse-printed & sandwiched between plies' },
            { label: 'Anti-Static', value: 'Prevents powder contamination in seal area' },
            { label: 'Slit Width', value: 'Up to 1300 mm (±0.5 mm tolerance)' },
          ],
        },
      ],
    },
    brands: {
      eyebrow: '',
      title: 'Brands That Rely on Our Print Quality',
      subtitle:
        'Ongoing partnerships with over 240 manufacturers across food, beverage, dairy, pharma, and home care.',
      list: [
        { name: 'Tabarok', sector: 'Food & Snacks' },
        { name: 'Kalleh', sector: 'Dairy & Protein' },
        { name: 'Mihan', sector: 'Dairy & Ice Cream' },
        { name: 'Pegah', sector: 'Dairy' },
        { name: 'Oila', sector: 'Dairy' },
        { name: 'Famila', sector: 'Dairy' },
        { name: 'Zar Macaron', sector: 'Pasta & Food' },
        { name: 'Kourosh Agro-Industry', sector: 'Food & Beverage Group' },
      ],
    },
    blog: {
      heroImage: '/images/machine-gravure.jpg',
      heroImages: ['/images/azin-lineup.jpg', '/images/facility-drupa.jpg'],
      eyebrow: '',
      title: 'Technical Articles on Printing & Polymer Engineering',
      subtitle:
        'Deep dives into rotogravure printing, laminate selection, and modern flexible packaging standards.',
      readMore: 'Read Full Article',
      allCategoriesLabel: 'All Articles',
      searchPlaceholder: 'Search articles (e.g., rotogravure, solventless, shrink)...',
      emptySearch: 'No articles matched your search. Try another term or reset the category filter.',
      items: [
        {
          id: 'blog-1',
          category: 'Materials & Lamination',
          date: 'Nov 08, 2026',
          readTime: '6 min read',
          title: 'Solventless vs. Solvent-Based Lamination in Food Packaging',
          excerpt:
            'Comparing structural bond strength, food-safety compliance, curing speed, and cost efficiency across multi-layer films.',
          content:
            'Selecting the right lamination chemistry is critical to both food safety and line economics. Solventless lamination eliminates volatile organic compounds (VOCs) entirely, offering superior food-contact safety and zero dryer energy consumption. Conversely, for aggressive acidic products or retort pouches containing aluminum foil, solvent-based polyurethane adhesives continue to deliver unmatched thermal and chemical resistance.',
          image: '/images/facility-drupa.jpg',
          featured: true,
        },
        {
          id: 'blog-2',
          category: 'Print Technology',
          date: 'Oct 25, 2026',
          readTime: '4 min read',
          title: 'Why Rotogravure Remains the Gold Standard for High-Volume Packaging',
          excerpt:
            'Analyzing engraved cylinder longevity, ink laydown uniformity, and fine vignette reproduction.',
          content:
            'Because rotogravure transfers ink directly from laser- or electro-mechanically engraved steel cells onto the polymer web, it maintains identical ink density from the first meter to the five-hundred-thousandth meter. Combined with spot matte lacquers and metallic inks, it remains unmatched for flagship FMCG brands.',
          image: '/images/machine-gravure.jpg',
        },
        {
          id: 'blog-3',
          category: 'Shrink Sleeve',
          date: 'Oct 14, 2026',
          readTime: '5 min read',
          title: 'Pre-Distortion Artwork Guidelines for Zero-Warping Shrink Sleeves',
          excerpt:
            'How to calculate PVC and PETG hoop shrinkage ratios around contoured bottles before cylinder engraving.',
          content:
            'As a shrink sleeve passes through a steam or hot-air tunnel, areas of the bottle with smaller diameters shrink significantly more than wider shoulders. Digital pre-distortion in pre-press compensates for these ratios so logos, barcodes, and nutrition tables appear crisp and proportional after shrinking.',
          image: '/images/azin-shrink-labels.webp',
        },
        {
          id: 'blog-4',
          category: 'Materials & Lamination',
          date: 'Oct 02, 2026',
          readTime: '5 min read',
          title: 'Controlling Coefficient of Friction (COF) on High-Speed FFS Lines',
          excerpt:
            'Preventing film tracking drift and collar jamming through calibrated dynamic friction testing.',
          content:
            'Maintaining a dynamic COF between 0.18 and 0.25 on the inner sealant web is essential for high-speed vertical baggers. Every roll produced at Azin Chap Alborz is tested in our QC lab under ASTM D1894 prior to dispatch.',
          image: '/images/product-opp.webp',
        },
      ],
    },
    certificates: {
      heroImage: '/images/award-1.jpg',
      heroImages: ['/images/award-2.jpg', '/images/award-3.jpg'],
      eyebrow: '',
      title: 'Existing Certificates & Standards',
      subtitle:
        'This section lists the certificates and standards for which the company holds valid documentation.',
      note: '',
      // No certificate item is listed: the project holds no valid certificate
      // document for ISO 9001, ISO 22000, HACCP, or GMP (the previously used
      // images are festival trophies, not certificates). Sections guarded by
      // items.length stay hidden until a real document is added here.
      items: [],
      auditTitle: 'Plant Audit & Quality Verification Protocols',
      auditItems: [
        {
          title: 'Full Raw Material Lot Traceability',
          detail: 'Every incoming film, ink, and adhesive batch is tracked by unique lot ID through slitting and dispatch.',
        },
        {
          title: 'Residual Solvent GC Verification',
          detail: 'Gas chromatography monitoring on solvent-laminated structures to verify compliance with EU & national food limits.',
        },
        {
          title: 'Annual Spectrophotometer & Lab Calibration',
          detail: 'Delta-E (ΔE < 1.5) color calibration and periodic certification of tensile, seal, and thickness gauges.',
        },
      ],
      milestonesEyebrow: '',
      milestonesTitle: 'Growth & Standardization Timeline',
      milestones: [
        { year: '2009', title: 'Founding of Azin Chap Alborz (1388 SH)', desc: 'Established Iran’s sole 900mm PVC shrink film production & flexible printing complex.' },
        { year: '2011', title: 'European Cylinder Engraving Line', desc: 'Launched in-house cylinder manufacturing, cutting customer cylinder costs by 20%.' },
        { year: '2018', title: '7 & 8 Color Rotogravure & Multi-Layer Lamination', desc: 'Expanded converting across BOPP, CPP, PET, PE, PP, paper, and aluminum foil.' },
        { year: '2026', title: 'Golden Statuettes & Leading National Brands', desc: 'Awarded Best Printing House and serving Tabarok, Kalleh, Pegah, Oila, Famila & more.' },
      ],
    },
    faq: {
      eyebrow: '',
      title: 'Common Questions from Procurement & Brand Teams',
      subtitle:
        'Key details on minimum order quantities, cylinder engraving, lead times, and artwork submission.',
      supportTitle: 'Have a Specific Technical Question?',
      supportText:
        'Our pre-press and sales engineering specialists are ready to inspect your artwork or current packaging sample.',
      items: [
        {
          q: 'What is the minimum order quantity (MOQ) for rotogravure printing and pouches?',
          a: 'Depending on web width, color count, and film structure, MOQs typically start at 300–500 kg for printed rollstock and around 10,000 units for custom pouches.',
        },
        {
          q: 'Can we request physical film or pouch samples before mass production?',
          a: 'Yes. We ship sample packs of laminated films, stand-up pouches, and shrink sleeves for trial runs on your packaging machinery.',
        },
        {
          q: 'What is the lead time for cylinder engraving and first batch delivery?',
          a: 'Following final artwork and color proof approval, cylinder engraving takes ~5 business days, and printing, lamination, curing, and slitting take 7–10 business days.',
        },
        {
          q: 'Which artwork file formats are required for pre-press?',
          a: 'Editable vector files (Adobe Illustrator or PDF/X-4) with outlined fonts, Pantone/CMYK callouts, and exact photocell/cut-line layers.',
        },
      ],
    },
    about: {
      heroImage: '/images/machine-heliostar.jpg',
      heroImages: ['/images/azin-lineup.jpg', '/images/facility-drupa.jpg'],
      eyebrow: '',
      title: 'About Azin Chap Alborz Flexible Packaging',
      subtitle:
        'Industrial printing and multi-layer flexible packaging engineering in Caspian Industrial Park, Qazvin.',
      storyEyebrow: '',
      storyTitle: 'History & Achievements of Azin Chap Alborz (Est. 2009)',
      storyParagraphs: [
        'Founded in 2009 (1388 SH), Azin Chap Alborz Packaging Industry Co. was established to meet national demand for PVC shrink film, PVC & PET shrink sleeve labels, BOPP roll labels, cap seals, and multi-layer flexible printing across BOPP, PET, PE, PP, PVC, and aluminum foil.',
        'As Iran’s sole producer of 900mm raw PVC shrink film—equipped with 7 & 8 color rotogravure presses, an in-house European cylinder engraving line (reducing cylinder cost by 20%), and a dedicated packaging graphics unit—Azin Chap Alborz has won Golden Statuettes at Iran Print Industry Festivals and supplies top brands including Tabarok, Kalleh, Mihan, Pegah, Zarrin Ghazal (Daity), Kourosh, Oila, Famila, Binalood, Bidestan, Etka, and Porzhak.',
      ],
      facilityImage: '/images/facility-drupa.jpg',
      gallery: [
        {
          image: '/images/machine-gravure.jpg',
          title: '7 & 8-Color Rotogravure Press Line',
          caption: 'Multi-color printing on BOPP, PET, PVC, and aluminum foil with automatic registration control.',
        },
        {
          image: '/images/facility-drupa.jpg',
          title: 'Multi-Layer Lamination Line',
          caption: '2-to-4 ply solvent and solventless lamination with a controlled curing room.',
        },
        {
          image: '/images/azin-engraving-line.jpg',
          title: 'Complete European Cylinder Engraving Line',
          caption: 'In-house engraving with European machinery, reducing cylinder costs by at least 20%.',
        },
        {
          image: '/images/azin-qc-lab.jpg',
          title: 'Quality Control Laboratory',
          caption: 'Color, thickness, COF, and seal-strength verification before every shipment.',
        },
        {
          image: '/images/machine-heliostar.jpg',
          title: 'Industrial Printing Machinery Fleet',
          caption: 'Integrated printing and converting lines in Caspian Industrial City 1, Qazvin.',
        },
        {
          image: '/images/award-1.jpg',
          title: 'Golden Statuettes of Iran Print Industry',
          caption: 'Selected as the top printing house at Iran print industry festivals.',
        },
      ],
      stats: [
        { value: 'Est. 2009', label: 'Specialized experience in printing & packaging' },
        { value: '900 mm', label: 'Sole Iranian Producer of 900mm PVC Shrink Film' },
        { value: '20% Saving', label: 'Lower Cylinder Cost via In-House Engraving' },
        { value: 'Gold Trophy', label: 'Iran Print Industry Festival Winner' },
      ],
      missionEyebrow: '',
      missionTitle: 'Mission & Vision',
      missionCards: [
        {
          title: 'Our Mission',
          description:
            'To engineer high-barrier flexible packaging and precision printing that protects product freshness while elevating brand presence on retail shelves.',
        },
        {
          title: 'Our Vision',
          description:
            'To be the regional benchmark for sustainable, solventless multi-layer laminates and export-grade flexible packaging.',
        },
      ],
      valuesEyebrow: '',
      valuesTitle: 'How We Work with Industrial Brands',
      values: [
        {
          num: '01',
          title: 'Engineering Precision',
          description: 'Spectrophotometer-verified color consistency across every batch and repeat order.',
        },
        {
          num: '02',
          title: 'Food-Contact Safety',
          description: 'Food-grade films, inks, and adhesives used across printing and lamination.',
        },
        {
          num: '03',
          title: 'Proactive Pre-Press Support',
          description: 'Complimentary film-structure optimization to cut waste and lower total packaging cost.',
        },
      ],
    },
    capabilities: {
      heroImage: '/images/machine-heliostar.jpg',
      heroImages: ['/images/azin-engraving-line.jpg', '/images/machine-gravure.jpg'],
      eyebrow: '',
      title: 'Production Lines & Machinery',
      subtitle:
        'Explore our 7 & 8-color rotogravure lines, solventless lamination, shrink sleeve seaming, slitting and pouch converting capabilities.',
      allLinesLabel: 'All Production Lines',
      lines: [
        {
          id: 'roto-10',
          code: 'LINE // 01',
          category: 'Printing',
          title: '7 & 8-Color Fully Automatic Rotogravure Press',
          subtitle: 'Auto-register control and online web-video inspection',
          description:
            'High-speed printing on BOPP, PET, PVC, and aluminum foil with dual-zone controlled drying tunnels.',
          specs: [
            { label: 'Max Print Width', value: '1300 mm' },
            { label: 'Line Speed', value: 'Up to 300 m/min' },
            { label: 'Stations', value: '7 & 8 Colors + Reverse/Surface Lacquer' },
            { label: 'Color QC', value: 'X-Rite Spectrophotometer (ΔE < 1.5)' },
          ],
        },
        {
          id: 'lam-solventless',
          code: 'LINE // 02',
          category: 'Lamination',
          title: 'Solventless & Solvent-Based Lamination Lines',
          subtitle: '2-to-4 ply bonding with temperature-controlled curing rooms',
          description:
            'Bubble-free lamination and complete VOC elimination on solventless food-grade structures.',
          specs: [
            { label: 'Max Width', value: '1300 mm' },
            { label: 'Structures', value: 'BOPP / PET / AL / MET-PET / PE / CPP' },
            { label: 'Curing', value: '48-hour temperature-monitored curing room' },
            { label: 'Adhesives', value: '2-component food-grade polyurethane' },
          ],
        },
        {
          id: 'sleeve-unit',
          code: 'LINE // 03',
          category: 'Shrink Sleeve',
          title: 'Laser Seaming & Perforation Shrink Sleeve Line',
          subtitle: 'Converting printed PVC & PETG reels into applicator-ready sleeves',
          description:
            'Equipped with seam-width sensors and vertical/horizontal cap perforation accurate to ±0.3 mm.',
          specs: [
            { label: 'Layflat Range', value: '30 – 280 mm' },
            { label: 'Seaming Speed', value: 'Up to 400 m/min' },
            { label: 'Perforation', value: 'Tamper-evident cap & full-length' },
            { label: 'Verification', value: 'In-lab steam tunnel test per batch' },
          ],
        },
        {
          id: 'slit-pouch',
          code: 'LINE // 04',
          category: 'Slitting & Pouching',
          title: 'High-Speed Slitters & Multi-Format Pouch Converters',
          subtitle: 'Stand-up zippered, 3-side seal, box pouch, and valve insertion',
          description:
            'Precision slitting of jumbo reels and direct converting into retail-ready pouches.',
          specs: [
            { label: 'Slit Tolerance', value: '±0.5 mm with digital tension control' },
            { label: 'Pouch Styles', value: 'Doypack / Box Pouch / 3-Side / Center Seal' },
            { label: 'Features', value: 'Zipper, Slider, Coffee Valve, Euro-Slot' },
            { label: 'Final QC', value: 'Burst & vacuum leak testing' },
          ],
        },
        {
          id: 'pvc-shrink-production',
          code: 'LINE // 05',
          category: 'Film & Label Production',
          title: 'PVC Shrink Film & Sleeve Label Production',
          subtitle: 'Raw PVC shrink film manufacturing and conversion into applicator-ready sleeves',
          description: 'Production of PVC shrink film up to 900 mm wide in industrial gauges, with printing and conversion into shrink sleeve labels for bottles and containers.',
          specs: [
            { label: 'Production Width', value: 'Up to 900 mm' },
            { label: 'Thickness', value: '30–50 μm' },
            { label: 'Applications', value: 'Bottle and container shrink sleeves' },
            { label: 'Process', value: 'Film production, printing and conversion' },
          ],
        },
      ],
      qcEyebrow: '',
      qcTitle: 'In-House Laboratory Testing at Every Stage',
      qcSubtitle:
        'No shipment leaves our Qazvin plant without a verified Certificate of Analysis (COA).',
      qcTests: [
        {
          code: 'COF-01',
          title: 'Coefficient of Friction (COF)',
          standard: 'ASTM D1894',
          description: 'Measuring static and dynamic friction to ensure jam-free tracking on FFS baggers.',
        },
        {
          code: 'SEAL-02',
          title: 'Seal & Lamination Bond Strength',
          standard: 'ASTM F88 / F904',
          description: 'Delamination and heat-seal peel testing under calibrated load cells.',
        },
        {
          code: 'TENS-03',
          title: 'Tensile & Elongation Strength',
          standard: 'ASTM D882',
          description: 'Evaluating MD/TD web strength against high-speed tension and drop impact.',
        },
        {
          code: 'COLOR-04',
          title: 'Digital Spectrophotometer Color Match',
          standard: 'CIELAB ΔE < 1.5',
          description: 'Verifying Pantone and CMYK targets from press startup through repeat runs.',
        },
        {
          code: 'PVC-05',
          title: 'PVC Shrink Film Production',
          standard: '900 mm web width',
          description: 'In-house single- and double-layer raw PVC shrink film production, with shrinkability up to 58% for sleeve labels and cap seals.',
        },
      ],
    },
    modal: {
      close: 'Close Modal',
    },
  },
};



