/* eslint-disable @typescript-eslint/no-explicit-any -- inquiry records are dynamic CMS data. */
'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Archive,
  Check,
  DocumentText as FileText,
  DirectInbox as Inbox,
  RefreshCircle as LoaderCircle,
  Send as Mail,
  Call as Phone,
  Refresh as RefreshCw,
  SearchNormal1 as Search,
  CloseSquare as X,
} from 'iconsax-react';
import { BASE_PATH } from '@/lib/assets';

type Inquiry = {
  id: string;
  trackingCode: string;
  status: string;
  source: string;
  fullName: string;
  phoneNumber: string;
  email?: string | null;
  serviceSlug?: string | null;
  message: string;
  internalNotes?: string | null;
  locale?: string;
  submittedAt: string;
  attachments?: Array<{ id: string; media?: { publicUrl?: string | null; originalName?: string | null; mimeType?: string | null; fileSize?: string | number | null } }>;
};

const STATUSES = ['NEW', 'REVIEWED', 'CONTACTED', 'CLOSED', 'SPAM'] as const;

const STATUS_META: Record<string, { label: string; className: string; dot: string }> = {
  NEW: { label: 'جدید', className: 'bg-sky-50 text-sky-700', dot: 'bg-sky-500' },
  REVIEWED: { label: 'بررسی‌شده', className: 'bg-amber-50 text-amber-700', dot: 'bg-amber-500' },
  CONTACTED: { label: 'تماس گرفته شد', className: 'bg-emerald-50 text-emerald-700', dot: 'bg-emerald-500' },
  CLOSED: { label: 'بسته‌شده', className: 'bg-slate-100 text-slate-600', dot: 'bg-slate-400' },
  SPAM: { label: 'هرزنامه', className: 'bg-rose-50 text-rose-700', dot: 'bg-rose-500' },
};

const SOURCE_LABEL: Record<string, string> = {
  QUOTE_MODAL: 'فرم استعلام سریع',
  CONTACT_PAGE: 'صفحه تماس',
  HOME_CONTACT: 'فرم صفحه اصلی',
};

function formatDate(value: string) {
  try {
    return new Intl.DateTimeFormat('fa-IR', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(value));
  } catch {
    return value;
  }
}

export function InquiriesInbox() {
  const [items, setItems] = useState<Inquiry[]>([]);
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [totalCount, setTotalCount] = useState(0);
  const [filter, setFilter] = useState<string>('ALL');
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [selected, setSelected] = useState<Inquiry | null>(null);
  const [notes, setNotes] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch(`${BASE_PATH}/api/admin/inquiries`, { cache: 'no-store' });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(payload.error || 'دریافت درخواست‌ها انجام نشد.');
      setItems(payload.items || []);
      setCounts(payload.counts || {});
      setTotalCount(Number(payload.totalCount ?? (payload.items || []).length));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'دریافت درخواست‌ها انجام نشد.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void load(); }, [load]);

  const update = async (id: string, patch: Record<string, unknown>) => {
    setBusyId(id);
    setError('');
    try {
      const response = await fetch(`${BASE_PATH}/api/admin/inquiries`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, ...patch }),
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(payload.error || 'به‌روزرسانی انجام نشد.');
      setItems((current) => current.map((item) => (item.id === id ? { ...item, ...payload.item } : item)));
      setSelected((current) => (current && current.id === id ? { ...current, ...payload.item } : current));
      const status = String(patch.status ?? payload.item?.status ?? '');
      if (status) {
        setCounts((current) => {
          const next = { ...current };
          const old = items.find((item) => item.id === id)?.status;
          if (old && next[old]) next[old] = Math.max(0, next[old] - 1);
          next[status] = (next[status] || 0) + 1;
          return next;
        });
      }
      setNotice('درخواست به‌روزرسانی شد.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'به‌روزرسانی انجام نشد.');
    } finally {
      setBusyId('');
    }
  };

  const archive = async (item: Inquiry) => {
    if (!window.confirm(`درخواست «${item.trackingCode}» بایگانی شود؟ این درخواست حذف نخواهد شد.`)) return;
    setBusyId(item.id);
    setError('');
    try {
      const response = await fetch(`${BASE_PATH}/api/admin/inquiries`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: item.id }),
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(payload.error || 'بایگانی انجام نشد.');
      setItems((current) => current.map((entry) => entry.id === item.id ? { ...entry, status: 'CLOSED' } : entry));
      setSelected((current) => current?.id === item.id ? { ...current, status: 'CLOSED' } : current);
      setCounts((current) => {
        const updated = { ...current };
        if (item.status !== 'CLOSED') updated[item.status] = Math.max(0, (updated[item.status] || 0) - 1);
        updated.CLOSED = (updated.CLOSED || 0) + (item.status === 'CLOSED' ? 0 : 1);
        return updated;
      });
      setNotice('درخواست بایگانی شد و در فهرست همه درخواست‌ها باقی می‌ماند.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'بایگانی انجام نشد.');
    } finally {
      setBusyId('');
    }
  };

  const total = totalCount;

  const filtered = useMemo(() => items.filter((item) => {
    if (filter !== 'ALL' && item.status !== filter) return false;
    if (!query.trim()) return true;
    const haystack = `${item.trackingCode} ${item.fullName} ${item.phoneNumber} ${item.email || ''} ${item.message}`.toLowerCase();
    return haystack.includes(query.trim().toLowerCase());
  }), [items, filter, query]);

  const open = (item: Inquiry) => {
    setSelected(item);
    setNotes(item.internalNotes || '');
    setNotice('');
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="flex items-center gap-2 font-black text-slate-900"><Inbox size={18} className="text-[#EF3F34]" /> صندوق درخواست‌های استعلام</h2>
          <p className="mt-1 text-xs text-slate-400">همه درخواست‌های ثبت‌شده از فرم‌های وب‌سایت در این بخش نگهداری می‌شوند.</p>
        </div>
        <button type="button" onClick={() => void load()} disabled={loading} className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-bold text-slate-500 hover:bg-slate-50 disabled:opacity-50">
          <RefreshCw size={14} className={loading ? 'animate-spin' : ''} /> به‌روزرسانی
        </button>
      </div>

      {notice && <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800"><Check size={16} />{notice}</div>}
      {error && <div className="rounded-xl border border-[#EF3F34]/20 bg-[#EF3F34]/5 px-4 py-3 text-sm text-[#EF3F34]">{error}</div>}

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
        {[
          { key: 'ALL', label: 'همه درخواست‌ها', value: total },
          ...STATUSES.map((status) => ({ key: status, label: STATUS_META[status].label, value: counts[status] || 0 })),
        ].map((stat) => (
          <button key={stat.key} type="button" onClick={() => setFilter(stat.key)} className={`rounded-2xl border p-4 text-start transition ${filter === stat.key ? 'border-[#EF3F34]/40 bg-[#EF3F34]/5' : 'border-slate-200 bg-white hover:bg-slate-50'}`}>
            <div className="text-xs font-semibold text-slate-500">{stat.label}</div>
            <div className="mt-2 text-2xl font-black text-slate-900">{stat.value}</div>
          </button>
        ))}
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col gap-3 border-b border-slate-100 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-xs text-slate-400">{filtered.length} درخواست نمایش داده می‌شود</div>
          <div className="relative w-full sm:max-w-xs">
            <Search size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="جست‌وجو در نام، تلفن، کد پیگیری…" className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 pr-9 text-sm outline-none focus:border-[#EF3F34] focus:ring-4 focus:ring-[#EF3F34]/10" />
          </div>
        </div>

        {loading ? (
          <div className="grid min-h-64 place-items-center"><LoaderCircle className="h-7 w-7 animate-spin text-[#EF3F34]" /></div>
        ) : filtered.length === 0 ? (
          <div className="grid min-h-64 place-items-center px-5 text-center">
            <div>
              <div className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-2xl bg-slate-100 text-slate-400"><Inbox size={21} /></div>
              <p className="font-bold text-slate-700">درخواستی پیدا نشد</p>
              <p className="mt-1 text-xs text-slate-400">درخواست‌های ارسالی از فرم استعلام اینجا نمایش داده می‌شوند.</p>
            </div>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {filtered.map((item) => {
              const meta = STATUS_META[item.status] || STATUS_META.NEW;
              return (
                <div key={item.id} className="flex flex-col gap-3 px-4 py-4 transition hover:bg-slate-50/80 sm:flex-row sm:items-center sm:px-6">
                  <button type="button" onClick={() => open(item)} className="min-w-0 flex-1 text-start">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold ${meta.className}`}><span className={`h-1.5 w-1.5 rounded-full ${meta.dot}`} />{meta.label}</span>
                      <span className="font-mono text-[11px] text-slate-400" dir="ltr">{item.trackingCode}</span>
                      <span className="text-[11px] text-slate-400">{formatDate(item.submittedAt)}</span>
                    </div>
                    <p className="mt-1.5 truncate text-sm font-bold text-slate-800">{item.fullName}</p>
                    <p className="mt-0.5 truncate text-xs text-slate-400" dir="ltr">{item.phoneNumber}{item.email ? ` · ${item.email}` : ''}</p>
                  </button>
                  <div className="flex items-center gap-2">
                    <select
                      value={item.status}
                      disabled={busyId === item.id}
                      onChange={(e) => void update(item.id, { status: e.target.value })}
                      className="rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-xs font-bold text-slate-600"
                    >
                      {STATUSES.map((status) => <option key={status} value={status}>{STATUS_META[status].label}</option>)}
                    </select>
                    <button type="button" onClick={() => void archive(item)} disabled={busyId === item.id} className="grid h-9 w-9 place-items-center rounded-lg border border-slate-200 text-slate-400 hover:border-[#EF3F34]/30 hover:bg-[#EF3F34]/5 hover:text-[#EF3F34]" aria-label="بایگانی" title="بایگانی؛ حذف نمی‌شود">
                      <Archive size={15} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {selected && (
        <div
          onClick={(e) => { if (e.target === e.currentTarget) setSelected(null); }}
          className="fixed inset-0 z-[110] flex items-start justify-center overflow-y-auto bg-slate-950/55 p-3 backdrop-blur-sm sm:p-6" role="dialog" aria-modal="true"
        >
          <div className="my-auto w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 sm:px-7">
              <div>
                <h2 className="font-black text-slate-900">جزئیات درخواست استعلام</h2>
                <p className="mt-1 font-mono text-[11px] text-slate-400" dir="ltr">{selected.trackingCode}</p>
              </div>
              <button type="button" onClick={() => setSelected(null)} className="grid h-9 w-9 place-items-center rounded-lg text-slate-400 hover:bg-slate-100"><X size={18} /></button>
            </div>
            <div className="max-h-[72vh] space-y-4 overflow-y-auto p-5 sm:p-7">
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl bg-slate-50 p-3.5"><div className="text-[11px] text-slate-400">نام</div><div className="mt-1 text-sm font-bold">{selected.fullName}</div></div>
                <div className="rounded-xl bg-slate-50 p-3.5"><div className="text-[11px] text-slate-400">تلفن</div><a href={`tel:${selected.phoneNumber}`} className="mt-1 inline-flex items-center gap-1.5 text-sm font-bold text-[#EF3F34]" dir="ltr"><Phone size={13} />{selected.phoneNumber}</a></div>
                <div className="rounded-xl bg-slate-50 p-3.5"><div className="text-[11px] text-slate-400">ایمیل</div>{selected.email ? <a href={`mailto:${selected.email}`} className="mt-1 inline-flex items-center gap-1.5 text-sm font-bold text-[#EF3F34]" dir="ltr"><Mail size={13} />{selected.email}</a> : <div className="mt-1 text-sm font-bold">—</div>}</div>
                <div className="rounded-xl bg-slate-50 p-3.5"><div className="text-[11px] text-slate-400">محصول / ساختار</div><div className="mt-1 text-sm font-bold">{selected.serviceSlug || '—'}</div></div>
                <div className="rounded-xl bg-slate-50 p-3.5"><div className="text-[11px] text-slate-400">منبع</div><div className="mt-1 text-sm font-bold">{SOURCE_LABEL[selected.source] || selected.source}</div></div>
                <div className="rounded-xl bg-slate-50 p-3.5"><div className="text-[11px] text-slate-400">تاریخ ثبت</div><div className="mt-1 text-sm font-bold">{formatDate(selected.submittedAt)}</div></div>
              </div>

              <div className="rounded-xl border border-slate-200 p-4">
                <div className="mb-2 text-[11px] font-bold text-slate-400">متن پیام مشتری</div>
                <p className="whitespace-pre-wrap text-sm leading-7 text-slate-700">{selected.message}</p>
              </div>

              {selected.attachments && selected.attachments.length > 0 && (
                <div className="rounded-xl border border-slate-200 p-4">
                  <div className="mb-2 text-[11px] font-bold text-slate-400">فایل‌های ضمیمه</div>
                  <div className="flex flex-wrap gap-2">
                    {selected.attachments.map((attachment) => attachment.media?.publicUrl ? (
                      <a key={attachment.id} href={attachment.media.publicUrl} target="_blank" rel="noreferrer" className="flex max-w-full items-center gap-3 rounded-xl border border-slate-200 p-2.5 text-xs font-bold text-[#EF3F34] hover:border-[#EF3F34]/40">
                        {attachment.media.mimeType?.startsWith('image/') ? (
                          <img src={attachment.media.publicUrl} alt={attachment.media.originalName || 'فایل ضمیمه'} className="h-14 w-16 rounded-lg bg-slate-50 object-contain" />
                        ) : (
                          <span className="grid h-14 w-16 shrink-0 place-items-center rounded-lg bg-slate-50 text-slate-500"><FileText size={20} /></span>
                        )}
                        <span className="min-w-0">
                          <span className="block truncate">{attachment.media.originalName || 'مشاهده فایل'}</span>
                          <span className="mt-1 block text-[10px] font-normal text-slate-400">{attachment.media.mimeType || 'فایل ضمیمه'}</span>
                        </span>
                      </a>
                    ) : null)}
                  </div>
                </div>
              )}

              <div className="rounded-xl border border-slate-200 p-4">
                <div className="mb-2 text-[11px] font-bold text-slate-400">وضعیت درخواست</div>
                <div className="flex flex-wrap gap-2">
                  {STATUSES.map((status) => (
                    <button key={status} type="button" onClick={() => void update(selected.id, { status })} disabled={busyId === selected.id} className={`rounded-lg px-3 py-2 text-xs font-bold transition ${selected.status === status ? 'bg-[#EF3F34] text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
                      {STATUS_META[status].label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-[11px] font-bold text-slate-400">یادداشت داخلی</label>
                <textarea rows={4} value={notes} onChange={(e) => setNotes(e.target.value)} className="w-full resize-y rounded-xl border border-slate-200 px-4 py-3 text-sm leading-7 outline-none focus:border-[#EF3F34] focus:ring-4 focus:ring-[#EF3F34]/10" />
                <button type="button" onClick={async () => { await update(selected.id, { internalNotes: notes }); setSelected(null); }} disabled={busyId === selected.id} className="inline-flex items-center gap-2 rounded-xl bg-[#EF3F34] px-4 py-2.5 text-xs font-bold text-white disabled:opacity-60">
                  {busyId === selected.id ? <LoaderCircle size={14} className="animate-spin" /> : <Check size={14} />} ذخیره یادداشت و بسته شدن
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
