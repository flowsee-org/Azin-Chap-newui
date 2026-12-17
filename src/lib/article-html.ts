const ALLOWED_ARTICLE_TAGS = new Set(['p', 'div', 'span', 'br', 'h2', 'h3', 'h4', 'ul', 'ol', 'li', 'blockquote', 'strong', 'b', 'em', 'i', 'u', 'a']);

function decodeArticleEntities(input: string): string {
  let value = input;
  const entities: Record<string, string> = {
    '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'", '&apos;': "'", '&nbsp;': ' ', '&amp;': '&',
  };
  for (let pass = 0; pass < 3; pass += 1) {
    const decoded = value.replace(/&(?:lt|gt|quot|#39|apos|nbsp|amp);/gi, (entity) => entities[entity.toLowerCase()] ?? entity);
    if (decoded === value) break;
    value = decoded;
  }
  return value;
}

function escapeAttribute(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/** Keep useful article formatting while removing scripts, unsafe attributes and unsafe links. */
export function sanitizeArticleHtml(input: string): string {
  let html = decodeArticleEntities(String(input || '').trim());
  // Some editors export escaped markup with a literal backslash before each tag.
  html = html.replace(/\\(?=<\/?[a-z][^>]*>)/gi, '');
  html = html.replace(/<!--([\s\S]*?)-->/g, '');
  html = html.replace(/<(script|style|iframe|object|embed|svg|math)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, '');
  html = html.replace(/<(script|style|iframe|object|embed|svg|math)\b[^>]*\/?\s*>/gi, '');

  return html.replace(/<\/?([a-z0-9]+)\b([^>]*)>/gi, (tag, rawName: string, attributes: string) => {
    const name = rawName.toLowerCase();
    if (!ALLOWED_ARTICLE_TAGS.has(name)) return '';
    if (tag.startsWith('</')) return name === 'br' ? '' : `</${name}>`;
    if (name === 'br') return '<br />';
    if (name !== 'a') return `<${name}>`;

    const hrefMatch = attributes.match(/\bhref\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i);
    let href = (hrefMatch?.[1] ?? hrefMatch?.[2] ?? hrefMatch?.[3] ?? '').trim();
    // Recover links copied in Markdown form inside an HTML href attribute.
    const markdownHref = href.match(/^\[(https?:\/\/[^\]]+)\]\((https?:\/\/[^)]+)\)$/i);
    if (markdownHref) href = markdownHref[2];
    const safeHref = /^(https?:\/\/|mailto:|tel:|\/|#)/i.test(href) ? href : '';
    return safeHref
      ? `<a href="${escapeAttribute(safeHref)}" target="_blank" rel="noopener noreferrer">`
      : '<a>';
  });
}
