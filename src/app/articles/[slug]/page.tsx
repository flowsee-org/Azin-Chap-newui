'use client';

import React from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft, ArrowRight, CalendarDays, Clock3 } from 'lucide-react';
import { useSite } from '@/context/SiteContext';
import { PageHero } from '@/components/layout/PageHero';
import { withBasePath } from '@/lib/assets';


function sanitizeArticleHtml(input: string): string {
  let html = String(input || '').trim()
    .replace(/&lt;/gi, '<').replace(/&gt;/gi, '>').replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'").replace(/&nbsp;/gi, ' ').replace(/&amp;/gi, '&');
  html = html.replace(/<(script|style|iframe|object|embed)\\b[^>]*>[\\s\\S]*?<\\/\\1\\s*>/gi, '');
  // Remove pasted inline formatting and accidental links from legacy article content.
  html = html.replace(/<\\/?(span|a|b|strong|i|em|u)\\b[^>]*>/gi, '');
  html = html.replace(/<ul>\\s*<li>([\\s\\S]*?)<\\/li>\\s*<\\/ul>/gi, '$1');
  const allowed = new Set(['p', 'br', 'h2', 'h3', 'ul', 'ol', 'li', 'blockquote']);
  return html.replace(/<\\/?([a-z0-9]+)\\b[^>]*>/gi, (tag, rawName: string) => {
    const name = rawName.toLowerCase();
    if (!allowed.has(name)) return '';
    return tag.startsWith('</') ? '</' + name + '>' : name === 'br' ? '<br />' : '<' + name + '>';
  });
}
export default function ArticleDetailPage() {
  const params = useParams<{ slug: string }>();
  const { lang, dir, t, buttonUrl } = useSite();
  const article = t.blog.items.find((item) => (((item as any).slug || item.id) === params.slug) || item.id === params.slug);

  if (!article) {
    return <section className="section-space shell text-center"><h1 className="text-2xl font-black">{lang === 'fa' ? 'مقاله پیدا نشد' : 'Article not found'}</h1><Link href={buttonUrl("articleBack", "/articles/")} className="mt-6 inline-flex items-center gap-2 text-[var(--accent)]">{lang === 'fa' ? 'بازگشت به مقالات' : 'Back to articles'}</Link></section>;
  }

  const image = article.image || '';
  return (
    <>
      <PageHero
        image={t.blog.heroImage}
        eyebrow={article.category || t.blog.eyebrow}
        title={article.title}
        subtitle={article.excerpt}
        breadcrumbs={[
          { label: lang === 'fa' ? 'صفحه اصلی' : 'Home', href: '/' },
          { label: lang === 'fa' ? 'مقالات' : 'Articles', href: '/articles/' },
          { label: article.title },
        ]}
      />
      <section className="section-space bg-[var(--bg-main)]">
        <article className="shell max-w-4xl space-y-8">
          {image && <div className="overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-white"><img src={withBasePath(image)} alt={article.title} className="w-full max-h-[560px] object-cover" /></div>}
          <div className="flex flex-wrap items-center gap-4 text-xs text-[var(--text-muted)]">
            <span className="inline-flex items-center gap-2"><CalendarDays className="h-4 w-4 text-[var(--accent)]" />{article.date || ''}</span>
            {article.readTime && <span className="inline-flex items-center gap-2"><Clock3 className="h-4 w-4 text-[var(--accent)]" />{article.readTime}</span>}
          </div>
          <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-10">
            <div className="article-rich-content text-sm sm:text-base leading-9 text-justify text-[var(--text-muted)]" dangerouslySetInnerHTML={{ __html: sanitizeArticleHtml(article.content || '') }} />
          </div>
          <div className="flex justify-start">
            <Link href="/articles/" className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-3 text-sm font-bold">{dir === 'rtl' ? <ArrowRight className="h-4 w-4" /> : <ArrowLeft className="h-4 w-4" />}{lang === 'fa' ? 'بازگشت به مقالات' : 'Back to articles'}</Link>
          </div>
        </article>
      </section>
    </>
  );
}
