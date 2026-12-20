'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ArrowUpLeft, ArrowUpRight, Building2, Layers, PackageCheck } from 'lucide-react';
import { useSite } from '@/context/SiteContext';
import { PageHero } from '@/components/layout/PageHero';
import { PartnerLogosMarquee } from '@/components/shared/PartnerLogosMarquee';

function sanitizeRichHtml(value: string): string {
  return value
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/<(iframe|object|embed|form)\b[^>]*>[\s\S]*?<\/\1>/gi, '')
    .replace(/\s(on\w+|srcdoc)\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/(href|src)\s*=\s*("|')\s*javascript:[\s\S]*?\2/gi, '$1="#"');
}

export function PortfolioDetailClient({ slug }: { slug: string }) {
 const {lang,dir,t,openQuote}=useSite(); const isRtl=dir==='rtl';
 const project=t.projects.items.find(item=>item.slug===slug)??t.projects.items[0];
 const related=t.projects.items.filter(item=>item.slug!==project.slug).slice(0,3);
 const images=Array.from(new Set([project.image,...(project.gallery||[])].filter((src):src is string=>Boolean(src))));
 const [activeImage,setActiveImage]=useState(images[0]||project.image);
 return <section className="min-h-[70vh] bg-[var(--bg-main)] py-8 sm:py-12 lg:py-16"><div className="shell">
 <div className="mb-6 flex items-center justify-between gap-3">
 <Link href="/portfolio/" className="inline-flex items-center gap-2 text-sm font-bold text-[var(--text-muted)] hover:text-[var(--accent)]">{isRtl?<ArrowRight className="h-4 w-4"/>:<ArrowLeft className="h-4 w-4"/>}{lang==='fa'?'بازگشت به نمونه‌کارها':'Back to portfolio'}</Link>
 <button type="button" onClick={()=>openQuote(project.title)} className="inline-flex min-h-10 items-center gap-2 rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-bold text-white">{t.quoteCta}{isRtl?<ArrowUpLeft className="h-4 w-4"/>:<ArrowUpRight className="h-4 w-4"/>}</button></div>
 <div dir={dir} className="grid grid-cols-1 gap-5 lg:grid-cols-[76px_minmax(0,1.2fr)_minmax(340px,0.95fr)] lg:items-start lg:gap-5">
 <div className="order-2 flex gap-3 overflow-x-auto pb-1 lg:order-1 lg:flex-col lg:overflow-visible">{images.map((src,index)=><button key={src+index} type="button" onClick={()=>setActiveImage(src)} aria-label={lang==='fa'?`نمایش تصویر ${index+1}`:`Show image ${index+1}`} className={`h-16 w-16 shrink-0 overflow-hidden rounded-xl border-2 bg-white p-1 sm:h-[76px] sm:w-[76px] ${activeImage===src?'border-[var(--accent)] shadow-md':'border-[var(--border-subtle)] opacity-75 hover:opacity-100'}`}><img src={src} alt={project.title} className="h-full w-full object-contain" loading="lazy"/></button>)}</div>
 <div className="order-1 min-w-0 space-y-4 lg:order-2"><div className="flex aspect-square max-h-[620px] items-center justify-center overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-white p-5 sm:p-8"><img src={activeImage||project.image} alt={project.title} className="h-full w-full object-contain" decoding="async"/></div>
 {project.videos?.filter(Boolean).length?<div className="grid gap-3 sm:grid-cols-2">{project.videos.filter(Boolean).map((src,index)=><div key={src+index} className="aspect-video overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-black"><video src={src} controls playsInline className="h-full w-full"/></div>)}</div>:null}</div>
 <article className="order-3 min-w-0 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-sm sm:p-7 lg:p-8">
 <div className="space-y-4"><div className="flex items-start gap-2 text-xs font-bold text-[var(--accent)]"><PackageCheck className="mt-0.5 h-4 w-4 shrink-0"/><span>{project.category}</span></div>
 <h1 className="break-words text-xl font-black leading-[1.8] text-[var(--text-primary)] sm:text-2xl">{project.title}</h1>{project.summary&&<p className="break-words text-sm leading-8 text-[var(--text-muted)]">{project.summary}</p>}</div>
 <div className="mt-6 space-y-4 border-t border-[var(--border-subtle)] pt-5"><h2 className="flex items-center gap-2 text-sm font-black"><Layers className="h-4 w-4 text-[var(--accent)]"/>{lang==='fa'?'مشخصات فنی':'Technical details'}</h2>
 <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
 {[[t.projects.materialLabel,project.material],[t.projects.clientLabel,project.client],[lang==='fa'?'دسته‌بندی':'Category',project.category],[lang==='fa'?'شناسه پروژه':'Project reference',project.id]].map(([label,value],i)=><div key={i} className="min-w-0 rounded-xl border border-[var(--border-subtle)] p-3"><div className="mb-1 text-[11px] text-[var(--text-muted)]">{label}</div><div className="break-words text-sm font-bold" dir="auto">{value||'—'}</div></div>)}
 </div></div>
 {project.content&&<div className="rich-content mt-6 min-w-0 break-words border-t border-[var(--border-subtle)] pt-5 text-sm leading-8 text-[var(--text-muted)]" dangerouslySetInnerHTML={{__html:sanitizeRichHtml(project.content)}}/>}
 <div className="mt-6 flex items-center gap-2 border-t border-[var(--border-subtle)] pt-5 text-xs text-[var(--text-muted)]"><Building2 className="h-4 w-4 shrink-0"/><span>{lang==='fa'?'نمونه‌کارهای اجرایی آذین چاپ البرز':'Azin Chap Alborz project portfolio'}</span></div></article></div>
 {related.length>0&&<div className="mt-14 space-y-6"><h2 className="text-xl font-black">{lang==='fa'?'نمونه‌کارهای مرتبط':'Related projects'}</h2><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{related.map(item=><Link key={item.slug} href={`/portfolio/${item.slug}/`} className="group overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] transition hover:-translate-y-1 hover:shadow-lg"><div className="aspect-[4/3] bg-white p-4"><img src={item.image} alt={item.title} className="h-full w-full object-contain transition-transform group-hover:scale-105" loading="lazy"/></div><div className="space-y-2 p-5"><div className="text-xs font-bold text-[var(--accent)]">{item.category}</div><h3 className="font-extrabold">{item.title}</h3><p className="line-clamp-2 text-xs leading-6 text-[var(--text-muted)]">{item.summary}</p></div></Link>)}</div></div>}</div></section>;
}
