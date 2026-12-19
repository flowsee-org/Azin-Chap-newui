/* eslint-disable @typescript-eslint/no-explicit-any -- CMS forms are schema-driven records with locale-dependent fields. */
'use client';

import { FormEvent, InputHTMLAttributes, ReactNode, TextareaHTMLAttributes, useCallback, useEffect, useMemo, useState } from 'react';
import {
  Activity, ArrowUpRight, BookOpen, Boxes, Building2, Check, ChevronLeft,
  FileImage, FileText, Globe2, ImagePlus, Inbox, LayoutDashboard, LayoutTemplate,
  LoaderCircle, LogOut, Pencil, Plus, Search, ShieldCheck, Trash2, UploadCloud, Users, X,
} from 'lucide-react';
import { SiteContentEditor } from '@/components/admin/SiteContentEditor';
import { ArticleRichTextEditor } from '@/components/admin/ArticleRichTextEditor';
import { InquiriesInbox } from '@/components/admin/InquiriesInbox';
import { BASE_PATH } from '@/lib/assets';
import { LABEL_PRODUCT_CATEGORIES, PRODUCT_CATEGORY_GROUPS } from '@/lib/productCategories';

type Section = 'overview' | 'site' | 'inquiries' | 'products' | 'articles' | 'clients';
type ContentItem = Record<string, any>;
type MediaItem = { id: string; publicUrl: string; originalName?: string };

const emptyProduct = {
  type: 'product', titleFa: '', titleEn: '', slug: '', categoryGroup: 'label', categoryFa: LABEL_PRODUCT_CATEGORIES[0].fa, categoryEn: LABEL_PRODUCT_CATEGORIES[0].en,
  summaryFa: '', summaryEn: '', descriptionFa: '', descriptionEn: '', status: 'DRAFT',
  featured: false, coverId: '', imageIds: [],
};
const emptyArticle = {
  type: 'article', titleFa: '', titleEn: '', slug: '', categoryFa: '', categoryEn: '',
  excerptFa: '', excerptEn: '', contentFa: '', contentEn: '', authorName: '',
  readingMinutes: 4, status: 'DRAFT', coverId: '', tagsText: '',
  metaTitleFa: '', metaTitleEn: '', metaDescriptionFa: '', metaDescriptionEn: '',
};
const emptyClient = {
  type: 'client', name: '', websiteUrl: '', industryFa: '', industryEn: '',
  descriptionFa: '', descriptionEn: '', logoId: '', featured: false, active: true, sortOrder: 0,
};

const cx = (...values: Array<string | false | null | undefined>) => values.filter(Boolean).join(' ');

async function api(path: string, init?: RequestInit) {
  const response = await fetch(path, { ...init, headers: { ...(init?.body ? { 'Content-Type': 'application/json' } : {}), ...init?.headers } });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || 'درخواست انجام نشد.');
  return data;
}

function Field({ label, children, className = '' }: { label: string; children: ReactNode; className?: string }) {
  return <label className={cx('block space-y-2', className)}><span className="text-sm font-semibold text-slate-700">{label}</span>{children}</label>;
}

function TextInput(props: InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={cx('w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#AB052D] focus:ring-4 focus:ring-[#AB052D]/[0.100] disabled:bg-slate-50', props.className)} />;
}

function TextArea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea {...props} className={cx('w-full resize-y rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm leading-7 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#AB052D] focus:ring-4 focus:ring-[#AB052D]/[0.100]', props.className)} />;
}

function Status({ status }: { status: string }) {
  const published = status === 'PUBLISHED';
  return <span className={cx('inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold', published ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700')}><span className={cx('h-1.5 w-1.5 rounded-full', published ? 'bg-emerald-500' : 'bg-amber-500')} />{published ? 'منتشر شده' : 'پیش‌نویس'}</span>;
}

export default function AdminPage() {
  const [section, setSection] = useState<Section>('overview');
  const [authenticated, setAuthenticated] = useState(false);
  const [checking, setChecking] = useState(true);
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);
  const [login, setLogin] = useState({ email: '', password: '' });
  const [loginBusy, setLoginBusy] = useState(false);
  const [items, setItems] = useState<Record<'products' | 'articles' | 'clients', ContentItem[]>>({ products: [], articles: [], clients: [] });
  const [categories, setCategories] = useState<Record<'products' | 'articles', ContentItem[]>>({ products: [], articles: [] });
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<ContentItem | null>(null);
  const [form, setForm] = useState<Record<string, any>>(emptyProduct);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');

  const loadSection = useCallback(async (target: 'products' | 'articles' | 'clients') => {
    const result = await api(`${BASE_PATH}/api/admin/content?type=${target}`);
    setItems((current) => ({ ...current, [target]: result.items || [] }));
    if (target === 'products' || target === 'articles') {
      setCategories((current) => ({ ...current, [target]: result.categories || [] }));
    }
  }, []);

  const loadAll = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      await Promise.all([loadSection('products'), loadSection('articles'), loadSection('clients')]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'بارگذاری اطلاعات ناموفق بود.');
    } finally {
      setLoading(false);
    }
  }, [loadSection]);

  useEffect(() => {
    api(`${BASE_PATH}/api/admin/session`)
      .then((result) => {
        if (result.authenticated) {
          setAuthenticated(true);
          setUser(result.user);
          void loadAll();
        }
      })
      .catch(() => undefined)
      .finally(() => setChecking(false));
  }, [loadAll]);

  const counts = useMemo(() => ({
    products: items.products.length,
    articles: items.articles.length,
    published: items.articles.filter((item) => item.status === 'PUBLISHED').length,
    clients: items.clients.length,
  }), [items]);

  const currentItems = section === 'products' ? items.products : section === 'articles' ? items.articles : items.clients;
  const sectionCategories = section === 'products' ? categories.products : section === 'articles' ? categories.articles : [];
  const categoryLabel = (cat: ContentItem, lang: 'fa' | 'en') => {
    const t = cat.texts?.find((entry: ContentItem) => entry.locale === lang);
    return t?.name || cat.name || (lang === 'fa' ? 'بدون دسته‌بندی' : 'No category');
  };
  const availableLabelCategories = LABEL_PRODUCT_CATEGORIES;
  const productCategoryOptions: Array<{ fa: string; en: string }> = availableLabelCategories.map((item) => ({ fa: item.fa, en: item.en }));
  if (form.categoryGroup !== 'cylinder' && form.categoryFa) {
    const currentFa = String(form.categoryFa);
    const currentEn = String(form.categoryEn || currentFa);
    if (!productCategoryOptions.some((item) => item.fa === currentFa && item.en === currentEn)) {
      productCategoryOptions.unshift({ fa: currentFa, en: currentEn });
    }
  }
  const filteredItems = currentItems.filter((item) => {
    const label = section === 'products'
      ? item.texts?.map((entry: ContentItem) => entry.title).join(' ')
      : section === 'articles'
        ? item.texts?.map((entry: ContentItem) => entry.title).join(' ')
        : item.name;
    return String(label || '').toLowerCase().includes(query.toLowerCase());
  });

  const showNew = () => {
    setEditing(null);
    setForm(section === 'products' ? { ...emptyProduct } : section === 'articles' ? { ...emptyArticle } : { ...emptyClient });
    setError('');
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditing(null);
    setError('');
  };

  const showEdit = (item: ContentItem) => {
    setEditing(item);
    if (section === 'products') {
      const fa = item.texts?.find((entry: ContentItem) => entry.locale === 'fa') || {};
      const en = item.texts?.find((entry: ContentItem) => entry.locale === 'en') || {};
      const catFa = item.category?.texts?.find((entry: ContentItem) => entry.locale === 'fa') || {};
      const catEn = item.category?.texts?.find((entry: ContentItem) => entry.locale === 'en') || {};
      setForm({ ...emptyProduct, titleFa: fa.title || '', titleEn: en.title || '', slug: item.slug || '', categoryGroup: catFa.name === 'سیلندر' || catEn.name === 'Cylinder' ? 'cylinder' : 'label', categoryFa: catFa.name || '', categoryEn: catEn.name || '', summaryFa: fa.summary || '', summaryEn: en.summary || '', descriptionFa: fa.description || '', descriptionEn: en.description || '', status: item.status, featured: item.featured, coverId: item.coverId || '', coverPreview: item.cover?.publicUrl || '', imageIds: item.images?.map((image: ContentItem) => image.mediaId) || [], imagePreviews: item.images?.map((image: ContentItem) => image.media?.publicUrl).filter(Boolean) || [] });
    } else if (section === 'articles') {
      const fa = item.texts?.find((entry: ContentItem) => entry.locale === 'fa') || {};
      const en = item.texts?.find((entry: ContentItem) => entry.locale === 'en') || {};
      const catFa = item.category?.texts?.find((entry: ContentItem) => entry.locale === 'fa') || {};
      const catEn = item.category?.texts?.find((entry: ContentItem) => entry.locale === 'en') || {};
      setForm({ ...emptyArticle, titleFa: fa.title || '', titleEn: en.title || '', slug: item.slug || '', categoryFa: catFa.name || '', categoryEn: catEn.name || '', excerptFa: fa.excerpt || '', excerptEn: en.excerpt || '', contentFa: fa.content || '', contentEn: en.content || '', authorName: fa.authorName || '', readingMinutes: item.readingMinutes || 4, status: item.status, coverId: item.coverId || '', coverPreview: item.cover?.publicUrl || '', tagsText: item.tags?.map((tag: ContentItem) => tag.name).join(', ') || '', metaTitleFa: item.seo?.metaTitleFa || '', metaTitleEn: item.seo?.metaTitleEn || '', metaDescriptionFa: item.seo?.metaDescriptionFa || '', metaDescriptionEn: item.seo?.metaDescriptionEn || '' });
    } else {
      setForm({ ...emptyClient, name: item.name || '', websiteUrl: item.websiteUrl || '', industryFa: item.industryFa || '', industryEn: item.industryEn || '', descriptionFa: item.descriptionFa || '', descriptionEn: item.descriptionEn || '', logoId: item.logoId || '', logoPreview: item.logo?.publicUrl || '', featured: item.featured, active: item.active, sortOrder: item.sortOrder || 0 });
    }
    setError('');
    setModalOpen(true);
  };

  const upload = async (file: File): Promise<MediaItem> => {
    const data = new FormData();
    data.append('file', file);
    const response = await fetch(`${BASE_PATH}/api/admin/upload`, { method: 'POST', body: data });
    const result = await response.json().catch(() => ({}));
    if (!response.ok || typeof result.media?.id !== 'string' || typeof result.media?.publicUrl !== 'string') {
      throw new Error(result.error || `بارگذاری «${file.name}» ناموفق بود.`);
    }
    const media = result.media as MediaItem;
    const verification = await fetch(media.publicUrl, { method: 'GET', cache: 'no-store' });
    if (!verification.ok) throw new Error(`فایل «${file.name}» ذخیره شد اما از مسیر عمومی قابل دریافت نیست (HTTP ${verification.status}).`);
    return media;
  };

  const handleImage = async (file?: File, gallery = false) => {
    if (!file) return;
    setUploading(true);
    setError('');
    try {
      const media = await upload(file);
      setForm((current) => {
        if (gallery) return { ...current, imageIds: [...(current.imageIds || []), media.id], imagePreviews: [...(current.imagePreviews || []), media.publicUrl] };
        if (section === 'clients') return { ...current, logoId: media.id, logoPreview: media.publicUrl };
        return { ...current, coverId: media.id, coverPreview: media.publicUrl };
      });
      setNotice('تصویر بارگذاری و مسیر عمومی آن بررسی شد.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'بارگذاری تصویر ناموفق بود.');
    } finally { setUploading(false); }
  };

  const handleGalleryImages = async (files: File[] | null) => {
    const selected = Array.from(files || []);
    if (!selected.length) return;
    if ((form.imageIds?.length || 0) + selected.length > 100) {
      setError('حداکثر ۱۰۰ تصویر برای هر محصول قابل ثبت است.');
      return;
    }
    setUploading(true);
    setError('');
    const uploaded: MediaItem[] = [];
    const failures: string[] = [];
    try {
      for (const file of selected) {
        try { uploaded.push(await upload(file)); }
        catch (err) { failures.push(err instanceof Error ? err.message : `بارگذاری «${file.name}» ناموفق بود.`); }
      }
      if (uploaded.length) setForm((current) => ({
        ...current,
        imageIds: [...(current.imageIds || []), ...uploaded.map((media) => media.id)],
        imagePreviews: [...(current.imagePreviews || []), ...uploaded.map((media) => media.publicUrl)],
      }));
      if (failures.length) setError(failures.join(' '));
      else setNotice(`${uploaded.length} تصویر بارگذاری و بررسی شد. برای نمایش در سایت، تغییرات محصول را ذخیره کنید.`);
    } finally { setUploading(false); }
  };

  const save = async (event: FormEvent) => {
    event.preventDefault();
    setSaving(true);
    setError('');
    try {
      const payload: Record<string, any> = { ...form, ...(section === 'articles' ? { tags: String(form.tagsText || '').split(',').map((tag: string) => tag.trim()).filter(Boolean) } : {}) };
      delete payload.tagsText;
      delete payload.coverPreview;
      delete payload.logoPreview;
      delete payload.imagePreviews;
      const response = await api(`${BASE_PATH}/api/admin/content`, {
        method: editing ? 'PATCH' : 'POST',
        body: JSON.stringify({ ...payload, ...(editing ? { id: editing.id } : {}) }),
      });

      if (section === 'products') {
        const expectedIds = Array.isArray(payload.imageIds)
          ? payload.imageIds.filter((id: string, index: number, ids: string[]) => ids.indexOf(id) === index)
          : [];
        const persistedIds = Array.isArray(response.item?.images)
          ? response.item.images.map((image: ContentItem) => image.mediaId)
          : [];
        if (expectedIds.length !== persistedIds.length || expectedIds.some((id: string) => !persistedIds.includes(id))) {
          throw new Error('محصول ذخیره شد اما گالری کامل در پایگاه داده ثبت نشد. پنجره را نبندید و دوباره ذخیره کنید.');
        }
        await loadSection('products');
      } else if (section === 'articles') {
        await loadSection('articles');
      } else {
        const key = section as keyof typeof items;
        setItems((current) => ({
          ...current,
          [key]: editing
            ? current[key].map((item) => item.id === editing.id ? response.item : item)
            : [response.item, ...current[key]],
        }));
      }
      setModalOpen(false);
      setEditing(null);
      setNotice(editing ? 'تغییرات ذخیره شد.' : 'محتوا با موفقیت ایجاد شد.');
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'ذخیره‌سازی ناموفق بود.';
      setError(msg);
    } finally {
      setSaving(false);
    }
  };

  const remove = async (item: ContentItem) => {
    const label = section === 'clients' ? item.name : item.texts?.find((entry: ContentItem) => entry.locale === 'fa')?.title;
    if (!window.confirm(`«${label || 'این مورد'}» حذف شود؟ این عملیات قابل بازگشت نیست.`)) return;
    try {
      await api(`${BASE_PATH}/api/admin/content`, { method: 'DELETE', body: JSON.stringify({ type: section === 'products' ? 'product' : section === 'articles' ? 'article' : 'client', id: item.id }) });
      setItems((current) => ({ ...current, [section]: current[section as keyof typeof items].filter((entry: ContentItem) => entry.id !== item.id) }));
      setNotice('مورد انتخاب‌شده حذف شد.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'حذف انجام نشد.');
    }
  };

  const logout = async () => {
    await api(`${BASE_PATH}/api/admin/logout`, { method: 'POST' }).catch(() => undefined);
    setAuthenticated(false);
    setUser(null);
  };

  const loginSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setLoginBusy(true);
    setError('');
    try {
      const result = await api(`${BASE_PATH}/api/admin/login`, { method: 'POST', body: JSON.stringify(login) });
      setAuthenticated(true);
      setUser(result.user);
      setLogin({ email: '', password: '' });
      void loadAll();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'ورود ناموفق بود.');
    } finally {
      setLoginBusy(false);
    }
  };

  if (checking) return <div className="grid min-h-[70vh] place-items-center bg-slate-50"><LoaderCircle className="h-8 w-8 animate-spin text-[#AB052D]" /></div>;

  if (!authenticated) return (
    <div dir="rtl" className="relative grid min-h-[78vh] place-items-center overflow-hidden bg-[#f7f7f8] px-4 py-16">
      <div className="absolute -right-28 -top-28 h-80 w-80 rounded-full bg-[#AB052D]/[0.080] blur-3xl" />
      <div className="absolute -bottom-28 -left-24 h-80 w-80 rounded-full bg-slate-300/50 blur-3xl" />
      <form onSubmit={loginSubmit} className="relative w-full max-w-md rounded-[28px] border border-white bg-white p-8 shadow-[0_24px_80px_-32px_rgba(15,23,42,.25)] sm:p-10">
        <div className="mb-8 flex items-center gap-3">
          <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[#AB052D] text-white"><ShieldCheck size={24} /></div>
          <div><p className="text-xs font-bold tracking-[.18em] text-[#AB052D]">AZHIN CHAP</p><h1 className="mt-1 text-xl font-black text-slate-900">مدیریت محتوای وب‌سایت</h1></div>
        </div>
        <p className="mb-7 text-sm leading-7 text-slate-500">برای ورود به پنل مدیریت، اطلاعات حساب کاربری خود را وارد کنید.</p>
        <div className="space-y-5">
          <Field label="ایمیل مدیر"><TextInput type="email" autoComplete="username" required value={login.email} onChange={(event) => setLogin({ ...login, email: event.target.value })} placeholder="admin@example.com" dir="ltr" /></Field>
          <Field label="رمز عبور"><TextInput type="password" autoComplete="current-password" required value={login.password} onChange={(event) => setLogin({ ...login, password: event.target.value })} placeholder="••••••••••••" dir="ltr" /></Field>
          {error && <p role="alert" className="rounded-xl bg-[#AB052D]/[0.060] px-4 py-3 text-sm text-[#AB052D]">{error}</p>}
          <button disabled={loginBusy} className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#AB052D] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#AB052D] disabled:opacity-60">{loginBusy ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <ShieldCheck size={17} />} ورود امن به پنل</button>
        </div>
        <p className="mt-7 text-center text-[11px] text-slate-400">دسترسی فقط برای کاربران مجاز</p>
      </form>
    </div>
  );

  const nav = [
    { id: 'overview', label: 'نمای کلی', icon: LayoutDashboard },
    { id: 'inquiries', label: 'درخواست‌های استعلام', icon: Inbox },
    { id: 'site', label: 'محتوای سایت', icon: LayoutTemplate },
    { id: 'products', label: 'محصولات', icon: Boxes },
    { id: 'articles', label: 'مقالات دانشنامه چاپ', icon: BookOpen },
    { id: 'clients', label: 'مشتریان و شرکا', icon: Users },
  ];

  const TITLES = {
    products: 'مدیریت محصولات',
    articles: 'مدیریت مقالات دانشنامه چاپ',
    clients: 'مشتریان و شرکای ما',
    site: 'ویرایش محتوای سایت',
    inquiries: 'درخواست‌های استعلام',
    overview: 'نمای کلی',
  };
  const DESCRIPTIONS = {
    products: 'محصولات معرفی‌شده در کاتالوگ آذین چاپ را مدیریت کنید.',
    articles: 'مقالات فارسی و انگلیسی را بنویسید، ویرایش و منتشر کنید.',
    clients: 'لوگو و اطلاعات برندهایی که به آذین چاپ اعتماد کرده‌اند را مدیریت کنید.',
    site: 'تمام متن‌ها، تصاویر، آدرس‌ها، شماره تماس و محتوای کارت‌ها را ویرایش کنید.',
    inquiries: 'درخواست‌های استعلام ثبت‌شده از فرم‌های سایت را مشاهده و پیگیری کنید.',
    overview: 'نمای کلی محتوای وب‌سایت آذین چاپ',
  };

  const title = TITLES[section];
  const description = DESCRIPTIONS[section];

  return (
    <div dir="rtl" className="min-h-screen bg-[#f7f8fa] text-slate-900">
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 py-4 sm:px-7 lg:px-10">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-[#AB052D] text-xs font-black text-white shadow-lg shadow-[#AB052D]/[0.150]">AC</div>
            <div><p className="text-sm font-black text-slate-900">آذین چاپ</p><p className="text-[11px] text-slate-500">سامانه مدیریت محتوا</p></div>
          </div>
          <div className="flex items-center gap-3">
            <a href={`${BASE_PATH}/`} className="hidden items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-50 sm:inline-flex">مشاهده وب‌سایت <ArrowUpRight size={14} /></a>
            <button onClick={logout} className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-bold text-slate-600 transition hover:bg-[#AB052D]/[0.060] hover:text-[#AB052D]"><LogOut size={15} /> خروج</button>
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-[1440px] gap-7 px-4 py-7 sm:px-7 lg:grid-cols-[245px_minmax(0,1fr)] lg:px-10 lg:py-10">
        <aside className="space-y-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
            <p className="px-3 pb-3 pt-2 text-[10px] font-black tracking-[.16em] text-slate-400">مدیریت محتوا</p>
            <nav className="grid grid-cols-2 gap-1 lg:grid-cols-1">
              {nav.map(({ id, label, icon: Icon }) => <button key={id} onClick={() => { setSection(id as Section); setQuery(''); setError(''); }} className={cx('flex items-center gap-3 rounded-xl px-3 py-3 text-right text-sm font-semibold transition', section === id ? 'bg-[#AB052D]/[0.060] text-[#AB052D]' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900')}><Icon size={17} /><span>{label}</span>{section === id && <ChevronLeft size={15} className="mr-auto" />}</button>)}
            </nav>
          </div>
          <div className="hidden rounded-2xl bg-[#202a35] p-5 text-white lg:block">
            <div className="mb-4 flex items-center justify-between"><span className="text-xs font-bold text-white/70">وضعیت سامانه</span><span className="h-2 w-2 rounded-full bg-emerald-400" /></div>
            <p className="text-sm font-bold">پنل مدیریت فعال است</p>
            <p className="mt-2 text-xs leading-6 text-white/55">اطلاعات پس از ذخیره در پایگاه داده ثبت می‌شوند و از پنل خارج از دسترس کاربران عمومی هستند.</p>
          </div>
        </aside>

        <section className="min-w-0 space-y-7">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div><div className="mb-2 flex items-center gap-2 text-[11px] font-bold text-slate-400"><span>پنل مدیریت</span><ChevronLeft size={12} /><span className="text-[#AB052D]">{nav.find((item) => item.id === section)?.label}</span></div><h1 className="text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">{section === 'overview' ? 'سلام، خوش آمدید' : title}</h1><p className="mt-2 text-sm text-slate-500">{section === 'overview' ? 'نمای کلی محتوای وب‌سایت آذین چاپ' : description}</p></div>
            {(section === 'products' || section === 'articles' || section === 'clients') && <button onClick={showNew} className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#AB052D] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-[#AB052D]/[0.150] transition hover:-translate-y-0.5 hover:bg-[#AB052D]"><Plus size={17} /> افزودن {section === 'products' ? 'محصول' : section === 'articles' ? 'مقاله' : 'مشتری'}</button>}
          </div>

          {notice && <div className="flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800"><span className="flex items-center gap-2"><Check size={16} />{notice}</span><button onClick={() => setNotice('')}><X size={15} /></button></div>}
          {error && <div role="alert" className="flex items-center justify-between rounded-xl border border-[#AB052D]/[0.200] bg-[#AB052D]/[0.060] px-4 py-3 text-sm text-[#AB052D]"><span>{error}</span><button onClick={() => setError('')}><X size={15} /></button></div>}

          {section === 'overview' ? (
            <div className="space-y-7">
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {[
                  { label: 'محصولات ثبت‌شده', value: counts.products, icon: Boxes, note: 'کاتالوگ محصولات' },
                  { label: 'مقالات منتشرشده', value: counts.published, icon: BookOpen, note: `از ${counts.articles} مقاله` },
                  { label: 'مشتریان و شرکا', value: counts.clients, icon: Building2, note: 'برندهای همکار' },
                  { label: 'وضعیت اتصال', value: 'فعال', icon: Activity, note: 'اتصال به CMS' },
                ].map((stat) => <div key={stat.label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><div className="flex items-center justify-between"><span className="text-xs font-semibold text-slate-500">{stat.label}</span><span className="grid h-9 w-9 place-items-center rounded-xl bg-[#AB052D]/[0.060] text-[#AB052D]"><stat.icon size={18} /></span></div><p className="mt-4 text-3xl font-black text-slate-900">{stat.value}</p><p className="mt-1 text-[11px] text-slate-400">{stat.note}</p></div>)}
              </div>
              <div className="grid gap-5 xl:grid-cols-2">
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"><div className="mb-5 flex items-center justify-between"><div><h2 className="font-black">آخرین محصولات</h2><p className="mt-1 text-xs text-slate-400">موارد اخیر کاتالوگ</p></div><button onClick={() => setSection('products')} className="text-xs font-bold text-[#AB052D]">مشاهده همه</button></div>{items.products.slice(0, 4).map((item) => <div key={item.id} className="flex items-center gap-3 border-t border-slate-100 py-3"><div className="h-11 w-11 overflow-hidden rounded-lg bg-slate-100">{item.cover?.publicUrl && <img src={item.cover.publicUrl} alt={item.texts?.find((entry: ContentItem) => entry.locale === 'fa')?.title || 'تصویر مقاله'} className="h-full w-full object-cover" />}</div><div className="min-w-0 flex-1"><p className="truncate text-sm font-bold">{item.texts?.find((entry: ContentItem) => entry.locale === 'fa')?.title}</p><p className="mt-1 text-[11px] text-slate-400">{item.category?.texts?.find((entry: ContentItem) => entry.locale === 'fa')?.name || 'بدون دسته‌بندی'}</p></div><Status status={item.status} /></div>)}{items.products.length === 0 && <p className="py-8 text-center text-sm text-slate-400">هنوز محصولی ثبت نشده است.</p>}</div>
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"><div className="mb-5 flex items-center justify-between"><div><h2 className="font-black">آخرین مقالات</h2><p className="mt-1 text-xs text-slate-400">محتوای خبری و آموزشی</p></div><button onClick={() => setSection('articles')} className="text-xs font-bold text-[#AB052D]">مشاهده همه</button></div>{items.articles.slice(0, 4).map((item) => <div key={item.id} className="flex items-center gap-3 border-t border-slate-100 py-3"><div className="grid h-11 w-11 place-items-center rounded-lg bg-[#AB052D]/[0.060] text-[#AB052D]"><FileText size={18} /></div><div className="min-w-0 flex-1"><p className="truncate text-sm font-bold">{item.texts?.find((entry: ContentItem) => entry.locale === 'fa')?.title}</p><p className="mt-1 text-[11px] text-slate-400">{item.category?.texts?.find((entry: ContentItem) => entry.locale === 'fa')?.name || 'بدون دسته‌بندی'}</p></div><Status status={item.status} /></div>)}{items.articles.length === 0 && <p className="py-8 text-center text-sm text-slate-400">هنوز مقاله‌ای ثبت نشده است.</p>}</div>
              </div>
            </div>
          ) : section === 'site' ? (
            <SiteContentEditor />
          ) : section === 'inquiries' ? (
            <InquiriesInbox />
          ) : (
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="flex flex-col gap-3 border-b border-slate-100 p-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                <div><h2 className="font-black">{title}</h2><p className="mt-1 text-xs text-slate-400">{filteredItems.length} مورد</p></div>
                <div className="relative w-full sm:max-w-xs"><Search size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" /><TextInput value={query} onChange={(event) => setQuery(event.target.value)} placeholder="جستجو..." className="pr-9" /></div>
              </div>
              {loading ? <div className="grid min-h-64 place-items-center"><LoaderCircle className="h-7 w-7 animate-spin text-[#AB052D]" /></div> : filteredItems.length === 0 ? <div className="grid min-h-64 place-items-center px-5 text-center"><div><div className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-2xl bg-slate-100 text-slate-400"><FileImage size={21} /></div><p className="font-bold text-slate-700">موردی پیدا نشد</p><p className="mt-1 text-xs text-slate-400">برای شروع، اولین مورد را اضافه کنید.</p><button onClick={showNew} className="mt-4 rounded-lg bg-[#AB052D] px-4 py-2 text-xs font-bold text-white">افزودن مورد جدید</button></div></div> : (
                <div className="divide-y divide-slate-100">
                  {filteredItems.map((item) => {
                    const fa = item.texts?.find((entry: ContentItem) => entry.locale === 'fa');
                    const image = section === 'clients' ? item.logo?.publicUrl : item.cover?.publicUrl;
                    const label = section === 'clients' ? item.name : fa?.title;
                    const sub = section === 'products' ? item.category?.texts?.find((entry: ContentItem) => entry.locale === 'fa')?.name : section === 'articles' ? item.category?.texts?.find((entry: ContentItem) => entry.locale === 'fa')?.name || 'مقاله' : item.industryFa;
                    return <div key={item.id} className="flex flex-col gap-3 px-4 py-4 transition hover:bg-slate-50/80 sm:flex-row sm:items-center sm:px-6">
                      <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-slate-100 bg-slate-100">{image ? <img src={image} alt={label || (section === 'clients' ? 'لوگوی مشتری' : 'تصویر فایل')} className="h-full w-full object-cover" /> : <div className="grid h-full w-full place-items-center text-slate-400">{section === 'clients' ? <Building2 size={20} /> : <FileImage size={20} />}</div>}</div>
                      <div className="min-w-0 flex-1"><p className="truncate text-sm font-bold text-slate-800">{label || 'بدون عنوان'}</p><p className="mt-1 truncate text-xs text-slate-400">{sub || item.slug || '—'}</p></div>
                      {section !== 'clients' && <Status status={item.status} />}
                      {section === 'clients' && <span className={cx('rounded-full px-2.5 py-1 text-[11px] font-bold', item.active ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500')}>{item.active ? 'فعال' : 'غیرفعال'}</span>}
                      <div className="flex items-center gap-2 sm:mr-4"><button onClick={() => showEdit(item)} className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold text-slate-600 transition hover:border-[#AB052D]/[0.200] hover:bg-[#AB052D]/[0.060] hover:text-[#AB052D]"><Pencil size={13} /> ویرایش</button><button onClick={() => remove(item)} aria-label="حذف" className="grid h-9 w-9 place-items-center rounded-lg border border-slate-200 text-slate-400 transition hover:border-[#AB052D]/[0.200] hover:bg-[#AB052D]/[0.060] hover:text-[#AB052D]"><Trash2 size={15} /></button></div>
                    </div>;
                  })}
                </div>
              )}
            </div>
          )}
        </section>
      </div>

      {modalOpen && (
        <div
          onClick={(e) => { if (e.target === e.currentTarget) closeModal(); }}
          className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-slate-950/55 p-3 backdrop-blur-sm sm:p-6" role="dialog" aria-modal="true" aria-labelledby="content-form-title">
          <form onSubmit={save} className="my-auto w-full max-w-4xl overflow-hidden rounded-2xl bg-white shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 sm:px-7"><div><h2 id="content-form-title" className="font-black">{editing ? 'ویرایش محتوا' : 'افزودن محتوای جدید'}</h2>{error && <p className="mt-1 text-xs text-[#AB052D]">{error}</p>}<p className="mt-1 text-xs text-slate-400">فیلدهای ستاره‌دار الزامی هستند.</p></div><button type="button" onClick={() => setModalOpen(false)} className="grid h-9 w-9 place-items-center rounded-lg text-slate-400 hover:bg-slate-100"><X size={18} /></button></div>
            <div className="max-h-[72vh] space-y-6 overflow-y-auto p-5 sm:p-7">
              <>
                {section === 'products' && <>
                <div className="grid gap-4 sm:grid-cols-2"><Field label="نام محصول (فارسی) *"><TextInput required value={form.titleFa} onChange={(e) => setForm({ ...form, titleFa: e.target.value })} /></Field><Field label="Product name (English)"><TextInput dir="ltr" value={form.titleEn} onChange={(e) => setForm({ ...form, titleEn: e.target.value })} /></Field></div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="دسته‌بندی اصلی *">
                    <select value={form.categoryGroup || 'label'} onChange={(e) => { const group = e.target.value; setForm({ ...form, categoryGroup: group, categoryFa: group === 'cylinder' ? PRODUCT_CATEGORY_GROUPS.cylinder.fa : LABEL_PRODUCT_CATEGORIES[0].fa, categoryEn: group === 'cylinder' ? PRODUCT_CATEGORY_GROUPS.cylinder.en : LABEL_PRODUCT_CATEGORIES[0].en }); }} className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900">
                      <option value="cylinder">{PRODUCT_CATEGORY_GROUPS.cylinder.fa}</option>
                      <option value="label">{PRODUCT_CATEGORY_GROUPS.label.fa}</option>
                    </select>
                  </Field>
                  {form.categoryGroup !== 'cylinder' && (
                    <Field label="زیر دسته‌بندی لیبل *">
                      <select required value={form.categoryFa} onChange={(e) => { const value = e.target.value; const match = productCategoryOptions.find((item) => item.fa === value); setForm({ ...form, categoryFa: value, categoryEn: match?.en || form.categoryEn || value }); }} className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900">
                        {productCategoryOptions.map((item) => <option key={`fa-${item.fa}`} value={item.fa}>{item.fa}</option>)}
                      </select>
                    </Field>
                  )}
                  <Field label="Main category">
                    <select value={form.categoryGroup || 'label'} onChange={(e) => { const group = e.target.value; setForm({ ...form, categoryGroup: group, categoryFa: group === 'cylinder' ? PRODUCT_CATEGORY_GROUPS.cylinder.fa : LABEL_PRODUCT_CATEGORIES[0].fa, categoryEn: group === 'cylinder' ? PRODUCT_CATEGORY_GROUPS.cylinder.en : LABEL_PRODUCT_CATEGORIES[0].en }); }} className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900">
                      <option value="cylinder">{PRODUCT_CATEGORY_GROUPS.cylinder.en}</option>
                      <option value="label">{PRODUCT_CATEGORY_GROUPS.label.en}</option>
                    </select>
                  </Field>
                  {form.categoryGroup !== 'cylinder' && (
                    <Field label="Label subcategory">
                      <select required dir="ltr" value={form.categoryEn} onChange={(e) => { const value = e.target.value; const match = productCategoryOptions.find((item) => item.en === value); setForm({ ...form, categoryEn: value, categoryFa: match?.fa || form.categoryFa || value }); }} className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900">
                        {productCategoryOptions.map((item) => <option key={`en-${item.en}`} value={item.en}>{item.en}</option>)}
                      </select>
                    </Field>
                  )}
                </div>
                <div className="grid gap-4 sm:grid-cols-2"><Field label="توضیح کوتاه (فارسی) *"><TextArea required rows={3} maxLength={220} value={form.summaryFa} onChange={(e) => setForm({ ...form, summaryFa: e.target.value })} /></Field><Field label="Short description (English) *"><TextArea dir="ltr" required rows={3} maxLength={220} value={form.summaryEn} onChange={(e) => setForm({ ...form, summaryEn: e.target.value })} /></Field></div>
                <div className="grid gap-4 sm:grid-cols-2"><Field label="درباره محصول (فارسی)"><TextArea rows={6} value={form.descriptionFa} onChange={(e) => setForm({ ...form, descriptionFa: e.target.value })} /></Field><Field label="About this product (English)"><TextArea dir="ltr" rows={6} value={form.descriptionEn} onChange={(e) => setForm({ ...form, descriptionEn: e.target.value })} /></Field></div>
                <Field label="تصویر اصلی محصول"><div className="flex flex-wrap items-center gap-4"><label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-slate-300 px-4 py-3 text-xs font-bold text-slate-600 hover:border-[#AB052D]/[0.550] hover:bg-[#AB052D]/[0.060]"><ImagePlus size={17} /> انتخاب تصویر<input type="file" accept="image/jpeg,image/png,image/webp,image/avif" className="hidden" onChange={(e) => void handleImage(e.target.files?.[0])} /></label>{form.coverPreview && <div className="relative"><img src={form.coverPreview} alt="پیش‌نمایش" className="h-16 w-24 rounded-lg border object-cover" /><button type="button" onClick={() => setForm({ ...form, coverId: '', coverPreview: '' })} className="absolute -left-2 -top-2 grid h-5 w-5 place-items-center rounded-full bg-[#AB052D] text-white" aria-label="حذف تصویر"><X size={12} /></button></div>}{uploading && <LoaderCircle className="animate-spin text-[#AB052D]" size={18} />}</div></Field>
                <Field label="گالری تصاویر محصول">
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center gap-3">
                      <label className={cx("inline-flex cursor-pointer items-center gap-2 rounded-xl border border-dashed px-4 py-3 text-xs font-bold", uploading ? "cursor-not-allowed border-slate-200 text-slate-400" : "border-slate-300 text-slate-600 hover:border-[#AB052D]/[0.550] hover:bg-[#AB052D]/[0.060]")}>
                        {uploading ? <LoaderCircle size={16} className="animate-spin" /> : <UploadCloud size={16} />}
                        {uploading ? 'در حال بارگذاری و بررسی...' : 'افزودن چند تصویر'}
                        <input type="file" accept="image/jpeg,image/png,image/webp,image/avif" multiple disabled={uploading} className="hidden" onChange={(e) => { const selected = Array.from(e.currentTarget.files || []); e.currentTarget.value = ''; void handleGalleryImages(selected); }} />
                      </label>
                      <span className="text-xs text-slate-500">{form.imageIds?.length || 0} / ۱۰۰ تصویر</span>
                    </div>
                    {(form.imagePreviews || []).length ? (
                      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                        {(form.imagePreviews || []).map((src: string, index: number) => (
                          <div key={form.imageIds?.[index] || src} className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
                            <img src={src} alt={`تصویر محصول ${index + 1}`} className="h-28 w-full bg-white object-contain" />
                            <div className="flex items-center justify-between gap-2 border-t border-slate-200 px-2 py-2">
                              <span className="text-[10px] text-slate-500">تصویر {index + 1}</span>
                              <button type="button" disabled={uploading} onClick={() => setForm((current) => ({
                                ...current,
                                imageIds: (current.imageIds || []).filter((_: string, i: number) => i !== index),
                                imagePreviews: (current.imagePreviews || []).filter((_: string, i: number) => i !== index),
                              }))} className="text-xs font-bold text-[#AB052D] disabled:opacity-40">حذف</button>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : <p className="rounded-xl border border-dashed border-slate-200 p-5 text-center text-xs text-slate-400">هنوز تصویری به گالری اضافه نشده است.</p>}
                    <p className="text-[11px] leading-6 text-slate-500">تصاویر پس از ذخیره محصول در گالری صفحه عمومی همان محصول نمایش داده می‌شوند.</p>
                  </div>
                </Field>
                <div className="flex flex-wrap gap-5"><label className="flex items-center gap-2 text-sm text-slate-600"><input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} className="accent-[#AB052D]" /> محصول منتخب</label><Field label="وضعیت انتشار"><select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"><option value="DRAFT">پیش‌نویس</option><option value="PUBLISHED">منتشر شود</option></select></Field></div>
              </>}
              {section === 'articles' && <>
                <div className="grid gap-4 sm:grid-cols-2"><Field label="عنوان مقاله (فارسی) *"><TextInput required value={form.titleFa} onChange={(e) => setForm({ ...form, titleFa: e.target.value })} /></Field><Field label="Article title (English)"><TextInput dir="ltr" value={form.titleEn} onChange={(e) => setForm({ ...form, titleEn: e.target.value })} /></Field></div>
                <div className="grid gap-4 sm:grid-cols-2"><Field label="دسته‌بندی (فارسی)"><TextInput list="article-categories-fa" value={form.categoryFa} onChange={(e) => setForm({ ...form, categoryFa: e.target.value })} placeholder="انتخاب یا افزودن دسته‌بندی" /><datalist id="article-categories-fa">{sectionCategories.map((cat) => <option key={cat.id} value={categoryLabel(cat, 'fa')} />)}</datalist></Field><Field label="Category (English)"><TextInput dir="ltr" list="article-categories-en" value={form.categoryEn} onChange={(e) => setForm({ ...form, categoryEn: e.target.value })} placeholder="Select or add a category" /><datalist id="article-categories-en">{sectionCategories.map((cat) => <option key={cat.id + '-en'} value={categoryLabel(cat, 'en')} />)}</datalist></Field></div>
                <div className="grid gap-4 sm:grid-cols-2"><Field label="خلاصه مقاله (فارسی)"><TextArea rows={3} value={form.excerptFa} onChange={(e) => setForm({ ...form, excerptFa: e.target.value })} /></Field><Field label="Article excerpt (English)"><TextArea dir="ltr" rows={3} value={form.excerptEn} onChange={(e) => setForm({ ...form, excerptEn: e.target.value })} /></Field></div>
                <Field label="متن کامل مقاله (فارسی) *"><ArticleRichTextEditor value={form.contentFa} onChange={(value) => setForm((current) => ({ ...current, contentFa: value }))} /></Field>
                <Field label="Article body (English)"><ArticleRichTextEditor dir="ltr" value={form.contentEn} onChange={(value) => setForm((current) => ({ ...current, contentEn: value }))} /></Field>
                <div className="grid gap-4 sm:grid-cols-3"><Field label="نام نویسنده"><TextInput value={form.authorName} onChange={(e) => setForm({ ...form, authorName: e.target.value })} /></Field><Field label="زمان مطالعه (دقیقه)"><TextInput type="number" min="1" max="180" value={form.readingMinutes} onChange={(e) => setForm({ ...form, readingMinutes: Number(e.target.value) })} /></Field><Field label="وضعیت"><select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm"><option value="DRAFT">پیش‌نویس</option><option value="PUBLISHED">منتشر شود</option></select></Field></div>
                <Field label="برچسب‌ها (با ویرگول جدا کنید)"><TextInput value={form.tagsText} onChange={(e) => setForm({ ...form, tagsText: e.target.value })} placeholder="چاپ افست، بسته‌بندی، مقوا" /></Field>
                <Field label="تصویر شاخص مقاله"><div className="flex flex-wrap items-center gap-4"><label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-slate-300 px-4 py-3 text-xs font-bold text-slate-600 hover:border-[#AB052D]/[0.550] hover:bg-[#AB052D]/[0.060]"><ImagePlus size={17} /> انتخاب تصویر<input type="file" accept="image/jpeg,image/png,image/webp,image/avif" className="hidden" onChange={(e) => void handleImage(e.target.files?.[0])} /></label>{form.coverPreview && <div className="relative"><img src={form.coverPreview} alt="پیش‌نمایش" className="h-16 w-24 rounded-lg border object-cover" /><button type="button" onClick={() => setForm({ ...form, coverId: '', coverPreview: '' })} className="absolute -left-2 -top-2 grid h-5 w-5 place-items-center rounded-full bg-[#AB052D] text-white" aria-label="حذف تصویر"><X size={12} /></button></div>}</div></Field>
                <div className="rounded-xl border border-slate-200 p-4"><p className="mb-3 flex items-center gap-2 text-sm font-bold"><Globe2 size={16} /> تنظیمات SEO</p><div className="grid gap-3 sm:grid-cols-2"><Field label="عنوان SEO فارسی"><TextInput value={form.metaTitleFa} onChange={(e) => setForm({ ...form, metaTitleFa: e.target.value })} /></Field><Field label="SEO title English"><TextInput dir="ltr" value={form.metaTitleEn} onChange={(e) => setForm({ ...form, metaTitleEn: e.target.value })} /></Field><Field label="توضیحات SEO فارسی"><TextArea rows={2} value={form.metaDescriptionFa} onChange={(e) => setForm({ ...form, metaDescriptionFa: e.target.value })} /></Field><Field label="SEO description English"><TextArea dir="ltr" rows={2} value={form.metaDescriptionEn} onChange={(e) => setForm({ ...form, metaDescriptionEn: e.target.value })} /></Field></div></div>
              </>}
              {section === 'clients' && <>
                <div className="grid gap-4 sm:grid-cols-2"><Field label="نام مشتری / شریک *"><TextInput required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></Field><Field label="وب‌سایت"><TextInput dir="ltr" type="url" value={form.websiteUrl} onChange={(e) => setForm({ ...form, websiteUrl: e.target.value })} placeholder="https://" /></Field></div>
                <div className="grid gap-4 sm:grid-cols-2"><Field label="حوزه فعالیت (فارسی)"><TextInput value={form.industryFa} onChange={(e) => setForm({ ...form, industryFa: e.target.value })} /></Field><Field label="Industry (English)"><TextInput dir="ltr" value={form.industryEn} onChange={(e) => setForm({ ...form, industryEn: e.target.value })} /></Field></div>
                <div className="grid gap-4 sm:grid-cols-2"><Field label="توضیحات (فارسی)"><TextArea rows={3} value={form.descriptionFa} onChange={(e) => setForm({ ...form, descriptionFa: e.target.value })} /></Field><Field label="Description (English)"><TextArea dir="ltr" rows={3} value={form.descriptionEn} onChange={(e) => setForm({ ...form, descriptionEn: e.target.value })} /></Field></div>
                <Field label="لوگوی مشتری"><div className="flex flex-wrap items-center gap-4"><label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-slate-300 px-4 py-3 text-xs font-bold text-slate-600 hover:border-[#AB052D]/[0.550] hover:bg-[#AB052D]/[0.060]"><ImagePlus size={17} /> بارگذاری لوگو<input type="file" accept="image/jpeg,image/png,image/webp,image/avif" className="hidden" onChange={(e) => void handleImage(e.target.files?.[0])} /></label>{form.logoPreview && <div className="relative"><img src={form.logoPreview} alt="پیش‌نمایش لوگو" className="h-16 w-24 rounded-lg border bg-white object-contain p-2" /><button type="button" onClick={() => setForm({ ...form, logoId: '', logoPreview: '' })} className="absolute -left-2 -top-2 grid h-5 w-5 place-items-center rounded-full bg-[#AB052D] text-white" aria-label="حذف لوگو"><X size={12} /></button></div>}</div></Field>
                <div className="flex flex-wrap gap-5"><label className="flex items-center gap-2 text-sm text-slate-600"><input type="checkbox" checked={form.active} onChange={(e) => setForm({ ...form, active: e.target.checked })} className="accent-[#AB052D]" /> نمایش در وب‌سایت</label><label className="flex items-center gap-2 text-sm text-slate-600"><input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} className="accent-[#AB052D]" /> مشتری منتخب</label><Field label="ترتیب نمایش"><TextInput type="number" min="0" value={form.sortOrder} onChange={(e) => setForm({ ...form, sortOrder: Number(e.target.value) })} className="w-28" /></Field></div>
              </>}
              </>
            </div>
            <div className="flex flex-col-reverse gap-3 border-t border-slate-100 bg-slate-50/70 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7"><p className="text-[11px] text-slate-400">{uploading ? 'در حال بارگذاری تصویر...' : 'اطلاعات در پایگاه داده ذخیره می‌شود.'}</p><div className="flex gap-2"><button type="button" onClick={closeModal} className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-xs font-bold text-slate-600 hover:bg-slate-50">انصراف</button><button disabled={saving || uploading} className="inline-flex items-center gap-2 rounded-xl bg-[#AB052D] px-6 py-2.5 text-xs font-bold text-white transition hover:bg-[#AB052D] disabled:opacity-50">{saving ? <LoaderCircle size={15} className="animate-spin" /> : <Check size={15} />}{saving ? 'در حال ذخیره...' : editing ? 'ذخیره تغییرات' : 'ثبت محتوا'}</button></div></div>
          </form>
        </div>
      )}
    </div>
  );
}
