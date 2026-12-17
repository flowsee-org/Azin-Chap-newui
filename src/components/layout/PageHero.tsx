'use client';
import React, { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useSite } from '@/context/SiteContext';
import { withBasePath } from '@/lib/assets';
export interface BreadcrumbItem { label: string; href?: string; }
export interface PageHeroProps { eyebrow: string; title: string; subtitle: string; breadcrumbs: BreadcrumbItem[]; action?: React.ReactNode; image?: string; }
export function PageHero({ eyebrow, title, subtitle, image }: PageHeroProps) {
 const { t, siteContentReady } = useSite(); const pathname = usePathname() || '';
 const section = pathname.startsWith('/about') ? t.about : pathname.startsWith('/capabilities') ? t.capabilities : pathname.startsWith('/products') ? t.products : pathname.startsWith('/portfolio') ? t.projects : pathname.startsWith('/articles') ? t.blog : pathname.startsWith('/certifications') ? t.certificates : pathname.startsWith('/contact') ? t.contact : null;
 const heroImages = section && 'heroImages' in section && Array.isArray(section.heroImages) ? section.heroImages.filter((v): v is string => typeof v === 'string' && !!v.trim()) : [];
 const primaryImage = image || (section && 'heroImage' in section ? section.heroImage : '') || t.hero.image || '/images/machine-heliostar.jpg';
 const sources = Array.from(new Set([primaryImage, ...heroImages].filter((src): src is string => typeof src === 'string' && !!src.trim())));
 const [active,setActive] = useState(0); const touchStartX = useRef<number | null>(null);
 useEffect(() => { setActive(0); }, [sources.join('|')]);
 const move = (n:number) => setActive(v => (v+n+sources.length)%sources.length); const onTouchStart = (event: React.TouchEvent<HTMLElement>) => { touchStartX.current = event.changedTouches[0]?.clientX ?? null; }; const onTouchEnd = (event: React.TouchEvent<HTMLElement>) => { if (touchStartX.current === null) return; const delta = event.changedTouches[0].clientX - touchStartX.current; touchStartX.current = null; if (Math.abs(delta) < 40 || sources.length < 2) return; move(delta < 0 ? 1 : -1); };
 return <section onTouchStart={onTouchStart} onTouchEnd={onTouchEnd} className="relative isolate min-h-[520px] lg:min-h-[600px] overflow-hidden flex items-center touch-pan-y">
 {sources.map((src,i) => <img key={src+i} src={withBasePath(src)} alt="" aria-hidden="true" className={'absolute inset-0 -z-20 h-full w-full object-cover object-center transition-opacity duration-700 '+(siteContentReady && i===active?'opacity-100':'opacity-0')} />)}
 {sources.length>1 && <><div className="hidden md:block"><button type="button" onClick={()=>move(1)} aria-label="Next hero image" className="absolute z-20 right-4 top-1/2 -translate-y-1/2 grid h-10 w-10 place-items-center rounded-full border border-white/40 bg-black/35 text-white"><ChevronRight className="h-5 w-5" /></button><button type="button" onClick={()=>move(-1)} aria-label="Previous hero image" className="absolute z-20 left-4 top-1/2 -translate-y-1/2 grid h-10 w-10 place-items-center rounded-full border border-white/40 bg-black/35 text-white"><ChevronLeft className="h-5 w-5" /></button><div className="absolute z-20 bottom-5 inset-x-0 flex justify-center gap-2">{sources.map((_,i)=><button key={i} type="button" onClick={()=>setActive(i)} aria-label={'Go to hero image '+(i+1)} className={'h-2 rounded-full '+(i===active?'w-7 bg-white':'w-2 bg-white/55')} />)}</div></div></>}
 <div className="shell relative z-10 w-full py-14 lg:py-20"><div className="mx-auto max-w-4xl rounded-2xl border border-white/25 bg-black/60 px-6 py-8 text-center text-white shadow-2xl backdrop-blur-md sm:px-10 sm:py-10"><div className="space-y-5">{eyebrow && !pathname.startsWith('/about') && <p className="text-[11px] sm:text-xs font-bold tracking-[.14em] text-white/75">{eyebrow}</p>}<h1 className="text-2xl sm:text-3xl lg:text-[34px] font-black tracking-tight leading-[1.4]">{title}</h1><p className="mx-auto max-w-3xl text-sm sm:text-lg leading-8 text-white/90">{subtitle}</p></div></div></div></section>;
}
