'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft, ArrowRight, CalendarDays, Clock3 } from 'lucide-react';
import { useSite } from '@/context/SiteContext';
import { PageHero } from '@/components/layout/PageHero';
import { BASE_PATH, withBasePath } from '@/lib/assets';
import { sanitizeArticleHtml } from '@/lib/article-html';


export default function ArticleDetailPage() {
  const params = useParams<{ slug: string }>();
  const { lang, dir, t, buttonUrl } = useSite();
  const [databaseArticle, setDatabaseArticle] = useState<any | null>(null);
  const [articleResolved, setArticleResolved] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setDatabaseArticle(null);
    setArticleResolved(false);
    const load = async () => {
      try {
        const response = await fetch(`${BASE_PATH}/api/public/articles/${encodeURIComponent(params.slug)}?locale=${lang}`, { cache: 'no-store' });
        if (response.ok) {
          const payload = await response.json();
          if (!cancelled) setDatabaseArticle(payload.item || null);
        }
      } catch {
        // Keep the legacy JSON-backed article available as a fallback.
      } finally {
        if (!cancelled) setArticleResolved(true);
      }
    };
    void load();
    return () => { cancelled = true; };
  }, [params.slug, lang]);

  useEffect(() => {
    if (!databaseArticle) return;
    const previousTitle = document.title;
    let descriptionTag = document.querySelector('meta[name="description"]') as HTMLMetaElement | null;
    const createdDescriptionTag = !descriptionTag;
    if (!descriptionTag) {
      descriptionTag = document.createElement('meta');
      descriptionTag.name = 'description';
      document.head.appendChild(descriptionTag);
    }
    const previousDescription = descriptionTag.content;
    document.title = databaseArticle.metaTitle || databaseArticle.title || previousTitle;
    descriptionTag.content = databaseArticle.metaDescription || databaseArticle.excerpt || '';
    return () => {
      document.title = previousTitle;
      if (descriptionTag) {
        if (createdDescriptionTag) descriptionTag.remove();
        else descriptionTag.content = previousDescription;
      }
    };
  }, [databaseArticle]);

  const legacyArticle = t.blog.items.find((item) => (((item as any).slug || item.id) === params.slug) || item.id === params.slug);
  const article = databaseArticle || legacyArticle;

  if (!article && !articleResolved) {
    return <section className="section-space shell grid min-h-64 place-items-center"><span className="text-sm text-[var(--text-muted)]">{lang === 'fa' ? 'در حال دریافت مقاله...' : 'Loading article...'}</span></section>;
  }
  if (!article) {
    return <section className="section-space shell text-center"><h1 className="text-2xl font-black">{lang === 'fa' ? 'مقاله پیدا نشد' : 'Article not found'}</h1><Link href={buttonUrl("articleBack", "/articles/")} className="mt-6 inline-flex items-center gap-2 text-[var(--accent)]">{lang === 'fa' ? 'بازگشت به مقالات' : 'Back to articles'}</Link></section>;
  }

  const image = (article as any).image || (article as any).coverImage || '';
  const articleDate = (article as any).date || ((article as any).publishedAt ? new Date((article as any).publishedAt).toLocaleDateString(lang === 'fa' ? 'fa-IR' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric' }) : '');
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
            <span className="inline-flex items-center gap-2"><CalendarDays className="h-4 w-4 text-[var(--accent)]" />{articleDate}</span>
            {article.readTime && <span className="inline-flex items-center gap-2"><Clock3 className="h-4 w-4 text-[var(--accent)]" />{article.readTime}</span>}
            {(article as any).author && <span>{lang === 'fa' ? 'نویسنده:' : 'By:'} {(article as any).author}</span>}
          </div>
          <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-10">
            <div className="article-rich-content text-sm sm:text-base leading-9 text-justify text-[var(--text-muted)]" dangerouslySetInnerHTML={{ __html: sanitizeArticleHtml(article.content || '') }} />
          </div>
          {Array.isArray((article as any).tags) && (article as any).tags.length > 0 && <div className="flex flex-wrap gap-2">{(article as any).tags.map((tag: string) => <span key={tag} className="rounded-full bg-[var(--bg-ash)] px-3 py-1 text-xs text-[var(--text-muted)]">{tag}</span>)}</div>}
          <div className="flex justify-start">
            <Link href="/articles/" className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-3 text-sm font-bold">{dir === 'rtl' ? <ArrowRight className="h-4 w-4" /> : <ArrowLeft className="h-4 w-4" />}{lang === 'fa' ? 'بازگشت به مقالات' : 'Back to articles'}</Link>
          </div>
        </article>
      </section>
    </>
  );
}
