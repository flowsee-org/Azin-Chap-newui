/* eslint-disable @typescript-eslint/no-explicit-any -- CMS editor walks the schema dynamically. */
'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Check, ChevronDown, ChevronUp, ImagePlus, LoaderCircle, Plus, RefreshCw, Trash2, UploadCloud } from 'lucide-react';
import { siteData } from '@/data/siteData';
import { BASE_PATH, withBasePath } from '@/lib/assets';
import { useSite } from '@/context/SiteContext';
import { ArticleRichTextEditor } from '@/components/admin/ArticleRichTextEditor';

type LangKey = 'fa' | 'en';
type AnyRecord = Record<string, any>;

type SectionGroup = { group: string; id: string; key: string; label: string };

const SECTIONS: SectionGroup[] = [
  // Shared page headers and footer
  { group: 'هدر صفحات و فوتر', id: 'homeHero', key: 'hero', label: 'هدر و اسلایدر صفحه اصلی' },
  { group: 'هدر صفحات و فوتر', id: 'aboutHero', key: 'about', label: 'هدر صفحه درباره ما' },
  { group: 'هدر صفحات و فوتر', id: 'capabilitiesHero', key: 'capabilities', label: 'هدر صفحه توانمندی‌ها' },
  { group: 'هدر صفحات و فوتر', id: 'productsHero', key: 'products', label: 'هدر صفحه محصولات' },
  { group: 'هدر صفحات و فوتر', id: 'projectsHero', key: 'projects', label: 'هدر صفحه نمونه‌کارها' },
  { group: 'هدر صفحات و فوتر', id: 'certificatesHero', key: 'certificates', label: 'هدر صفحه گواهینامه‌ها' },
  { group: 'هدر صفحات و فوتر', id: 'blogHero', key: 'blog', label: 'هدر صفحه مقالات' },
  { group: 'هدر صفحات و فوتر', id: 'contactHero', key: 'contact', label: 'هدر صفحه تماس با ما' },
  { group: 'هدر صفحات و فوتر', id: 'footer', key: 'footer', label: 'فوتر سایت' },

  // Miscellaneous global identity and navigation settings
  { group: 'متفرقه', id: 'brandName', key: 'brandName', label: 'نام برند' },
  { group: 'متفرقه', id: 'brandSub', key: 'brandSub', label: 'زیرعنوان برند' },
  { group: 'متفرقه', id: 'brandLogo', key: 'brandLogo', label: 'لوگوی برند' },
  { group: 'متفرقه', id: 'quoteCta', key: 'quoteCta', label: 'متن دکمه استعلام' },
  { group: 'متفرقه', id: 'quoteCtaLink', key: 'quoteCtaLink', label: 'لینک دکمه استعلام' },
  { group: 'متفرقه', id: 'buttonLinks', key: 'buttonLinks', label: 'لینک دکمه‌های سایت' },
  { group: 'متفرقه', id: 'langSwitchLabel', key: 'langSwitchLabel', label: 'متن تغییر زبان' },
  { group: 'متفرقه', id: 'modal', key: 'modal', label: 'متن دکمه‌های پنجره‌ها' },

  { group: 'صفحه اصلی', id: 'homeServices', key: 'services', label: 'خدمات صفحه اصلی' },
  { group: 'صفحه اصلی', id: 'homeFaq', key: 'faq', label: 'سوالات متداول' },
  { group: 'صفحه اصلی', id: 'homeCatalog', key: 'catalog', label: 'کاتالوگ فنی' },
  { group: 'صفحه اصلی', id: 'homeTimeline', key: 'timeline', label: 'مراحل تولید' },

  { group: 'توانمندی‌ها', id: 'capabilitiesContent', key: 'capabilities', label: 'خطوط و توانمندی‌ها' },
  { group: 'درباره ما', id: 'about', key: 'about', label: 'محتوای صفحه درباره ما' },
  { group: 'محصولات', id: 'products', key: 'products', label: 'متن‌های کاتالوگ محصولات' },
  { group: 'محصولات', id: 'productFilters', key: 'categories', label: 'فیلترهای کاتالوگ' },
  { group: 'نمونه‌کارها', id: 'projects', key: 'projects', label: 'نمونه‌کارها و پروژه‌ها' },
  { group: 'نمونه‌کارها', id: 'brandTitle', key: 'brands', label: 'عنوان مشتریان و شرکا' },
  { group: 'گواهینامه‌ها', id: 'certificates', key: 'certificates', label: 'گواهینامه‌ها و افتخارات' },
  { group: 'مقالات', id: 'blog', key: 'blog', label: 'محتوای صفحه مقالات' },
  { group: 'تماس با ما', id: 'contact', key: 'contact', label: 'اطلاعات تماس' },
];

const GROUP_ORDER = ['هدر صفحات و فوتر', 'صفحه اصلی', 'توانمندی‌ها', 'درباره ما', 'محصولات', 'نمونه‌کارها', 'گواهینامه‌ها', 'مقالات', 'تماس با ما', 'متفرقه'];

const SECTION_ALLOWED_KEYS: Record<string, string[]> = {
  hero: ['title', 'subtitle', 'primaryCta', 'secondaryCta', 'image', 'images', 'metrics'],
  services: ['title', 'subtitle', 'items'],
  faq: ['title', 'subtitle', 'supportTitle', 'supportText', 'items'],
  about: ['storyTitle', 'storyParagraphs', 'facilityImage', 'stats', 'missionTitle', 'missionCards', 'valuesTitle', 'values'],
  capabilities: ['allLinesLabel', 'lines'],
  products: ['viewDetailLabel', 'requestQuoteLabel', 'backToCatalogLabel', 'structureLabel', 'thicknessLabel', 'barrierLabel', 'minOrderLabel', 'applicationsLabel'],
  projects: ['filterAll', 'filters', 'inspectLabel', 'clientLabel', 'materialLabel', 'items'],
  certificates: ['items', 'auditTitle', 'auditItems', 'milestonesTitle', 'milestones'],
  blog: ['readMore', 'allCategoriesLabel', 'searchPlaceholder', 'emptySearch'],
  catalog: ['title', 'subtitle', 'button', 'downloadPdfLabel'],
  timeline: ['title', 'subtitle'],
  categories: ['allLabel'],
  brands: ['title', 'subtitle'],
  modal: ['close'],
  contact: ['addressLabel', 'addressValue', 'phoneLabel', 'phoneValue', 'emailLabel', 'emailValue', 'hoursLabel', 'hoursValue', 'formTitle', 'nameLabel', 'namePlaceholder', 'companyLabel', 'companyPlaceholder', 'phoneInputLabel', 'phonePlaceholder', 'emailInputLabel', 'emailPlaceholder', 'productLabel', 'productPlaceholder', 'quantityLabel', 'quantityPlaceholder', 'messageLabel', 'messagePlaceholder', 'submitButton', 'successMessage', 'errors'],
};

const LABELS: Record<string, string> = {
  brandName: 'نام برند', brandSub: 'زیرعنوان برند', brandLogo: 'لوگوی برند', quoteCta: 'متن دکمه استعلام', quoteCtaLink: 'لینک دکمه استعلام', buttonLinks: 'آدرس دکمه‌ها و لینک‌ها', heroImage: 'تصویر پس‌زمینه هدر صفحه', heroImages: 'تصاویر اسلایدی هدر صفحه', primaryCta: 'متن دکمه اصلی', secondaryCta: 'متن دکمه دوم', homeSecondaryHero: 'لینک دکمه دوم هیرو صفحه اصلی', button: 'متن دکمه', downloadPdfLabel: 'متن دکمه دانلود کاتالوگ',
  eyebrow: 'برچسب بالای عنوان', title: 'عنوان', subtitle: 'زیرعنوان', summary: 'خلاصه',
  description: 'توضیحات', image: 'تصویر', images: 'تصاویر', gallery: 'گالری تصاویر محصول', icon: 'آیکون', logo: 'لوگو',
  name: 'نام', role: 'سمت', company: 'شرکت', quote: 'نقل‌قول', category: 'دسته‌بندی',
  client: 'کارفرما', material: 'ساختار فیلم', slug: 'شناسه لاتین (Slug)', code: 'کد',
  specs: 'مشخصات', label: 'برچسب', value: 'مقدار', items: 'آیتم‌ها', list: 'فهرست',
  filters: 'فیلترها', filterAll: 'متن فیلتر همه', inspectLabel: 'متن مشاهده جزئیات',
  clientLabel: 'برچسب کارفرما', materialLabel: 'برچسب ساختار فیلم', featured: 'منتخب',
  step: 'شماره مرحله', duration: 'مدت زمان', num: 'شماره', q: 'پرسش', a: 'پاسخ',
  question: 'پرسش', answer: 'پاسخ', fin: 'پایان', addressLabel: 'برچسب آدرس',
  addressValue: 'آدرس', phoneLabel: 'برچسب تلفن', phoneValue: 'تلفن', emailLabel: 'برچسب ایمیل',
  emailValue: 'ایمیل', hoursLabel: 'برچسب ساعات کاری', hoursValue: 'ساعات کاری',
  formTitle: 'عنوان فرم', nameLabel: 'برچسب نام', namePlaceholder: 'راهنمای نام',
  companyLabel: 'برچسب شرکت', companyPlaceholder: 'راهنمای شرکت',
  phoneInputLabel: 'برچسب تلفن فرم', phonePlaceholder: 'راهنمای تلفن',
  emailInputLabel: 'برچسب ایمیل فرم', emailPlaceholder: 'راهنمای ایمیل',
  productLabel: 'برچسب محصول', productPlaceholder: 'راهنمای محصول',
  quantityLabel: 'برچسب مقدار', quantityPlaceholder: 'راهنمای مقدار',
  messageLabel: 'برچسب پیام', messagePlaceholder: 'راهنمای پیام',
  submitButton: 'متن دکمه ارسال', successMessage: 'پیام موفقیت', errors: 'خطاهای اعتبارسنجی',
  viewDetailLabel: 'متن مشاهده محصول', requestQuoteLabel: 'متن درخواست استعلام',
  backToCatalogLabel: 'متن بازگشت به کاتالوگ', structureLabel: 'برچسب ساختار',
  thicknessLabel: 'برچسب ضخامت', barrierLabel: 'برچسب سد نفوذ', minOrderLabel: 'برچسب حداقل سفارش',
  applicationsLabel: 'برچسب کاربردها', categoryLabel: 'برچسب دسته', specCode: 'کد فنی',
  layerStructure: 'ساختار لایه‌ها', thickness: 'ضخامت', barrierSpec: 'مشخصات سد نفوذ',
  minOrder: 'حداقل سفارش', applications: 'کاربردها', allLabel: 'متن همه',
  shortLabel: 'برچسب کوتاه', films: 'فیلم‌ها', readMore: 'متن ادامه مطلب',
  allCategoriesLabel: 'همه دسته‌ها', searchPlaceholder: 'راهنمای جستجو', emptySearch: 'نتیجه خالی',
  issuer: 'صادرکننده', status: 'وضعیت', scope: 'دامنه', note: 'یادداشت', auditEyebrow: 'برچسب ممیزی',
  auditTitle: 'عنوان ممیزی', auditItems: 'موارد ممیزی', milestonesEyebrow: 'برچسب افتخارات',
  milestonesTitle: 'عنوان افتخارات', milestones: 'افتخارات', year: 'سال', desc: 'توضیح',
  supportTitle: 'عنوان پشتیبانی', supportText: 'متن پشتیبانی',
  storyEyebrow: 'برچسب داستان', storyTitle: 'عنوان داستان', storyParagraphs: 'پاراگراف‌های داستان',
  facilityImage: 'تصویر کارخانه', stats: 'آمار', missionEyebrow: 'برچسب مأموریت',
  missionTitle: 'عنوان مأموریت', missionCards: 'کارت‌های مأموریت', valuesEyebrow: 'برچسب ارزش‌ها',
  valuesTitle: 'عنوان ارزش‌ها', values: 'ارزش‌ها', allLinesLabel: 'متن همه خطوط',
  lines: 'خطوط تولید', qcEyebrow: 'برچسب کنترل کیفیت', qcTitle: 'عنوان کنترل کیفیت',
  qcSubtitle: 'زیرعنوان کنترل کیفیت', qcTests: 'آزمون‌های کیفی', standard: 'استاندارد',
  close: 'متن بستن', date: 'تاریخ', readTime: 'زمان مطالعه', excerpt: 'خلاصه', content: 'متن کامل',
  langSwitchLabel: 'متن دکمه تغییر زبان', footer: 'فوتر سایت', quickLinksTitle: 'عنوان دسترسی سریع',
  productsTitle: 'عنوان خدمات و محصولات', contactTitle: 'عنوان اطلاعات تماس', watermark: 'واترمارک فوتر',
};

const LONG_KEY = /description|summary|content|subtitle|paragraph|quote|scope|detail|message|answer|supportText|a$/i;
const IMAGE_KEY = /image|images|gallery|logo|photo|cover|avatar|favicon|facilityImage/i;

function isHiddenAdminField(key: string): boolean {
  const normalized = key.toLowerCase();
  // Hide only internal database identifiers. Codes, numbers and step labels are
  // visible site content (e.g. ISO codes and production-line identifiers).
  return normalized === 'id'
    || normalized === 'createdat'
    || normalized === 'updatedat';
}

function isObject(value: unknown): value is AnyRecord {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function mergeDeep(base: unknown, override: unknown): unknown {
  if (override === undefined || override === null) return base;
  if (Array.isArray(override)) {
    if (Array.isArray(base)) return override.map((item, index) => (index < base.length ? mergeDeep(base[index], item) : item));
    return override;
  }
  if (isObject(override)) {
    const result: AnyRecord = isObject(base) ? { ...base } : {};
    Object.keys(override).forEach((key) => { result[key] = mergeDeep(result[key], override[key]); });
    return result;
  }
  return override;
}

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

function stableStringify(value: unknown): string {
  if (Array.isArray(value)) return `[${value.map(stableStringify).join(',')}]`;
  if (isObject(value)) return `{${Object.keys(value).sort().map((key) => `${JSON.stringify(key)}:${stableStringify(value[key])}`).join(',')}}`;
  return JSON.stringify(value) ?? String(value);
}

function buildOverrides(base: unknown, edited: unknown): unknown {
  if (stableStringify(base) === stableStringify(edited)) return undefined;
  if (Array.isArray(edited)) return clone(edited);
  if (isObject(edited)) {
    const baseline = isObject(base) ? base : {};
    const result: AnyRecord = {};
    for (const [key, value] of Object.entries(edited)) {
      const diff = buildOverrides(baseline[key], value);
      if (diff !== undefined) result[key] = diff;
    }
    return result;
  }
  return clone(edited);
}

function normalizeEditorData(source: AnyRecord): AnyRecord {
  const certificates = isObject(source.certificates) ? source.certificates : {};
  return {
    ...source,
    projects: { ...source.projects, items: (source.projects?.items || []).map((item: AnyRecord) => ({ content: '', gallery: [], videos: [], ...item })) },
    products: { ...source.products, items: (source.products?.items || []).map((item: AnyRecord) => ({ ...item })) },
    certificates: {
      ...certificates,
      items: (Array.isArray(certificates.items) ? certificates.items : []).map((item: AnyRecord) => ({
        image: '',
        code: '',
        title: '',
        issuer: '',
        status: '',
        scope: '',
        ...(isObject(item) ? item : {}),
      })),
    },
  };
}

function setAtPath(source: any, path: Array<string | number>, value: any): any {
  if (path.length === 0) return value;
  const [head, ...rest] = path;
  if (Array.isArray(source)) {
    const copy = [...source];
    copy[head as number] = setAtPath(copy[head as number], rest, value);
    return copy;
  }
  return { ...source, [head as string]: setAtPath(source?.[head as string], rest, value) };
}

const inputClass = 'w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#AB052D] focus:ring-4 focus:ring-[#AB052D]/10';

function ImageField({ value, onChange }: { value: string; onChange: (next: string) => void }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const upload = async (file?: File) => {
    if (!file) return;
    setBusy(true);
    setError('');
    try {
      const form = new FormData();
      form.append('file', file);
      const response = await fetch(`${BASE_PATH}/api/admin/upload`, { method: 'POST', body: form });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || 'بارگذاری تصویر ناموفق بود.');
      onChange(data.media.publicUrl);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'بارگذاری تصویر ناموفق بود.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center gap-3">
        {value ? (
          <img src={withBasePath(value)} alt="پیش‌نمایش تصویر" className="h-16 w-24 rounded-lg border border-slate-200 bg-white object-contain p-1" />
        ) : (
          <div className="grid h-16 w-24 place-items-center rounded-lg border border-dashed border-slate-300 bg-slate-50 text-slate-400">
            <ImagePlus size={18} />
          </div>
        )}
        <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-slate-300 px-3.5 py-2.5 text-xs font-bold text-slate-600 transition hover:border-[#AB052D]/50 hover:bg-[#AB052D]/5">
          {busy ? <LoaderCircle size={15} className="animate-spin" /> : <UploadCloud size={15} />}
          {busy ? 'در حال بارگذاری...' : 'بارگذاری تصویر'}
          <input type="file" accept="image/jpeg,image/png,image/webp,image/avif" className="hidden" onChange={(e) => void upload(e.target.files?.[0])} />
        </label>
        {value && (
          <button type="button" onClick={() => onChange('')} className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold text-slate-500 hover:bg-slate-50">
            <Trash2 size={13} /> حذف
          </button>
        )}
      </div>
      <input dir="ltr" value={value} onChange={(e) => onChange(e.target.value)} placeholder="/images/... یا https://..." className={inputClass} />
      {error && <p className="text-xs font-semibold text-[#AB052D]">{error}</p>}
    </div>
  );
}



function HeroImagesField({ value, images, onChange }: { value: string; images: string[]; onChange: (primary: string, additional: string[]) => void }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const sources = Array.from(new Set([value, ...images].filter((item) => typeof item === 'string' && item.trim())));
  const upload = async (files: FileList | null) => {
    if (!files?.length) return;
    setBusy(true); setError('');
    try {
      const uploaded = await Promise.all(Array.from(files).map(async (file) => {
        const form = new FormData(); form.append('file', file);
        const response = await fetch(`${BASE_PATH}/api/admin/upload`, { method: 'POST', body: form });
        const data = await response.json().catch(() => ({}));
        if (!response.ok) throw new Error(data.error || 'بارگذاری تصویر ناموفق بود.');
        return String(data.media.publicUrl);
      }));
      const next = [...sources, ...uploaded]; onChange(next[0] || '', next.slice(1));
    } catch (err) { setError(err instanceof Error ? err.message : 'بارگذاری تصویر ناموفق بود.'); }
    finally { setBusy(false); }
  };
  const remove = (index: number) => { const next = sources.filter((_, itemIndex) => itemIndex !== index); onChange(next[0] || '', next.slice(1)); };
  const updateUrl = (index: number, url: string) => { const next = [...sources]; next[index] = url; const cleaned = next.filter((item) => item.trim()); onChange(cleaned[0] || '', cleaned.slice(1)); };
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-slate-300 px-3.5 py-2.5 text-xs font-bold text-slate-600 transition hover:border-[#AB052D]/50 hover:bg-[#AB052D]/5">
          {busy ? <LoaderCircle size={15} className="animate-spin" /> : <UploadCloud size={15} />}
          {busy ? 'در حال بارگذاری تصاویر...' : 'افزودن تصویر (امکان انتخاب چند تصویر)'}
          <input type="file" multiple accept="image/jpeg,image/png,image/webp,image/avif" className="hidden" disabled={busy} onChange={(event) => { void upload(event.target.files); event.currentTarget.value = ''; }} />
        </label>
        <span className="text-[11px] text-slate-400">{sources.length} تصویر</span>
      </div>
      {sources.length ? <div className="grid gap-3 sm:grid-cols-2">{sources.map((src, index) => (
        <div key={index} className="rounded-xl border border-slate-200 bg-slate-50 p-2.5">
          <div className="mb-2 flex items-center justify-between gap-2"><span className="text-[11px] font-bold text-slate-500">{index === 0 ? 'تصویر اصلی' : `تصویر ${index + 1}`}</span><button type="button" onClick={() => remove(index)} className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-bold text-slate-500 hover:bg-[#AB052D]/5 hover:text-[#AB052D]"><Trash2 size={12} /> حذف</button></div>
          <img src={src} alt="پیش‌نمایش تصویر هدر" className="mb-2 h-28 w-full rounded-lg bg-white object-cover" />
          <input dir="ltr" value={src} onChange={(event) => updateUrl(index, event.target.value)} className={inputClass} />
        </div>
      ))}</div> : <p className="rounded-xl border border-dashed border-slate-200 p-4 text-xs text-slate-400">هنوز تصویری انتخاب نشده است.</p>}
      {error && <p className="text-xs font-semibold text-[#AB052D]">{error}</p>}
    </div>
  );
}

function VideoField({ value, onChange }: { value: string; onChange: (next: string) => void }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const upload = async (file?: File) => {
    if (!file) return;
    setBusy(true); setError('');
    try {
      const form = new FormData(); form.append('file', file);
      const response = await fetch(`${BASE_PATH}/api/admin/upload`, { method: 'POST', body: form });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || 'بارگذاری ویدئو ناموفق بود.');
      onChange(data.media.publicUrl);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'بارگذاری ویدئو ناموفق بود.');
    } finally { setBusy(false); }
  };
  return (
    <div className="space-y-2.5">
      {value && <video src={value} controls className="max-h-48 w-full rounded-xl bg-black" />}
      <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-slate-300 px-3.5 py-2.5 text-xs font-bold text-slate-600 hover:border-[#AB052D]/50">
        {busy ? <LoaderCircle size={15} className="animate-spin" /> : <UploadCloud size={15} />}
        {busy ? 'در حال بارگذاری...' : 'بارگذاری ویدئو (MP4 / WebM)'}
        <input type="file" accept="video/mp4,video/webm" className="hidden" onChange={(e) => void upload(e.target.files?.[0])} />
      </label>
      <input dir="ltr" value={value} onChange={(e) => onChange(e.target.value)} placeholder="URL ویدئو" className={inputClass} />
      {error && <p className="text-xs font-semibold text-[#AB052D]">{error}</p>}
    </div>
  );
}

function ScalarEditor({ value, fieldKey, onChange }: { value: any; fieldKey: string; onChange: (next: any) => void }) {
  if (fieldKey === 'content') return <ArticleRichTextEditor value={String(value ?? '')} onChange={onChange} />;
  if (typeof value === 'boolean') {
    return (
      <label className="inline-flex items-center gap-2 text-sm text-slate-600">
        <input type="checkbox" checked={value} onChange={(e) => onChange(e.target.checked)} className="accent-[#AB052D]" />
        {value ? 'فعال' : 'غیرفعال'}
      </label>
    );
  }
  if (typeof value === 'number') {
    return <input type="number" value={value} onChange={(e) => onChange(Number(e.target.value))} className={`${inputClass} max-w-xs`} />;
  }
  const stringValue = String(value ?? '');
  if (/video/i.test(fieldKey)) return <VideoField value={stringValue} onChange={onChange} />;
  if (IMAGE_KEY.test(fieldKey) || /^\/images\//.test(stringValue) || (/^https?:\/\//.test(stringValue) && /\.(png|jpe?g|webp|svg|avif|gif)(\?|$)/i.test(stringValue))) {
    return <ImageField value={stringValue} onChange={onChange} />;
  }
  if (LONG_KEY.test(fieldKey) || stringValue.length > 90) {
    return <textarea rows={4} dir="auto" value={stringValue} onChange={(e) => onChange(e.target.value)} className={`${inputClass} resize-y leading-7`} />;
  }
  return <input dir="auto" value={stringValue} onChange={(e) => onChange(e.target.value)} className={inputClass} />;
}

function NodeEditor({ value, path, onChange, collapsed, setCollapsed, onlyKeys }: { value: any; path: Array<string | number>; onChange: (path: Array<string | number>, value: any) => void; collapsed: Record<string, boolean>; setCollapsed: (next: (prev: Record<string, boolean>) => Record<string, boolean>) => void; onlyKeys?: string[] }) {
  if (Array.isArray(value)) {
    const isCertificateItems = path.includes('certificates') && path[path.length - 1] === 'items';
    if (path[path.length - 1] === 'gallery' && path.includes('products')) {
      return <p className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs leading-6 text-amber-800">مدیریت تصاویر محصولات از بخش «محصولات» انجام می‌شود تا تصاویر در پایگاه داده محصول ذخیره و مستقیماً در صفحه عمومی همان محصول نمایش داده شوند.</p>;
    }
    const primitive = value.every((item) => typeof item !== 'object' || item === null);
    const addItem = () => {
      if (primitive) {
        onChange(path, [...value, '']);
      } else {
        const template = isCertificateItems
          ? { image: '', code: '', title: '', issuer: '', status: '', scope: '' }
          : value.length ? clone(value[value.length - 1]) : {};
        onChange(path, [...value, template]);
      }
    };
    return (
      <div className="space-y-3">
        {value.map((item, index) => {
          const itemPath = [...path, index].join('.');
          const isOpen = collapsed[itemPath] === false || (path.includes('certificates') && collapsed[itemPath] === undefined);
          const summaryTitle =
            !primitive && item && typeof item === 'object'
              ? item.title || item.name || item.q || item.question || item.label || `مورد #${index + 1}`
              : `مورد #${index + 1}`;
          return (
            <div key={index} className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm">
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0 flex-1">
                  <span className="text-[11px] font-black text-slate-400">#{index + 1}</span>
                  {!primitive && <p className="truncate text-sm font-bold text-slate-800">{String(summaryTitle)}</p>}
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  {!primitive && (
                    <button
                      type="button"
                      onClick={() => setCollapsed((prev) => ({ ...prev, [itemPath]: isOpen ? true : false }))}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-[11px] font-bold text-slate-600 hover:border-[#AB052D]/30 hover:bg-[#AB052D]/5 hover:text-[#AB052D]"
                    >
                      {isOpen ? 'بستن' : 'ویرایش'}
                    </button>
                  )}
                  <button type="button" onClick={() => onChange(path, value.filter((_: any, i: number) => i !== index))} className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-bold text-slate-400 hover:bg-[#AB052D]/5 hover:text-[#AB052D]">
                    <Trash2 size={12} /> حذف
                  </button>
                </div>
              </div>
              {primitive ? (
                <div className="mt-2"><ScalarEditor value={item} fieldKey={String(path[path.length - 1] ?? '')} onChange={(next) => onChange([...path, index], next)} /></div>
              ) : isOpen ? (
                <div className="mt-3 border-t border-slate-100 pt-3">
                  <NodeEditor value={item} path={[...path, index]} onChange={onChange} collapsed={collapsed} setCollapsed={setCollapsed} />
                </div>
              ) : null}
            </div>
          );
        })}
        <button type="button" onClick={addItem} className="inline-flex items-center gap-1.5 rounded-xl border border-dashed border-slate-300 px-3.5 py-2 text-xs font-bold text-slate-600 hover:border-[#AB052D]/50 hover:bg-[#AB052D]/5">
          <Plus size={14} /> افزودن مورد
        </button>
      </div>
    );
  }

  if (isObject(value)) {
    const sectionKey = String(path[path.length - 1] ?? '');
    const isHomeHero = sectionKey === 'hero';
    const isPageHero = ['about', 'capabilities', 'projects', 'products', 'blog', 'certificates', 'contact'].includes(sectionKey);
    const primaryHeroKey = isHomeHero ? 'image' : 'heroImage';
    const additionalHeroKey = isHomeHero ? 'images' : 'heroImages';
    const isCertificateRecord = path.includes('certificates') && typeof path[path.length - 1] === 'number';
    const entries = Object.entries(value).filter(([key]) => (!onlyKeys || onlyKeys.includes(key)) && !isHiddenAdminField(key) && key !== 'supportCta' && !(isHomeHero && key === 'images') && !(isPageHero && key === 'heroImages'));
    return (
      <div className="grid gap-3.5">
        {entries.map(([key, child]) => {
          const isHeroImageField = (isHomeHero || isPageHero) && key === primaryHeroKey;
          const fieldPath = [...path, key].join('.');
          const isCollapsed = collapsed[fieldPath] ?? (isCertificateRecord && key === 'title' ? false : path.includes('certificates') ? key !== 'items' && key !== 'image' : true);
          const hasChildren = isObject(child) || Array.isArray(child);
          if (isHeroImageField) return (
            <div key={key} className="rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="border-b border-slate-100 bg-slate-50 px-4 py-3"><span className="text-[11px] font-black text-slate-500">تصویر</span></div>
              <div className="p-4"><HeroImagesField value={String(child ?? '')} images={Array.isArray(value[additionalHeroKey]) ? value[additionalHeroKey].filter((item: unknown): item is string => typeof item === 'string') : []} onChange={(primary, additional) => { onChange([...path, primaryHeroKey], primary); onChange([...path, additionalHeroKey], additional); }} /></div>
            </div>
          );
          return (
            <div key={key} className="rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="flex items-center justify-between px-4 py-3 cursor-pointer bg-slate-50 rounded-xl border-b border-slate-200" onClick={(e) => { e.stopPropagation(); setCollapsed((prev) => ({ ...prev, [fieldPath]: !isCollapsed })); }}>
                <span className="text-[11px] font-black text-slate-500">{isCertificateRecord && key === 'image' ? 'تصویر گواهینامه' : LABELS[key] || key}</span>
                {hasChildren && (
                  <span className={`text-slate-400 transition-transform ${isCollapsed ? 'rotate-90' : ''}`}>
                    {isCollapsed ? <ChevronDown size={14} /> : <ChevronUp size={14} />}
                  </span>
                )}
              </div>
              {!isCollapsed && (
                <div className="p-4">
                  {hasChildren ? (
                    <NodeEditor value={child} path={[...path, key]} onChange={onChange} collapsed={collapsed} setCollapsed={setCollapsed} />
                  ) : (
                    <ScalarEditor value={child} fieldKey={key} onChange={(next) => onChange([...path, key], next)} />
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    );
  }

  const fieldKey = String(path[path.length - 1] ?? '');
  return <ScalarEditor value={value} fieldKey={fieldKey} onChange={(next) => onChange(path, next)} />;
}

export function SiteContentEditor() {
  const { refreshSiteContent } = useSite();
  const [data, setData] = useState<Record<LangKey, AnyRecord>>({ fa: {}, en: {} });
  const [activeLang, setActiveLang] = useState<LangKey>('fa');
  const [activeGroup, setActiveGroup] = useState<string>('متفرقه');
  const [activeSection, setActiveSection] = useState<string>('brandName');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});
  const [groupCollapsed, setGroupCollapsed] = useState<Record<string, boolean>>({});
  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch(`${BASE_PATH}/api/admin/site-content`, { cache: 'no-store' });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(payload.error || 'دریافت محتوا انجام نشد.');
      const overrides = isObject(payload.content) ? payload.content : {};
      setData({
        fa: normalizeEditorData(mergeDeep(clone(siteData.fa), overrides.fa || {}) as AnyRecord),
        en: normalizeEditorData(mergeDeep(clone(siteData.en), overrides.en || {}) as AnyRecord),
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'دریافت محتوا انجام نشد.');
      setData({
        fa: normalizeEditorData(clone(siteData.fa) as unknown as AnyRecord),
        en: normalizeEditorData(clone(siteData.en) as unknown as AnyRecord),
      });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void load(); }, [load]);

  // Initialize collapsed state for all top-level keys so toggle works correctly
  useEffect(() => {
    const initial: Record<string, boolean> = {};
    Object.keys(data[activeLang] || {}).forEach((key) => {
      initial[key] = true; // all sections start collapsed
    });
    setCollapsed(initial);
  }, []);

  const onChange = useCallback((path: Array<string | number>, value: any) => {
    setData((current) => {
      const next = setAtPath(current, path, value);
      // The company logo is shared by both language versions. Editing or
      // clearing it from either tab must update the single shared logo.
      if (path.length === 2 && path[1] === 'brandLogo') {
        return {
          ...next,
          fa: { ...next.fa, brandLogo: value },
          en: { ...next.en, brandLogo: value },
        };
      }
      return next;
    });
    setNotice('');
  }, []);

  const save = async () => {
    setSaving(true);
    setError('');
    setNotice('');
    try {
      const normalizedDefaults = {
        fa: normalizeEditorData(clone(siteData.fa) as unknown as AnyRecord),
        en: normalizeEditorData(clone(siteData.en) as unknown as AnyRecord),
      };
      const contentOverrides = buildOverrides(normalizedDefaults, data) ?? {};
      const response = await fetch(`${BASE_PATH}/api/admin/site-content`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: contentOverrides }),
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(payload.error || 'ذخیره محتوا انجام نشد.');
      const publicResponse = await fetch(`${BASE_PATH}/api/public/site-content`, { cache: 'no-store' });
      const publicPayload = await publicResponse.json().catch(() => ({}));
      if (!publicResponse.ok || stableStringify(publicPayload.content) !== stableStringify(payload.content)) {
        throw new Error('اطلاعات ذخیره شد اما نسخه عمومی سایت هنوز همان محتوا را دریافت نمی‌کند. لطفاً دوباره تلاش کنید.');
      }
      await refreshSiteContent();
      setNotice('ذخیره‌سازی و بررسی نسخه عمومی سایت با موفقیت انجام شد.');
      // Notify public site to re-fetch CMS content (cross-tab)
      try {
        localStorage.setItem('azin_site_content_updated', Date.now().toString());
      } catch {
        // Ignore localStorage errors
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'ذخیره محتوا انجام نشد.');
    } finally {
      setSaving(false);
    }
  };

  const reset = async () => {
    if (!window.confirm('همه تغییرات محتوای سایت به حالت پیش‌فرض بازگردانده شود؟')) return;
    setSaving(true);
    setError('');
    try {
      const response = await fetch(`${BASE_PATH}/api/admin/site-content`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: {} }),
      });
      if (!response.ok) throw new Error('بازنشانی انجام نشد.');
      setData({
        fa: normalizeEditorData(clone(siteData.fa) as unknown as AnyRecord),
        en: normalizeEditorData(clone(siteData.en) as unknown as AnyRecord),
      });
      await refreshSiteContent();
      setNotice('محتوای سایت به حالت پیش‌فرض بازگشت.');
      try {
        localStorage.setItem('azin_site_content_updated', Date.now().toString());
      } catch {
        // Ignore localStorage errors
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'بازنشانی انجام نشد.');
    } finally {
      setSaving(false);
    }
  };

  const grouped = useMemo(() => {
    const map = new Map<string, SectionGroup[]>();
    for (const s of SECTIONS) {
      const arr = map.get(s.group) ?? [];
      arr.push(s);
      map.set(s.group, arr);
    }
    return GROUP_ORDER.map((g) => ({ group: g, sections: map.get(g) ?? [] }));
  }, []);

  // Initialize group collapsed state so all groups start closed
  useEffect(() => {
    const initial: Record<string, boolean> = {};
    grouped.forEach((g) => {
      initial[g.group] = true; // all groups start collapsed
    });
    setGroupCollapsed(initial);
  }, [grouped]);

  const selectedSection = SECTIONS.find((item) => item.id === activeSection) || SECTIONS[0];
  const sectionValue = useMemo(() => data[activeLang]?.[selectedSection.key], [data, activeLang, selectedSection.key]);
  const currentGroupSections = grouped.find((g) => g.group === activeGroup)?.sections ?? [];

  if (loading) {
    return <div className="grid min-h-64 place-items-center rounded-2xl border border-slate-200 bg-white"><LoaderCircle className="h-7 w-7 animate-spin text-[#AB052D]" /></div>;
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-black text-slate-900">ویرایش کامل محتوای سایت</h2>
          <p className="mt-1 text-xs text-slate-400">تمام متن‌ها، تصاویر، آدرس‌ها و شماره‌ها را از این بخش تغییر دهید.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-xl border border-slate-200 p-1">
            {(['fa', 'en'] as LangKey[]).map((code) => (
              <button key={code} type="button" onClick={() => setActiveLang(code)} className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition ${activeLang === code ? 'bg-[#AB052D] text-white' : 'text-slate-500 hover:bg-slate-50'}`}>
                {code === 'fa' ? 'فارسی' : 'English'}
              </button>
            ))}
          </div>
          <button type="button" onClick={reset} disabled={saving} className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-bold text-slate-500 hover:bg-slate-50 disabled:opacity-50">
            <RefreshCw size={14} /> بازنشانی
          </button>
          <button type="button" onClick={() => void save()} disabled={saving} className="inline-flex items-center gap-1.5 rounded-xl bg-[#AB052D] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#8f0426] disabled:opacity-60">
            {saving ? <LoaderCircle size={15} className="animate-spin" /> : <Check size={15} />}
            {saving ? 'در حال ذخیره...' : 'ذخیره تغییرات'}
          </button>
        </div>
      </div>

      {notice && <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800"><Check size={16} />{notice}</div>}
      {error && <div className="rounded-xl border border-[#AB052D]/20 bg-[#AB052D]/5 px-4 py-3 text-sm text-[#AB052D]">{error}</div>}

      <div className="grid gap-5 lg:grid-cols-[260px_minmax(0,1fr)]">
        <aside className="rounded-2xl border border-slate-200 bg-white p-2.5">
          <p className="px-2.5 py-2 text-[10px] font-black tracking-[.12em] text-slate-400">صفحات و بخش‌های سایت</p>
          <div className="space-y-1">
            {grouped.map((g) => {
              const active = activeGroup === g.group;
              return (
                <button
                  key={g.group}
                  type="button"
                  onClick={() => {
                    setActiveGroup(g.group);
                    if (g.sections[0]) setActiveSection(g.sections[0].id);
                    setNotice('');
                    setError('');
                  }}
                  className={`w-full rounded-xl px-3.5 py-3 text-right text-sm font-bold transition ${active ? 'bg-[#AB052D] text-white shadow-sm' : 'text-slate-700 hover:bg-slate-50'}`}
                >
                  {g.group}
                  <span className={`float-left text-[11px] ${active ? 'text-white/75' : 'text-slate-400'}`}>{g.sections.length}</span>
                </button>
              );
            })}
          </div>
        </aside>

        <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
          <div className="mb-5 border-b border-slate-100 pb-4">
            <h3 className="font-black text-slate-900">{activeGroup}</h3>
            <p className="mt-1 text-xs text-slate-400">محتوای مربوط به این صفحه را از گزینه‌های زیر انتخاب و ویرایش کنید.</p>
          </div>
          <div className="mb-5 flex flex-wrap gap-2">
            {currentGroupSections.map((section) => (
              <button
                key={section.id}
                type="button"
                onClick={() => { setActiveSection(section.id); setNotice(''); setError(''); }}
                className={`rounded-xl border px-3.5 py-2 text-xs font-bold transition ${activeSection === section.id ? 'border-[#AB052D]/30 bg-[#AB052D]/[0.07] text-[#AB052D]' : 'border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50'}`}
              >
                {section.label}
              </button>
            ))}
          </div>
          <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h4 className="font-bold text-slate-800">{selectedSection.label}</h4>
              <p className="mt-1 font-mono text-[11px] text-slate-400" dir="ltr">{activeLang}.{selectedSection.key}</p>
            </div>
          </div>
          <NodeEditor value={sectionValue} path={[activeLang, selectedSection.key]} onChange={onChange} collapsed={collapsed} setCollapsed={setCollapsed} onlyKeys={selectedSection.group === 'هدر صفحات و فوتر' && selectedSection.key !== 'footer'
            ? selectedSection.id === 'aboutHero'
              ? ['heroImage', 'heroImages', 'title', 'subtitle']
              : selectedSection.key === 'hero'
                ? ['title', 'subtitle', 'primaryCta', 'secondaryCta', 'image', 'images', 'metrics']
                : ['heroImage', 'heroImages', 'title', 'subtitle']
            : SECTION_ALLOWED_KEYS[selectedSection.key]} />
        </div>
      </div>
    </div>
  );
}
