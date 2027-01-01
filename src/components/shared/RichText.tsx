import React from 'react';
import { sanitizeArticleHtml } from '@/lib/article-html';
import { BidiText } from '@/components/shared/BidiText';

const HTML_TAG_PATTERN = /<\/?[a-z][\w-]*(\s[^>]*)?>/i;

export function hasRichTextMarkup(value?: string | null): boolean {
  return typeof value === 'string' && HTML_TAG_PATTERN.test(value);
}

/**
 * Renders CMS copy that may be either legacy plain text or HTML produced by
 * the admin rich-text editor. HTML is always sanitized before insertion.
 */
export function RichText({
  value,
  className = '',
  dir,
}: {
  value?: string | null;
  className?: string;
  dir?: 'rtl' | 'ltr';
}) {
  const text = typeof value === 'string' ? value : '';
  if (!text.trim()) return null;

  if (!hasRichTextMarkup(text)) {
    return (
      <div
        dir={dir}
        className={`whitespace-pre-line ${className}`.trim()}
      >
        <BidiText text={text} />
      </div>
    );
  }

  return (
    <div dir={dir} className={className || undefined}>
      <div
        className="rich-content rich-content--inherit"
        dangerouslySetInnerHTML={{ __html: sanitizeArticleHtml(text) }}
      />
    </div>
  );
}
