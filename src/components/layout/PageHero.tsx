'use client';
import React, { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { useSite } from '@/context/SiteContext';
import { withBasePath } from '@/lib/assets';
import { ChevronLeft, ChevronRight } from 'lucide-react';
export interface BreadcrumbItem { label: string; href?: string; }
export interface PageHeroProps { eyebrow: string; title: string; subtitle: string; breadcrumbs: BreadcrumbItem[]; action?: React.ReactNode; image?: string; }
export function PageHero({ title, subtitle, image }: PageHeroProps) {
 const { t, siteContentReady } = useSite(); const pathname = usePathname() || '';
 const section = pathname.startsWith('/about') ? t.about : pathname.startsWith('/capabilities') ? t.capabilities : pathname.startsWith('/products') ? t.products : pathname.startsWith('/portfolio') ? t.projects : pathname.startsWith('/articles') ? t.blog : pathname.startsWith('/certifications') ? t.certificates : pathname.startsWith('/contact') ? t.contact : null;
 const heroImages = section && 'heroImages' in section && Array.isArray(section.heroImages) ? section.heroImages.filter((v): v is string => typeof v === 'string' && !!v.trim()) : [];
 const primaryImage = image || (section && 'heroImage' in section ? section.heroImage : '') || t.hero.image || '/images/machine-heliostar.jpg';
 const sources = Array.from(new Set([primaryImage, ...heroImages].filter((src): src is string => typeof src === 'string' && !!src.trim())));
 const [active,setActive] = useState(0); const touchStartX = useRef<number | null>(null);
 useEffect(() => { setActive(0); }, [sources.join('|')]);
 const move = (n:number) => setActive(v => (v+n+sources.length)%sources.length); const onTouchStart = (event: React.TouchEvent<HTMLElement>) => { touchStartX.current = event.changedTouches[0]?.clientX ?? null; }; const onTouchEnd = (event: React.TouchEvent<HTMLElement>) => { if (touchStartX.current === null) return; const delta = event.changedTouches[0].clientX - touchStartX.current; touchStartX.current = null; if (Math.abs(delta) < 40 || sources.length < 2) return; move(delta < 0 ? 1 : -1); };
 return <section onTouchStart={onTouchStart} onTouchEnd={onTouchEnd} className="relative isolate min-h-[520px] lg:min-h-[600px] overflow-hidden flex items-center touch-pan-y">
 {sources.map((src,i) => <img key={src+i} src={withBasePath(src)} alt={title || "Azin Chap Alborz"} className={'absolute inset-0 -z-20 h-full w-full object-cover object-center transition-opacity duration-700 '+(siteContentReady && i===active?'opacity-100':'opacity-0')} />)}
 {sources.length > 1 && <div className="absolute inset-x-0 top-1/2 z-20 hidden -translate-y-1/2 items-center justify-between px-5 md:flex">
   <button type="button" onClick={() => move(1)} aria-label="Next hero image" className="grid h-11 w-11 place-items-center rounded-full border border-white/50 bg-black/25 text-white backdrop-blur-sm transition hover:bg-black/45"><ChevronRight className="h-6 w-6" /></button>
   <button type="button" onClick={() => move(-1)} aria-label="Previous hero image" className="grid h-11 w-11 place-items-center rounded-full border border-white/50 bg-black/25 text-white backdrop-blur-sm transition hover:bg-black/45"><ChevronLeft className="h-6 w-6" /></button>
 </div>}
 {sources.length > 1 && <div className="absolute bottom-5 left-1/2 z-20 hidden -translate-x-1/2 items-center gap-2 md:flex">{sources.map((_,i)=><button key={i} type="button" onClick={()=>setActive(i)} aria-label={`Show hero image ${i+1}`} className={`h-2 rounded-full transition-all ${i===active?'w-7 bg-white':'w-2 bg-white/60 hover:bg-white'}`} />)}</div>}
 <div className="shell relative z-10 w-full py-14 lg:py-20"><div className="mx-auto w-[calc(100%-1rem)] max-w-3xl translate-y-6 rounded-2xl border border-white/35 bg-white/[0.12] px-4 py-5 text-center text-black shadow-[0_8px_32px_rgba(0,0,0,0.10)] backdrop-blur-md sm:px-8 sm:py-8"><div className="space-y-3 sm:space-y-5"><h1 className="text-lg sm:text-3xl lg:text-[34px] font-black tracking-tight leading-[1.45]">{title}</h1><p className="mx-auto max-w-3xl text-xs sm:text-lg leading-7 sm:leading-8 text-black/90">{subtitle}</p></div></div></div></section>;
}
