'use client';

import { FormEvent, useEffect, useState } from 'react';
import { ArrowRight, Key as KeyRound, RefreshCircle as LoaderCircle, ShieldTick as ShieldCheck } from 'iconsax-react';
import { BASE_PATH } from '@/lib/assets';

type AdminUser = { name: string; email: string };

export default function AdminAccountSettingsPage() {
  const [user, setUser] = useState<AdminUser | null>(null);
  const [checking, setChecking] = useState(true);
  const [email, setEmail] = useState('');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  useEffect(() => {
    fetch(`${BASE_PATH}/api/admin/session`)
      .then(async (response) => {
        const data = await response.json();
        if (!response.ok || !data.authenticated) {
          window.location.replace(`${BASE_PATH}/admin`);
          return;
        }
        setUser(data.user);
        setEmail(data.user.email);
      })
      .catch(() => window.location.replace(`${BASE_PATH}/admin`))
      .finally(() => setChecking(false));
  }, []);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setError('');
    setNotice('');
    if (newPassword && newPassword !== confirmPassword) {
      setError('تکرار رمز عبور جدید مطابقت ندارد.');
      return;
    }
    setSaving(true);
    try {
      const response = await fetch(`${BASE_PATH}/api/admin/account`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, currentPassword, newPassword }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || 'ذخیره تغییرات ناموفق بود.');
      setNotice('اطلاعات حساب به‌روزرسانی شد. برای امنیت، دوباره وارد شوید.');
      window.setTimeout(() => window.location.replace(`${BASE_PATH}/admin`), 1200);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'ذخیره تغییرات ناموفق بود.');
    } finally {
      setSaving(false);
    }
  };

  if (checking) return <main className="grid min-h-screen place-items-center bg-[#f7f8fa]"><LoaderCircle className="h-8 w-8 animate-spin text-[#EF3F34]" /></main>;

  return (
    <main dir="rtl" className="min-h-screen bg-[#f7f8fa] px-4 py-10 text-slate-900 sm:px-7">
      <div className="mx-auto max-w-3xl">
        <a href={`${BASE_PATH}/admin`} className="mb-7 inline-flex items-center gap-2 text-sm font-bold text-slate-600 transition hover:text-[#EF3F34]"><ArrowRight size={17} /> بازگشت به پنل مدیریت</a>
        <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-100 bg-slate-50/80 p-6 sm:p-8">
            <div className="mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-[#EF3F34]/[0.080] text-[#EF3F34]"><ShieldCheck size={23} /></div>
            <h1 className="text-2xl font-black">تنظیمات حساب مدیر</h1>
            <p className="mt-2 text-sm leading-7 text-slate-500">ایمیل ورود و رمز عبور حساب مدیریت را تغییر دهید. برای تأیید تغییرات، رمز عبور فعلی لازم است.</p>
          </div>
          <form onSubmit={submit} className="space-y-5 p-6 sm:p-8">
            {user && <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600">حساب فعلی: <span dir="ltr" className="font-semibold">{user.email}</span></div>}
            <label className="block space-y-2"><span className="text-sm font-bold text-slate-700">ایمیل جدید</span><input type="email" required autoComplete="email" dir="ltr" value={email} onChange={(event) => setEmail(event.target.value)} className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-[#EF3F34] focus:ring-4 focus:ring-[#EF3F34]/10" /></label>
            <div className="border-t border-slate-100 pt-5"><h2 className="mb-4 flex items-center gap-2 font-black"><KeyRound size={17} /> تغییر رمز عبور</h2><div className="grid gap-4 sm:grid-cols-2">
              <label className="block space-y-2"><span className="text-sm font-bold text-slate-700">رمز عبور جدید</span><input type="password" autoComplete="new-password" minLength={12} value={newPassword} onChange={(event) => setNewPassword(event.target.value)} placeholder="حداقل ۱۲ کاراکتر؛ خالی بگذارید تا تغییر نکند" dir="ltr" className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-[#EF3F34] focus:ring-4 focus:ring-[#EF3F34]/10" /></label>
              <label className="block space-y-2"><span className="text-sm font-bold text-slate-700">تکرار رمز عبور جدید</span><input type="password" autoComplete="new-password" minLength={12} value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} placeholder="تکرار رمز جدید" dir="ltr" className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-[#EF3F34] focus:ring-4 focus:ring-[#EF3F34]/10" /></label>
            </div></div>
            <label className="block space-y-2 border-t border-slate-100 pt-5"><span className="text-sm font-bold text-slate-700">رمز عبور فعلی (برای تأیید تغییرات)</span><input type="password" required autoComplete="current-password" value={currentPassword} onChange={(event) => setCurrentPassword(event.target.value)} dir="ltr" className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-[#EF3F34] focus:ring-4 focus:ring-[#EF3F34]/10" /></label>
            {error && <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
            {notice && <p role="status" className="rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{notice}</p>}
            <div className="rounded-xl bg-amber-50 px-4 py-3 text-xs leading-6 text-amber-800">پس از ذخیره، همه نشست‌های فعال باطل می‌شوند و باید با اطلاعات جدید دوباره وارد شوید.</div>
            <button disabled={saving} className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#EF3F34] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#d22f26] disabled:opacity-60">{saving ? <LoaderCircle size={17} className="animate-spin" /> : <ShieldCheck size={17} />}{saving ? 'در حال ذخیره...' : 'ذخیره اطلاعات حساب'}</button>
          </form>
        </section>
      </div>
    </main>
  );
}
