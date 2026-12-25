export type Lang = "fa" | "en";
export type ThemeMode = "monochrome" | "crimson";

export interface NavItem {
  id: string;
  label: string;
}

export interface ServiceItem {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  specs: { label: string; value: string }[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  client: string;
  material: string;
  image: string;
  summary: string;
  featured?: boolean;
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
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
}

export interface ProductCategoryItem {
  id: string;
  specCode: string;
  title: string;
  subtitle: string;
  description: string;
  films: string[];
  type: "pouch" | "sleeve" | "roll" | "laminate";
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
  code: string;
  title: string;
  issuer: string;
  status: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface SiteDictionary {
  brandName: string;
  brandSub: string;
  themeLabelMono: string;
  themeLabelCrimson: string;
  quoteCta: string;
  nav: NavItem[];
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    image: string;
    metrics: { value: string; label: string }[];
  };
  services: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: ServiceItem[];
  };
  projects: {
    eyebrow: string;
    title: string;
    subtitle: string;
    filterAll: string;
    filters: string[];
    inspectLabel: string;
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
    fileMeta: string;
  };
  timeline: {
    eyebrow: string;
    title: string;
    subtitle: string;
    steps: TimelineStep[];
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    addressLabel: string;
    addressValue: string;
    phoneLabel: string;
    phoneValue: string;
    emailLabel: string;
    emailValue: string;
    formTitle: string;
    namePlaceholder: string;
    companyPlaceholder: string;
    phonePlaceholder: string;
    emailPlaceholder: string;
    servicePlaceholder: string;
    messagePlaceholder: string;
    submitButton: string;
    successMessage: string;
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
    items: ProductCategoryItem[];
  };
  brands: {
    eyebrow: string;
    title: string;
    subtitle: string;
    list: { name: string; sector: string }[];
  };
  blog: {
    eyebrow: string;
    title: string;
    subtitle: string;
    readMore: string;
    items: BlogItem[];
  };
  certificates: {
    eyebrow: string;
    title: string;
    subtitle: string;
    note: string;
    items: CertificateItem[];
  };
  faq: {
    eyebrow: string;
    title: string;
    subtitle: string;
    supportTitle: string;
    supportText: string;
    supportCta: string;
    items: FaqItem[];
  };
  footer: {
    description: string;
    quickLinksTitle: string;
    productsTitle: string;
    contactTitle: string;
    copyright: string;
    watermark: string;
  };
  modal: {
    quoteTitle: string;
    quoteSubtitle: string;
    close: string;
  };
}

export const siteContent: Record<Lang, SiteDictionary> = {
  fa: {
    brandName: "آذین چاپ البرز",
    brandSub: "صنایع چاپ و بسته‌بندی انعطاف‌پذیر",
    themeLabelMono: "تم مونوکروم",
    themeLabelCrimson: "تم لاکی",
    quoteCta: "استعلام قیمت سریع",
    nav: [
      { id: "hero", label: "صفحه اصلی" },
      { id: "services", label: "خدمات" },
      { id: "projects", label: "نمونه‌کارها" },
      { id: "timeline", label: "فرآیند اجرا" },
      { id: "blog", label: "مقالات" },
      { id: "contact", label: "تماس با ما" }
    ],
    hero: {
      eyebrow: "AZIN CHAP ALBORZ // CASPIAN INDUSTRIAL PARK",
      title: "مهندسی چاپ و بسته‌بندی انعطاف‌پذیر برای برندهای پیشرو",
      subtitle:
        "تولید تخصصی لفاف‌های چندلایه، چاپ روتوگراور ۷ و ۸ رنگ، فیلم خام PVC شرینک ۱۰۵۰ میلی‌متری، لیبل‌های شرینک اسلیو ۳۶۰ درجه و پاکت‌های ایستاده با بالاترین استانداردهای بهداشتی و صنعتی.",
      primaryCta: "درخواست استعلام قیمت",
      secondaryCta: "مشاهده نمونه‌کارها",
      image:
        "/images/azin-lineup.jpg",
      metrics: [
        { value: "تأسیس ۱۳۸۳", label: "بیش از ۲۲ سال تجربه تخصصی در صنعت چاپ و بسته‌بندی" },
        { value: "۷ و ۸ رنگ", label: "خطوط چاپ روتوگراور تمام‌اتوماتیک" },
        { value: "ISO 22000", label: "استاندارد ایمنی و بهداشت بسته‌بندی غذایی" },
        { value: "+۲۴۰ برند", label: "همکاری فعال با صنایع غذایی، دارویی و شوینده" }
      ]
    },
    services: {
      eyebrow: "SERVICES // واحدهای تولیدی",
      title: "خدمات یکپارچه چاپ و تبدیل فیلم‌های پلیمری",
      subtitle:
        "خط چاپ هفت‌وهشت‌رنگ تمام‌اتوماتیک، خط کامل سیلندسازی، درزگیری و Perforation / Sleeve Shrink و تولید فیلم PVC — همه زیر یک سقف، با کنترل کیفیت دقیق در آذین چاپ البرز.",
      items: [
        {
          id: "rotogravure",
          code: "01",
          title: "خط چاپ هفت‌وهشت‌رنگ تمام‌اتوماتیک",
          subtitle: "دقت رجیستر اتوماتیک و دوربین بازرسی آنلاین (Web Video)",
          description:
            "مناسب چاپ روی فیلم‌های BOPP، PET، PVC، سلفون و فویل آلومینیوم با سرعت بالا و خشک‌کن‌های دوگانه کنترل‌شده.",
          specs: [
            { label: "حداکثر عرض چاپ", value: "۱۳۰۰ میلی‌متر" },
            { label: "سرعت خط تولید", value: "تا ۳۰۰ متر بر دقیقه" },
            { label: "ایستگاه رنگ", value: "۷ و ۸ رنگ + چاپ پشت و رو هم‌زمان" },
            { label: "تست رنگ", value: "اسپکتروفتومتر X-Rite (ΔE < 1.5)" }
          ]
        },
        {
          id: "cylinder",
          code: "02",
          title: "خط کامل سیلندسازی",
          subtitle: "ساخت و حکاکی سیلندر با تجهیزات اروپایی",
          description:
            "خط کامل ساخت و حکاکی سیلندرهای روتوگراور با تجهیزات اروپایی که حداقل ۲۰ درصد قیمت تمام‌شده سیلندر را برای مشتریان کاهش می‌دهد.",
          specs: [
            { label: "نوع خط", value: "ساخت و حکاکی سیلندر اروپایی" },
            { label: "صرفه‌جویی", value: "حداقل ۲۰٪ کاهش هزینه سیلندر" },
            { label: "خدمات مرتبط", value: "لیتوگرافی، پروف رنگ و ساخت سیلندر" },
            { label: "کاربرد", value: "تأمین سیلندر خطوط چاپ روتوگراور" }
          ]
        },
        {
          id: "sleeve-unit",
          code: "03",
          title: "خط درزگیری و Perforation / Sleeve Shrink",
          subtitle: "تبدیل رول چاپی PVC و PETG به لیبل اسلیو آماده نصب",
          description:
            "مجهز به سنسور کنترل درز و پرفراژ عمودی و افقی با دقت زیر ۰.۳ میلی‌متر برای دستگاه‌های اسلیور پرسرعت.",
          specs: [
            { label: "محدوده لی‌فلت (Layflat)", value: "۳۰ تا ۲۸۰ میلی‌متر" },
            { label: "سرعت درزگیری", value: "تا ۴۰۰ متر بر دقیقه" },
            { label: "پرفراژ", value: "آسان‌بازشو درب بطری + تمام‌طول" },
            { label: "تست کنترل", value: "تونل بخار آزمایشگاهی برای هر بچ" }
          ]
        },
        {
          id: "pvc-shrink-production",
          code: "04",
          title: "تولید فیلم PVC",
          subtitle: "تولید فیلم خام PVC شرینک",
          description:
            "تولید فیلم PVC شرینک با عرض ۱۰۵۰ میلی‌متر و ضخامت‌های صنعتی برای لیبل اسلیو بطری‌ها و ظروف.",
          specs: [
            { label: "عرض تولید", value: "تا ۱۰۵۰ میلی‌متر" },
            { label: "ضخامت", value: "۳۰ تا ۵۰ میکرون" },
            { label: "کاربرد", value: "لیبل اسلیو بطری و ظروف" }
          ]
        }
      ]
    },
    projects: {
      eyebrow: "PORTFOLIO // نمونه‌کارهای منتخب",
      title: "پروژه‌های اجرا شده برای صنایع مختلف",
      subtitle:
        "نمونه‌هایی از تولیدات چاپی و بسته‌بندی انعطاف‌پذیر اجرا شده با تمرکز بر دقت رنگ، کیفیت لمینت و عملکرد در قفسه فروشگاه.",
      filterAll: "همه پروژه‌ها",
      filters: ["بسته‌بندی غذایی", "شرینک اسلیو", "پاکت قهوه و خشکبار", "شوینده و بهداشتی"],
      inspectLabel: "مشاهده مشخصات فنی",
      items: [
        {
          id: "proj-1",
          title: "لفاف سه‌لایه متالایز اسنک و چیپس",
          category: "بسته‌بندی غذایی",
          client: 'مزمز',
          material: "BOPP 20μ + MET-BOPP 20μ + PE",
          image:
            "/images/machine-gravure.jpg",
          summary:
            "چاپ روتوگراور ۷ و ۸ رنگ با لاک مات موضعی و مقاومت بالا در برابر نفوذ نور و اکسیژن برای حفظ تردی محصول. این ساختار سه لایه متالایز با سد نفوذپذیری تقویت‌شده، علاوه بر حفظ عطر و طعم محصول، ثبات رنگ و چسبندگی لمینت را در تیراژهای بالا و خطوط بستهبندی پرسرعت تضمین میکند و عملکردی پایدار را در طول دوره نگهداری و در قفسه فروشگاه فراهم میآورد.",
          featured: true
        },
        {
          id: "proj-2",
          title: "لیبل شرینک اسلیو ۳۶۰ درجه بطری نوشیدنی",
          category: "شرینک اسلیو",
          client: 'زمزم',
          material: "PVC Shrink Film 45μ",
          image:
            "/images/product-all.webp",
          summary:
            "چاپ معکوس با جوهرهای مقاوم در برابر سایش و رطوبت سردخانه به همراه پرفراژ درب بطری."
        },
        {
          id: "proj-3",
          title: "پاکت ایستاده زیپ‌دار و سوپاپ‌دار قهوه تخصصی",
          category: "پاکت قهوه و خشکبار",
          client: 'هاراز',
          material: "Matte BOPP + Aluminum Foil + LLDPE",
          image:
            "/images/facility-drupa.jpg",
          summary:
            "ساختار چهارلایه با سوپاپ یک‌طرفه خروج گاز و حس لمس مخملی (Soft-Touch Matte)."
        },
        {
          id: "proj-4",
          title: "لفاف بسته‌بندی پودر شوینده و کپسول لباسشویی",
          category: "شوینده و بهداشتی",
          client: 'پاک‌نام',
          material: "PET 12μ + High-Barrier PE 90μ",
          image:
            "/images/azin-shrink-labels.webp",
          summary:
            "مقاومت شیمیایی بالا در برابر مواد قلیایی و دوخت حرارتی تقویت‌شده برای اوزان بالا."
        },
        {
          id: "proj-5",
          title: "لفاف بسته‌بندی بستنی و لبنیات سردخانه‌ای",
          category: "بسته‌بندی غذایی",
          client: 'میهن',
          material: "Pearlized BOPP 35μ + Cold-Seal",
          image:
            "/images/azin-film-rolls.webp",
          summary:
            "مجهز به چسب سرد (Cold Seal) جهت بسته‌بندی بدون حرارت و حفظ بافت محصولات منجمد."
        }
      ]
    },
    whyUs: {
      eyebrow: "WHY US // مزیت‌های رقابتی",
      title: "چرا برندهای صنعتی آذین چاپ البرز را انتخاب می‌کنند؟",
      subtitle:
        "ترکیب ماشین‌آلات روز اروپا و آسیا، آزمایشگاه کنترل کیفیت و تعهد دقیق به زمان‌بندی تحویل سفارش‌ها.",
      items: [
        {
          num: "۰۱",
          title: "دقت رجیستر و ثبات رنگ در تیراژ بالا",
          description:
            "استفاده از اسپکتروفتومتر دیجیتال و سیستم کنترل رجیستر آنلاین برای تطابق کامل رنگ در تمام رول‌های تولیدی."
        },
        {
          num: "۰۲",
          title: "مواد اولیه گرید غذایی و دارای گواهی",
          description:
            "تأمین فیلم‌ها، چسب‌ها و جوهرهای چاپ از معتبرترین تولیدکنندگان دارای استاندارد تماس با مواد غذایی."
        },
        {
          num: "۰۳",
          title: "آزمایشگاه کنترل کیفیت اختصاصی",
          description:
            "انجام تست‌های استحکام دوخت، ضریب اصطکاک (COF)، مقاومت کششی و تست نفوذپذیری پیش از ارسال بار."
        },
        {
          num: "۰۴",
          title: "مشاوره مهندسی ساختار فیلم",
          description:
            "انتخاب بهینه‌ترین ترکیب لایه‌ها متناسب با دستگاه بسته‌بندی مشتری برای کاهش ضایعات و هزینه تمام‌شده."
        },
        {
          num: "۰۵",
          title: "تعهد زمان‌بندی و برنامه‌ریزی تولید",
          description:
            "اعلام زمان دقیق تحویل از مرحله ساخت سیلندر یا کلیشه تا ارسال رول و پاکت نهایی به کارخانه شما."
        },
        {
          num: "۰۶",
          title: "موقعیت لجستیکی ممتاز در قزوین",
          description:
            "استقرار در شهرک صنعتی کاسپین قزوین با دسترسی سریع به شاهراه‌های اصلی شمال، مرکز و غرب کشور."
        }
      ]
    },
    catalog: {
      eyebrow: "TECHNICAL SPEC BOOK // 2026",
      title: "کاتالوگ فنی ساختارهای فیلم و خدمات چاپ آذین چاپ",
      subtitle:
        "مشخصات کامل ضخامت فیلم‌ها، ساختارهای لمینت، ابعاد پاکت‌های استاندارد و راهنمای آماده‌سازی فایل‌های پیش‌ازچاپ را دانلود کنید.",
      button: "دانلود کاتالوگ فنی (PDF)",
      fileMeta: "PDF / 4.2 MB — نسخه به‌روزرسانی ۱۴۰۵"
    },
    timeline: {
      eyebrow: "",
      title: "از فایل طراحی تا تحویل رول و پاکت نهایی",
      subtitle:
        "فرآیند شفاف و مرحله‌به‌مرحله برای تضمین کیفیت چاپ و تحویل به‌موقع محموله به خط تولید شما.",
      steps: [
        {
          step: "گام ۰۱",
          title: "مشاوره فنی و انتخاب ساختار فیلم",
          duration: "۱ تا ۲ روز کاری",
          description:
            "بررسی نوع محصول، شرایط نگهداری، سرعت دستگاه بسته‌بندی و پیشنهاد ترکیب بهینه لایه‌ها."
        },
        {
          step: "گام ۰۲",
          title: "لیتوگرافی، پروف رنگ و ساخت سیلندر",
          duration: "۴ تا ۶ روز کاری",
          description:
            "تفکیک رنگ تخصصی، تهیه نمونه‌رنگ تاییدیه (Color Proof) و حکاکی دقیق سیلندرهای روتوگراور."
        },
        {
          step: "گام ۰۳",
          title: "چاپ، لمینت و پخت در اتاق کیورینگ",
          duration: "۵ تا ۸ روز کاری",
          description:
            "اجرای چاپ چندرنگ، لمینت چندلایه و نگهداری رول‌ها در دمای کنترل‌شده جهت تثبیت چسبندگی."
        },
        {
          step: "گام ۰۴",
          title: "برش، پاکت‌سازی، QC و ارسال",
          duration: "۲ تا ۴ روز کاری",
          description:
            "اسلیت دقیق مطابق عرض بوبین، پاکت‌سازی، کنترل کیفیت نهایی و ارسال پالت‌بندی‌شده."
        }
      ]
    },
    contact: {
      eyebrow: "CONTACT US // ارتباط مستقیم",
      title: "ثبت درخواست استعلام قیمت و مشاوره فنی",
      subtitle:
        "کارشناسان فنی و فروش آذین چاپ البرز آماده بررسی مشخصات بسته‌بندی شما و ارائه پیش‌فاکتور دقیق هستند.",
      addressLabel: "آدرس کارخانه",
      addressValue: "قزوین، شهرک صنعتی کاسپین، بلوار دهخدا، خیابان سعدی — مجتمع آذین چاپ البرز",
      phoneLabel: "تلفن‌های تماس",
      phoneValue: "۰۲۸-۳۲۴۸۴۹۴۳ الی ۶  |  ۰۹۱۲۷۸۰۱۲۴۱",
      emailLabel: "پست الکترونیک",
      emailValue: "arjmand.chap.co@gmail.com",
      formTitle: "فرم درخواست سریع",
      namePlaceholder: "نام و نام خانوادگی",
      companyPlaceholder: "نام شرکت یا برند",
      phonePlaceholder: "شماره تماس مستقیم",
      emailPlaceholder: "name@company.com",
      servicePlaceholder: "نوع محصول (لفاف، پاکت ایستاده، شرینک اسلیو...)",
      messagePlaceholder: "ابعاد تقریبی، تیراژ یا توضیحات فنی مورد نظر...",
      submitButton: "ارسال درخواست استعلام",
      successMessage: "درخواست شما ثبت شد. کارشناسان فنی آذین چاپ به‌زودی با شما تماس می‌گیرند."
    },
    testimonials: {
      eyebrow: "TESTIMONIALS // دیدگاه مشتریان",
      title: "اعتماد مدیران تولید و خرید صنایع کشور",
      subtitle:
        "تجربه همکاری برندهای غذایی، لبنی و بهداشتی با واحدهای چاپ و کنترل کیفیت آذین چاپ البرز.",
      items: [
        {
          id: "t-1",
          name: "مهندس فرهاد رضایی",
          role: "مدیر زنجیره تأمین",
          company: "گروه صنایع غذایی کاسپین",
          quote:
            "ثبات رنگ در پارت‌های مختلف و دقت عرض برش رول‌ها باعث شد سرعت خطوط بسته‌بندی افقی ما بدون توقف و ضایعات حفظ شود."
        },
        {
          id: "t-2",
          name: "سارا محمدی",
          role: "مدیر توسعه محصول و برند",
          company: "شرکت نوشیدنی‌های طبیعی البرز",
          quote:
            "کیفیت چاپ و جمع‌شوندگی لیبل‌های شرینک اسلیو روی بطری‌های با انحنای زیاد کاملاً بی‌نقص و مطابق نمونه تایید شده بود."
        },
        {
          id: "t-3",
          name: "مهندس امیرحسین کریمی",
          role: "مدیر کارخانه",
          company: "مجتمع تولیدی پاک‌شیمی",
          quote:
            "پشتیبانی فنی پیش از چاپ و پایبندی دقیق به زمان تحویل قراردادها، آذین چاپ را به شریک مطمئن بسته‌بندی ما تبدیل کرده است."
        }
      ]
    },
    categories: {
      eyebrow: "PRODUCT CATEGORIES // دسته‌بندی محصولات",
      title: "راهکارهای تخصصی برای هر نوع بسته‌بندی",
      subtitle:
        "طراحی ساختار فیلم بر اساس ویژگی‌های فیزیکی، شیمیایی و شرایط ماندگاری محصول شما.",
      items: [
        {
          id: "cat-1",
          specCode: "SPEC // 01",
          title: "پاکت‌های ایستاده و سه‌طرف دوخت (Stand-Up Pouch)",
          subtitle: "مناسب قهوه، خشکبار، ادویه، چای و غذای حیوانات خانگی",
          description:
            "ایستایی عالی در قفسه فروشگاه با قابلیت نصب زیپ کیپ، سوپاپ یک‌طرفه و پنجره شفاف.",
          films: ["MATTE BOPP", "MET-PET", "LLDPE"],
          type: "pouch"
        },
        {
          id: "cat-2",
          specCode: "SPEC // 02",
          title: "لیبل‌های شرینک اسلیو (360° Shrink Sleeve)",
          subtitle: "مناسب بطری‌های لبنیات، آبمیوه، نوشابه و ظروف شوینده",
          description:
            "پوشش کامل بدنه و درب بطری با مقاومت بالا در برابر رطوبت و ضربه در زنجیره سرد.",
          films: ["PVC 40-50μ", "PETG 45μ"],
          type: "sleeve"
        },
        {
          id: "cat-3",
          specCode: "SPEC // 03",
          title: "رول‌های بسته‌بندی اتوماتیک (Form-Fill-Seal Rolls)",
          subtitle: "مناسب خطوط بسته‌بندی عمودی و افقی پرسرعت",
          description:
            "تولید شده با ضریب اصطکاک کنترل‌شده (COF) جهت حرکت روان روی یقه دستگاه‌های بسته‌بندی.",
          films: ["BOPP", "CPP", "PEARL BOPP"],
          type: "roll"
        },
        {
          id: "cat-4",
          specCode: "SPEC // 04",
          title: "لفاف‌های با مانعیت بالا (High-Barrier Laminates)",
          subtitle: "مناسب محصولات حساس به اکسیژن، رطوبت و اشعه UV",
          description:
            "ساختارهای چندلایه دارای فویل آلومینیوم یا فیلم‌های متالایز برای حداکثر ماندگاری.",
          films: ["PET / AL / PE", "BOPP / MET-PET / PE"],
          type: "laminate"
        }
      ]
    },
    brands: {
      eyebrow: "TRUSTED BY // همکاران صنعتی",
      title: "برندهایی که به کیفیت چاپ ما اعتماد کرده‌اند",
      subtitle:
        "همکاری مستمر با بیش از ۲۴۰ واحد تولیدی در حوزه‌های صنایع غذایی، نوشیدنی، لبنیات، دارویی و شوینده.",
      list: [
        { name: "تبرک", sector: "صنایع غذایی" },
        { name: "کاله", sector: "لبنیات و پروتئین" },
        { name: "میهن", sector: "لبنیات و بستنی" },
        { name: "پگاه", sector: "لبنیات" },
        { name: "اویلا", sector: "لبنیات" },
        { name: "فامیلا", sector: "لبنیات" },
        { name: "زر ماکارون", sector: "صنایع غذایی" },
        { name: "کشت و صنعت کوروش", sector: "گروه صنعتی غذایی" }
      ]
    },
    blog: {
      eyebrow: "JOURNAL // دانشنامه چاپ و بسته‌بندی",
      title: "مقالات تخصصی مهندسی چاپ و فیلم‌های پلیمری",
      subtitle:
        "بررسی فنی تکنولوژی‌های چاپ، انتخاب ساختار فیلم و استانداردهای روز صنعت بسته‌بندی انعطاف‌پذیر.",
      readMore: "مطالعه مقاله کامل",
      items: [
        {
          id: "blog-1",
          category: "مهندسی مواد و لمینت",
          date: "۱۸ آبان ۱۴۰۵",
          readTime: "۶ دقیقه مطالعه",
          title: "مقایسه لمینت بدون حلال (Solventless) و حلالی در بسته‌بندی مواد غذایی",
          excerpt:
            "بررسی تفاوت‌های ساختاری، ایمنی بهداشتی، سرعت کیورینگ و کاربرد هر روش در تولید لفاف‌های چندلایه غذایی.",
          content:
            "در صنعت بسته‌بندی انعطاف‌پذیر مدرن، انتخاب سیستم لمینت مناسب نقش تعیین‌کننده‌ای در ایمنی محصول و هزینه تمام‌شده دارد. لمینت بدون حلال (Solventless) به دلیل حذف کامل ترکیبات آلی فرار (VOC)، ایمنی بسیار بالایی برای تماس غیرمستقیم با مواد غذایی فراهم می‌کند و مصرف انرژی خشک‌کن را به صفر می‌رساند. در مقابل، برای ساختارهای بسیار حساس نظیر بسته‌بندی‌های استریل یا محصولات اسیدی با فویل آلومینیوم، لمینت حلالی همچنان بالاترین مقاومت شیمیایی و حرارتی را ارائه می‌دهد.",
          image:
            "/images/facility-drupa.jpg",
          featured: true
        },
        {
          id: "blog-2",
          category: "تکنولوژی چاپ",
          date: "۰۴ آبان ۱۴۰۵",
          readTime: "۴ دقیقه مطالعه",
          title: "چرا چاپ روتوگراور انتخاب اول تیراژهای بالا در صنعت بسته‌بندی است؟",
          excerpt:
            "تحلیل دوام سیلندرهای حکاکی‌شده، یکنواختی انتقال مرکب و دقت بازتولید ترام‌های ظریف در چاپ گراور.",
          content:
            "چاپ روتوگراور به دلیل انتقال مستقیم مرکب از سلول‌های حکاکی‌شده روی سیلندر فولادی به سطح فیلم، قادر است تراکم رنگ یکنواختی را از اولین متر تا آخرین متر یک سفارش چندصدهزار متری حفظ کند.",
          image:
            "/images/machine-gravure.jpg"
        },
        {
          id: "blog-3",
          category: "شرینک اسلیو",
          date: "۲۲ مهر ۱۴۰۵",
          readTime: "۵ دقیقه مطالعه",
          title: "نکات کلیدی طراحی گرافیک برای لیبل‌های شرینک اسلیو بدون اعوجاج",
          excerpt:
            "چگونه میزان جمع‌شوندگی فیلم PVC و PETG را پیش از چاپ در طراحی قالب بطری محاسبه کنیم؟",
          content:
            "هنگامی که یک لیبل شرینک اسلیو وارد تونل بخار یا هوای گرم می‌شود، در نقاط دارای انحنای بیشتر بطری جمع‌شوندگی بیشتری رخ می‌دهد. جبران‌سازی (Pre-distortion) گرافیک در مرحله پیش‌ازچاپ تضمین می‌کند که لوگو و تایپوگرافی پس از شرینک کاملاً متناسب دیده شوند.",
          image:
            "/images/azin-shrink-labels.webp"
        }
      ]
    },
    certificates: {
      eyebrow: "CERTIFICATIONS // گواهینامه‌ها و استانداردها",
      title: "تضمین کیفیت و انطباق با استانداردهای بین‌المللی",
      subtitle:
        "نظام مدیریت کیفیت و ایمنی بهداشتی در تمامی مراحل تأمین مواد اولیه، چاپ، لمینت و انبارش.",
      note: "",
      items: [
        {
          code: "ISO 9001:2015",
          title: "سیستم مدیریت کیفیت",
          issuer: "کنترل فرآیندهای تولید و رضایت مشتری",
          status: "گواهی معتبر"
        },
        {
          code: "ISO 22000:2018",
          title: "مدیریت ایمنی مواد غذایی",
          issuer: "استاندارد بهداشتی بسته‌بندی صنایع غذایی",
          status: "گواهی معتبر"
        },
        {
          code: "HACCP",
          title: "تحلیل خطر و نقاط کنترل بحرانی",
          issuer: "پایش بهداشتی خطوط چاپ و لمینت",
          status: "انطباق کامل"
        },
        {
          code: "GMP",
          title: "اصول بهینه‌سازی تولید",
          issuer: "استاندارد محیطی و نظافت سالن‌های تولید",
          status: "انطباق کامل"
        }
      ]
    },
    faq: {
      eyebrow: "FAQ // پرسش‌های متداول",
      title: "پاسخ به سوالات رایج مشتریان و مدیران خرید",
      subtitle:
        "اطلاعات کاربردی درباره حداقل تیراژ سفارش، ساخت سیلندر، زمان تحویل و نحوه ارسال فایل‌های طراحی.",
      supportTitle: "سوال فنی دیگری دارید؟",
      supportText:
        "تیم پیش‌ازچاپ و مهندسی فروش ما آماده بررسی فایل طراحی یا نمونه بسته‌بندی فعلی شما هستند.",
      supportCta: "گفت‌وگو با کارشناس فنی",
      items: [
        {
          q: "حداقل تیراژ سفارش برای چاپ روتوگراور و پاکت‌سازی چقدر است؟",
          a: "حداقل تیراژ بسته به عرض رول، تعداد رنگ و ساختار فیلم معمولاً از ۳۰۰ تا ۵۰۰ کیلوگرم برای رول‌های چاپی و حدود ۱۰٬۰۰۰ عدد برای پاکت‌های اختصاصی آغاز می‌شود."
        },
        {
          q: "آیا امکان ارسال نمونه فیزیکی ساختار فیلم قبل از تولید انبوه وجود دارد؟",
          a: "بله، پکیج نمونه فیلم‌ها، پاکت‌های لمینت شده و لیبل‌های شرینک تولیدی کارخانه جهت تست روی دستگاه بسته‌بندی شما ارسال می‌گردد."
        },
        {
          q: "مدت زمان ساخت سیلندرهای روتوگراور و تحویل اولین پارت چقدر است؟",
          a: "پس از تایید نهایی طرح و پروف رنگ، ساخت سیلندرها حدود ۵ روز کاری و فرآیند چاپ، لمینت، کیورینگ و برش بین ۷ تا ۱۰ روز کاری زمان می‌برد."
        },
        {
          q: "فایل‌های طراحی گرافیک را با چه فرمتی باید ارسال کنیم؟",
          a: "فایل‌های لایه‌باز برداری (Adobe Illustrator یا PDF/X-4) همراه با فونت‌های Convert شده، کدهای رنگ Pantone یا CMYK و نقشه دقیق فوتوسل و برش."
        }
      ]
    },
    footer: {
      description:
        "مجتمع چاپ و بسته‌بندی آذین چاپ البرز — تولیدکننده تخصصی لفاف‌های چندلایه، چاپ روتوگراور، شرینک اسلیو و پاکت‌های صنعتی در شهرک صنعتی کاسپین قزوین.",
      quickLinksTitle: "دسترسی سریع",
      productsTitle: "خدمات و محصولات",
      contactTitle: "اطلاعات تماس کارخانه",
      copyright: "© ۱۴۰۵ تمامی حقوق برای شرکت آذین چاپ البرز محفوظ است.",
      watermark: "AZIN CHAP"
    },
    modal: {
      quoteTitle: "درخواست سریع استعلام قیمت چاپ و بسته‌بندی",
      quoteSubtitle: "مشخصات سفارش خود را وارد کنید تا کارشناسان ما در کمتر از ۲ ساعت کاری تماس بگیرند.",
      close: "بستن پنجره"
    }
  },
  en: {
    brandName: "Azin Chap Alborz",
    brandSub: "Flexible Packaging & Rotogravure Printing",
    themeLabelMono: "Monochrome",
    themeLabelCrimson: "Crimson",
    quoteCta: "Quick Quote",
    nav: [
      { id: "hero", label: "Home" },
      { id: "services", label: "Services" },
      { id: "projects", label: "Projects" },
      { id: "timeline", label: "Timeline" },
      { id: "blog", label: "Blog" },
      { id: "contact", label: "Contact" }
    ],
    hero: {
      eyebrow: "AZIN CHAP ALBORZ // CASPIAN INDUSTRIAL PARK",
      title: "Precision Flexible Packaging & Commercial Printing for Leading Brands",
      subtitle:
        "7 & 8-color rotogravure printing, multi-layer solventless lamination, 360° shrink sleeve labels, and custom stand-up pouches engineered to food-grade standards.",
      primaryCta: "Request a Quote",
      secondaryCta: "Explore Projects",
      image:
        "/images/azin-lineup.jpg",
      metrics: [
        { value: "Est. 2004", label: "22+ Years of Industrial Print & Packaging Expertise" },
        { value: "7 & 8-Color", label: "Automated Rotogravure Lines" },
        { value: "ISO 22000", label: "Certified Food-Safe Packaging Hygiene" },
        { value: "240+ Brands", label: "Trusted Across Food, Dairy & Home Care" }
      ]
    },
    services: {
      eyebrow: "SERVICES // PRODUCTION UNITS",
      title: "End-to-End Polymer Printing & Converting",
      subtitle:
        "Fully automatic 7 & 8-color printing line, complete cylinder engraving line, seaming & perforation / sleeve shrink, and PVC film production — all under one roof with in-house quality control at Azin Chap Alborz.",
      items: [
        {
          id: "rotogravure",
          code: "01",
          title: "Fully Automatic 7 & 8-Color Printing Line",
          subtitle: "Auto-register control and online web-video inspection",
          description:
            "High-speed printing on BOPP, PET, PVC, and aluminum foil with dual-zone controlled drying tunnels.",
          specs: [
            { label: "Max Print Width", value: "1300 mm" },
            { label: "Line Speed", value: "Up to 300 m/min" },
            { label: "Stations", value: "7 & 8 Colors + Reverse/Surface Lacquer" },
            { label: "Color QC", value: "X-Rite Spectrophotometer (ΔE < 1.5)" }
          ]
        },
        {
          id: "cylinder",
          code: "02",
          title: "Complete Cylinder Engraving Line",
          subtitle: "In-house cylinder manufacturing with European machinery",
          description:
            "Complete rotogravure cylinder manufacturing and engraving line with European equipment, reducing finished cylinder costs for customers by at least 20%.",
          specs: [
            { label: "Line Type", value: "European Cylinder Manufacturing & Engraving" },
            { label: "Savings", value: "At least 20% lower cylinder cost" },
            { label: "Related Services", value: "Pre-press, color proof & cylinder engraving" },
            { label: "Application", value: "Supplying rotogravure printing lines" }
          ]
        },
        {
          id: "sleeve-unit",
          code: "03",
          title: "Seaming & Perforation Line / Sleeve Shrink",
          subtitle: "Converting printed PVC & PETG reels into applicator-ready sleeves",
          description:
            "Equipped with seam-width sensors and vertical/horizontal cap perforation accurate to ±0.3 mm.",
          specs: [
            { label: "Layflat Range", value: "30 – 280 mm" },
            { label: "Seaming Speed", value: "Up to 400 m/min" },
            { label: "Perforation", value: "Tamper-evident cap & full-length" },
            { label: "Verification", value: "In-lab steam tunnel test per batch" }
          ]
        },
        {
          id: "pvc-shrink-production",
          code: "04",
          title: "PVC Film Production",
          subtitle: "Raw PVC shrink film manufacturing",
          description:
            "Production of PVC shrink film up to 1050 mm wide in industrial gauges for bottle and container shrink sleeve labels.",
          specs: [
            { label: "Production Width", value: "Up to 1050 mm" },
            { label: "Thickness", value: "30–50 μm" },
            { label: "Applications", value: "Bottle and container shrink sleeves" }
          ]
        }
      ]
    },
    projects: {
      eyebrow: "PORTFOLIO // SELECTED WORKS",
      title: "Production Case Studies Across Industries",
      subtitle:
        "Flexible packaging and label runs engineered for color accuracy, barrier performance, and shelf impact.",
      filterAll: "All Projects",
      filters: ["Food Packaging", "Shrink Sleeve", "Coffee & Nuts", "Home & Personal Care"],
      inspectLabel: "Inspect Technical Specs",
      items: [
        {
          id: "proj-1",
          title: "3-Ply Metallized Snack & Chips Film",
          category: "Food Packaging",
          client: 'MazMaz',
          material: "BOPP 20μ + MET-BOPP 20μ + PE",
          image:
            "/images/machine-gravure.jpg",
          summary:
            "7 & 8-color rotogravure print with selective matte varnish and a high oxygen/light barrier to preserve crispness. The three-layer metallized structure adds reinforced barrier performance, locking in aroma and flavour while keeping colour consistency and laminate bond strength stable through high-volume runs and high-speed packaging lines, so the pack performs reliably throughout its shelf life and stands out on the retail shelf.",
          featured: true
        },
        {
          id: "proj-2",
          title: "360° Beverage Bottle Shrink Sleeve",
          category: "Shrink Sleeve",
          client: 'Zamzam',
          material: "PVC Shrink Film 45μ",
          image:
            "/images/product-all.webp",
          summary:
            "Reverse-printed with cold-chain scuff-resistant inks and cap tamper-evident perforation."
        },
        {
          id: "proj-3",
          title: "Stand-Up Zipper & Valve Coffee Pouch",
          category: "Coffee & Nuts",
          client: 'Haraz',
          material: "Matte BOPP + Aluminum Foil + LLDPE",
          image:
            "/images/facility-drupa.jpg",
          summary:
            "4-layer aluminum barrier structure with one-way aroma valve and soft-touch matte finish."
        },
        {
          id: "proj-4",
          title: "Heavy-Duty Detergent & Pod Laminate",
          category: "Home & Personal Care",
          client: 'Paknam',
          material: "PET 12μ + High-Barrier PE 90μ",
          image:
            "/images/azin-shrink-labels.webp",
          summary:
            "High chemical resistance against alkaline formulations with reinforced heat-seal strength."
        },
        {
          id: "proj-5",
          title: "Cold-Seal Ice Cream & Dairy Wrapper",
          category: "Food Packaging",
          client: 'Mihan',
          material: "Pearlized BOPP 35μ + Cold-Seal",
          image:
            "/images/azin-film-rolls.webp",
          summary:
            "Patterned cold-seal adhesive enabling heat-free high-speed wrapping for frozen products."
        }
      ]
    },
    whyUs: {
      eyebrow: "WHY US // COMPETITIVE EDGE",
      title: "Why Industrial Brands Choose Azin Chap Alborz",
      subtitle:
        "Modern European & Asian converting lines, an in-house QC laboratory, and strict adherence to delivery schedules.",
      items: [
        {
          num: "01",
          title: "Micron-Level Registration & Color Stability",
          description:
            "Digital spectrophotometers and online auto-registration ensure Delta-E consistency across every roll."
        },
        {
          num: "02",
          title: "Certified Food-Grade Raw Materials",
          description:
            "Films, inks, and solventless adhesives sourced from accredited food-contact-compliant suppliers."
        },
        {
          num: "03",
          title: "Dedicated Quality Control Lab",
          description:
            "Seal strength, coefficient of friction (COF), tensile, and bond tests verified before dispatch."
        },
        {
          num: "04",
          title: "Film Structure Engineering",
          description:
            "Tailored barrier layers matched to your packaging line speed to minimize waste and cost."
        },
        {
          num: "05",
          title: "Reliable Production Scheduling",
          description:
            "Transparent milestones from cylinder engraving to palletized roll and pouch delivery."
        },
        {
          num: "06",
          title: "Strategic Caspian Industrial Hub",
          description:
            "Located in Qazvin Caspian Industrial Park with direct highway access across the country."
        }
      ]
    },
    catalog: {
      eyebrow: "TECHNICAL SPEC BOOK // 2026",
      title: "Download the Azin Chap Film & Print Spec Catalog",
      subtitle:
        "Explore complete laminate structures, film thicknesses, standard pouch dimensions, and pre-press artwork guidelines.",
      button: "Download Technical Catalog (PDF)",
      fileMeta: "PDF / 4.2 MB — 2026 Edition"
    },
    timeline: {
      eyebrow: "",
      title: "From Artwork File to Finished Rolls & Pouches",
      subtitle:
        "A transparent, four-stage production workflow built for repeatable print quality and on-time delivery.",
      steps: [
        {
          step: "STEP 01",
          title: "Technical Consultation & Film Spec",
          duration: "1–2 Business Days",
          description:
            "Evaluating product barrier needs, shelf life, and packaging machine parameters."
        },
        {
          step: "STEP 02",
          title: "Pre-Press, Color Proof & Cylinders",
          duration: "4–6 Business Days",
          description:
            "Color separation, contract proof approval, and precision rotogravure cylinder engraving."
        },
        {
          step: "STEP 03",
          title: "Printing, Lamination & Curing",
          duration: "5–8 Business Days",
          description:
            "Multi-color press run, multi-ply lamination, and thermal curing room stabilization."
        },
        {
          step: "STEP 04",
          title: "Slitting, Pouching, QC & Dispatch",
          duration: "2–4 Business Days",
          description:
            "Precision bobbin slitting, pouch converting, final lab inspection, and palletized shipping."
        }
      ]
    },
    contact: {
      eyebrow: "CONTACT US // DIRECT INQUIRY",
      title: "Request a Quotation or Technical Consultation",
      subtitle:
        "Share your packaging dimensions and volume requirements for a detailed engineering and commercial proposal.",
      addressLabel: "Factory Address",
      addressValue: "Saadi St., Dehkhoda Blvd., Caspian Industrial Park, Qazvin — Azin Chap Alborz",
      phoneLabel: "Direct Telephone",
      phoneValue: "+98 28 3248 4943-6  |  +98 912 780 1241",
      emailLabel: "Email Address",
      emailValue: "arjmand.chap.co@gmail.com",
      formTitle: "Quick Quotation Form",
      namePlaceholder: "Full Name",
      companyPlaceholder: "Company / Brand Name",
      phonePlaceholder: "Phone Number",
      emailPlaceholder: "name@company.com",
      servicePlaceholder: "Product Type (Roll Film, Stand-Up Pouch, Shrink Sleeve...)",
      messagePlaceholder: "Approximate dimensions, order quantity, or technical notes...",
      submitButton: "Submit Quotation Request",
      successMessage: "Your request has been received. Our technical sales team will contact you shortly."
    },
    testimonials: {
      eyebrow: "TESTIMONIALS // CLIENT FEEDBACK",
      title: "Trusted by Production & Procurement Leaders",
      subtitle:
        "Feedback from food, dairy, and household brands partnering with Azin Chap Alborz.",
      items: [
        {
          id: "t-1",
          name: "Eng. Farhad Rezaei",
          role: "Supply Chain Director",
          company: "Caspian Food Industries",
          quote:
            "Batch-to-batch color consistency and accurate bobbin slitting width keep our horizontal flow-wrap lines running without downtime."
        },
        {
          id: "t-2",
          name: "Sara Mohammadi",
          role: "Brand & Packaging Manager",
          company: "Alborz Natural Beverages",
          quote:
            "The print vibrancy and controlled shrink curve on our contoured bottles matched our approved proof down to the finest detail."
        },
        {
          id: "t-3",
          name: "Eng. Amirhossein Karimi",
          role: "Plant Manager",
          company: "Pakshimi Manufacturing",
          quote:
            "Their pre-press engineering advice and reliable adherence to delivery timelines make Azin Chap a dependable packaging partner."
        }
      ]
    },
    categories: {
      eyebrow: "PRODUCT CATEGORIES // PACKAGING SOLUTIONS",
      title: "Engineered Structures for Every Format",
      subtitle:
        "Custom polymer combinations calibrated for mechanical strength, barrier protection, and shelf appeal.",
      items: [
        {
          id: "cat-1",
          specCode: "SPEC // 01",
          title: "Stand-Up & 3-Side Seal Pouches",
          subtitle: "Ideal for coffee, nuts, spices, tea, and pet food",
          description:
            "Strong shelf presence with optional resealable zippers, one-way valves, and clear product windows.",
          films: ["MATTE BOPP", "MET-PET", "LLDPE"],
          type: "pouch"
        },
        {
          id: "cat-2",
          specCode: "SPEC // 02",
          title: "360° Shrink Sleeve Labels",
          subtitle: "Ideal for dairy, juices, beverages, and detergent bottles",
          description:
            "Full-body contour coverage with high moisture and scuff resistance in chilled supply chains.",
          films: ["PVC 40-50μ", "PETG 45μ"],
          type: "sleeve"
        },
        {
          id: "cat-3",
          specCode: "SPEC // 03",
          title: "Form-Fill-Seal (FFS) Packaging Rolls",
          subtitle: "Ideal for high-speed vertical and horizontal machines",
          description:
            "Calibrated coefficient of friction (COF) for smooth web tracking and reliable heat seals.",
          films: ["BOPP", "CPP", "PEARL BOPP"],
          type: "roll"
        },
        {
          id: "cat-4",
          specCode: "SPEC // 04",
          title: "High-Barrier Foil Laminates",
          subtitle: "Ideal for oxygen-, moisture-, and UV-sensitive goods",
          description:
            "Multi-ply aluminum foil and metallized structures engineered for extended shelf life.",
          films: ["PET / AL / PE", "BOPP / MET-PET / PE"],
          type: "laminate"
        }
      ]
    },
    brands: {
      eyebrow: "TRUSTED BY // INDUSTRIAL PARTNERS",
      title: "Brands That Rely on Our Print Precision",
      subtitle:
        "Ongoing supply partnerships with over 240 manufacturers across food, beverage, dairy, pharmaceutical, and home care.",
      list: [
        { name: "Tabarok", sector: "Food & Snacks" },
        { name: "Kalleh", sector: "Dairy & Protein" },
        { name: "Mihan", sector: "Dairy & Ice Cream" },
        { name: "Pegah", sector: "Dairy" },
        { name: "Oila", sector: "Dairy" },
        { name: "Famila", sector: "Dairy" },
        { name: "Zar Macaron", sector: "Pasta & Food" },
        { name: "Kourosh Agro-Industry", sector: "Food & Beverage Group" }
      ]
    },
    blog: {
      eyebrow: "JOURNAL // PACKAGING INSIGHTS",
      title: "Technical Articles on Printing & Polymer Films",
      subtitle:
        "Practical insights into rotogravure printing, lamination chemistry, and flexible packaging standards.",
      readMore: "Read Full Article",
      items: [
        {
          id: "blog-1",
          category: "Materials & Lamination",
          date: "Nov 09, 2026",
          readTime: "6 min read",
          title: "Solventless vs. Solvent-Based Lamination in Food Packaging",
          excerpt:
            "Comparing hygiene compliance, curing speed, and bond performance across multi-layer food laminates.",
          content:
            "In modern flexible packaging, selecting the right lamination method directly impacts food safety and production efficiency. Solventless lamination eliminates volatile organic compounds (VOCs) and reduces curing oven energy while offering high safety for indirect food contact. Conversely, solvent-based lamination remains essential for aggressive chemical contents, retort applications, and heavy aluminum foil structures.",
          image:
            "/images/facility-drupa.jpg",
          featured: true
        },
        {
          id: "blog-2",
          category: "Print Technology",
          date: "Oct 26, 2026",
          readTime: "4 min read",
          title: "Why Rotogravure Remains the Benchmark for High-Volume Packaging",
          excerpt:
            "Analyzing engraved cylinder durability, consistent ink laydown, and fine vignette reproduction.",
          content:
            "Rotogravure transfers ink directly from precision-engraved cells on a steel cylinder onto the substrate, maintaining identical ink density from the first meter to the last across multi-hundred-thousand-meter production runs.",
          image:
            "/images/machine-gravure.jpg"
        },
        {
          id: "blog-3",
          category: "Shrink Sleeves",
          date: "Oct 14, 2026",
          readTime: "5 min read",
          title: "Pre-Distortion Artwork Guidelines for Contoured Shrink Sleeves",
          excerpt:
            "Calculating transverse shrinkage ratios for PVC and PETG films before cylinder engraving.",
          content:
            "When a shrink sleeve passes through a steam or hot-air tunnel, areas with sharper bottle curvature experience higher shrink percentages. Pre-distorting typography and logos in pre-press ensures balanced proportions once shrunk onto the container.",
          image:
            "/images/azin-shrink-labels.webp"
        }
      ]
    },
    certificates: {
      eyebrow: "CERTIFICATIONS // QUALITY & COMPLIANCE",
      title: "International Quality & Hygiene Standards",
      subtitle:
        "Documented quality and food-safety management across raw material sourcing, printing, lamination, and warehousing.",
      note: "",
      items: [
        {
          code: "ISO 9001:2015",
          title: "Quality Management System",
          issuer: "Process Control & Customer Satisfaction",
          status: "Certified"
        },
        {
          code: "ISO 22000:2018",
          title: "Food Safety Management",
          issuer: "Hygiene Standards for Food Packaging",
          status: "Certified"
        },
        {
          code: "HACCP",
          title: "Hazard Analysis Critical Control",
          issuer: "Critical Hygiene Monitoring on Press Lines",
          status: "Compliant"
        },
        {
          code: "GMP",
          title: "Good Manufacturing Practice",
          issuer: "Clean-Room & Facility Production Standards",
          status: "Compliant"
        }
      ]
    },
    faq: {
      eyebrow: "FAQ // FREQUENTLY ASKED QUESTIONS",
      title: "Answers for Procurement & Packaging Teams",
      subtitle:
        "Key details regarding minimum order quantities, cylinder engraving, lead times, and artwork specifications.",
      supportTitle: "Have a Specific Technical Question?",
      supportText:
        "Our pre-press and packaging engineers can review your dieline or existing film structure.",
      supportCta: "Speak with an Engineer",
      items: [
        {
          q: "What is the minimum order quantity (MOQ) for rotogravure printing?",
          a: "Depending on web width, number of colors, and film structure, MOQs typically start at 300–500 kg for printed roll stock and 10,000 units for custom converted pouches."
        },
        {
          q: "Can you send physical film and pouch samples before mass production?",
          a: "Yes. We dispatch a technical sample kit containing laminated films, stand-up pouches, and shrink sleeves so your team can verify seal strength and machinability."
        },
        {
          q: "What is the lead time for cylinder engraving and first production delivery?",
          a: "Once artwork and color proofs are approved, cylinder engraving takes approximately 5 business days, followed by 7–10 business days for printing, lamination, curing, and slitting."
        },
        {
          q: "Which file formats are required for pre-press artwork submission?",
          a: "Layered vector files (Adobe Illustrator or PDF/X-4) with outlined fonts, Pantone/CMYK color callouts, and exact eye-mark / dieline dimensions."
        }
      ]
    },
    footer: {
      description:
        "Azin Chap Alborz — Specialist manufacturer of multi-layer flexible packaging, 7 & 8-color rotogravure printing, 1050mm PVC shrink film, shrink sleeves, and industrial pouches in Caspian Industrial Park, Qazvin.",
      quickLinksTitle: "Navigation",
      productsTitle: "Capabilities",
      contactTitle: "Factory Contact",
      copyright: "© 2026 Azin Chap Alborz Co. All rights reserved.",
      watermark: "AZIN CHAP"
    },
    modal: {
      quoteTitle: "Request a Flexible Packaging Quotation",
      quoteSubtitle: "Submit your specifications and our technical team will respond within 2 business hours.",
      close: "Close"
    }
  }
};
