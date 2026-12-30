import { sanitizeArticleHtml } from '@/lib/article-html';

export type ArticleTocItem = {
  id: string;
  text: string;
  level: 2 | 3 | 4;
};

function stripTags(html: string): string {
  return html
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Sanitize article HTML and give every h2/h3/h4 a stable anchor id, returning
 * the processed body alongside the table-of-contents entries used in the
 * article sidebar.
 */
export function prepareArticleBody(raw: string): { html: string; toc: ArticleTocItem[] } {
  const sanitized = sanitizeArticleHtml(raw);
  const toc: ArticleTocItem[] = [];

  const html = sanitized.replace(
    /<h([234])([^>]*)>([\s\S]*?)<\/h\1>/gi,
    (match, rawLevel: string, attributes: string, inner: string) => {
      const text = stripTags(inner);
      if (!text) return match;
      const level = Number(rawLevel) as 2 | 3 | 4;
      const id = `article-section-${toc.length + 1}`;
      toc.push({ id, text, level });
      const cleanAttributes = attributes.replace(
        /\s+id\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi,
        '',
      );
      return `<h${level}${cleanAttributes} id="${id}">${inner}</h${level}>`;
    },
  );

  return { html, toc };
}
