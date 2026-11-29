'use client';

import React, { useEffect, useState } from 'react';
import { ArrowUpLeft, ArrowUpRight, FileText, Search, X } from 'lucide-react';
import { useSite } from '@/context/SiteContext';
import { type BlogItem, siteData } from '@/data/siteData';
import { PageHero } from '@/components/layout/PageHero';

export default function ArticlesPage() {
  const { lang, dir } = useSite();
  const t = siteData[lang];
  const isRtl = dir === 'rtl';

  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedArticle, setSelectedArticle] = useState<BlogItem | null>(null);

  useEffect(() => {
    setSelectedCategory('ALL');
    setSearchQuery('');
  }, [lang]);

  useEffect(() => {
    if (!selectedArticle) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedArticle(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedArticle]);

  const categories = Array.from(new Set(t.blog.items.map((b) => b.category)));
  const q = searchQuery.trim().toLowerCase();

  const filtered = t.blog.items.filter((post) => {
    const matchesCat = selectedCategory === 'ALL' || post.category === selectedCategory;
    const matchesQuery =
      !q ||
      post.title.toLowerCase().includes(q) ||
      post.excerpt.toLowerCase().includes(q) ||
      post.content.toLowerCase().includes(q) ||
      post.category.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  return (
    <>
      <PageHero
        eyebrow={t.blog.eyebrow}
        title={lang === 'fa' ? 'مقالات تخصصی و اخبار صنعت بسته‌بندی' : 'Technical Articles & Packaging News'}
        subtitle={t.blog.subtitle}
        breadcrumbs={[
          { label: lang === 'fa' ? 'صفحه اصلی' : 'Home', href: '/' },
          { label: lang === 'fa' ? 'مقالات و اخبار' : 'Articles & News' },
        ]}
      />

      <section className="section-space bg-[var(--bg-main)]">
        <div className="shell space-y-10">
          {/* Search & Category Filter */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSelectedCategory('ALL')}
                className={`px-4 py-2.5 rounded-full text-xs font-bold transition min-h-[40px] ${
                  selectedCategory === 'ALL'
                    ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                    : 'bg-[var(--bg-ash)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                {t.blog.allCategoriesLabel}
              </button>
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2.5 rounded-full text-xs font-bold transition min-h-[40px] ${
                    selectedCategory === cat
                      ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                      : 'bg-[var(--bg-ash)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-80">
              <Search className="w-4 h-4 text-[var(--text-muted)] absolute top-1/2 -translate-y-1/2 start-4 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.blog.searchPlaceholder}
                aria-label={t.blog.searchPlaceholder}
                className="w-full rounded-full bg-[var(--bg-ash)] ps-10 pe-4 py-3 text-xs sm:text-sm outline-none focus:ring-2 focus:ring-[var(--accent)] transition"
              />
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-3xl bg-[var(--bg-ash)] p-10 text-center space-y-4">
              <p className="text-sm text-[var(--text-muted)]">{t.blog.emptySearch}</p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('ALL');
                  setSearchQuery('');
                }}
                className="px-5 py-2.5 rounded-full text-xs font-bold bg-[var(--accent)] text-[var(--accent-ink)]"
              >
                {t.blog.allCategoriesLabel}
              </button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7 items-stretch">
              {filtered.map((post) => (
                <article
                  key={post.id}
                  onClick={() => setSelectedArticle(post)}
                  className="reveal-card group cursor-pointer rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] overflow-hidden flex flex-col justify-between h-full shadow-[0_8px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_18px_45px_rgba(171,5,45,0.08)] hover:border-[var(--accent)]/40 hover:-translate-y-1 transition-all duration-300"
                >
                  <div>
                    <div className="h-60 overflow-hidden">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                    <div className="p-7 space-y-3">
                      <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
                        <span className="font-bold text-[var(--accent)]">{post.category}</span>
                        <span>{post.readTime}</span>
                      </div>
                      <h2 className="text-xl font-extrabold leading-snug group-hover:text-[var(--accent)] transition-colors">
                        {post.title}
                      </h2>
                      <p className="text-sm text-[var(--text-muted)] leading-7">{post.excerpt}</p>
                    </div>
                  </div>
                  <div className="px-7 pb-6 pt-2 flex items-center justify-between text-xs font-bold">
                    <span className="text-[var(--text-muted)] font-normal">{post.date}</span>
                    <span className="inline-flex items-center gap-1 text-[var(--accent)]">
                      {t.blog.readMore}
                      {isRtl ? (
                        <ArrowUpLeft className="w-3.5 h-3.5" />
                      ) : (
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      )}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Article Reader Modal */}
      {selectedArticle && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedArticle(null);
          }}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            role="dialog"
            aria-modal="true"
            className="bg-[var(--bg-surface)] text-[var(--text-primary)] rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl relative max-h-[90vh] overflow-y-auto"
          >
            <button
              type="button"
              onClick={() => setSelectedArticle(null)}
              aria-label={t.modal.close}
              className="p-2.5 rounded-full bg-white/90 text-neutral-900 shadow absolute top-4 end-4 z-10"
            >
              <X className="w-4 h-4" />
            </button>
            <img
              src={selectedArticle.image}
              alt={selectedArticle.title}
              className="w-full h-72 sm:h-96 object-cover"
            />
            <div className="p-7 sm:p-8 space-y-4">
              <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--text-muted)]">
                <FileText className="w-4 h-4 text-[var(--accent)]" />
                <span className="font-bold text-[var(--accent)]">{selectedArticle.category}</span>
                <span>•</span>
                <span>{selectedArticle.date}</span>
                <span>•</span>
                <span>{selectedArticle.readTime}</span>
              </div>
              <h3 className="text-2xl font-black leading-snug">{selectedArticle.title}</h3>
              <p className="text-sm text-[var(--text-muted)] leading-8">
                {selectedArticle.content}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
