const ALLOWED_TAGS = new Set([
  'p', 'div', 'span', 'br', 'h2', 'h3', 'h4', 'ul', 'ol', 'li', 'blockquote',
  'strong', 'b', 'em', 'i', 'u', 's', 'a', 'img', 'figure', 'figcaption', 'hr', 'code', 'pre',
]);
const VOID_TAGS = new Set(['br', 'hr', 'img']);
const BLOCK_TAGS = new Set(['p', 'div', 'h2', 'h3', 'h4', 'li', 'blockquote']);

function decodeEntities(input: string): string {
  const entities: Record<string, string> = {
    '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'", '&apos;': "'", '&nbsp;': ' ', '&amp;': '&',
  };
  let value = input;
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

function readAttribute(attributes: string, name: string): string {
  const match = attributes.match(new RegExp(`\\b${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i'));
  return (match?.[1] ?? match?.[2] ?? match?.[3] ?? '').trim();
}

function sanitizeSafeUrl(raw: string, kind: 'link' | 'image'): string {
  let href = raw.trim();
  const markdownHref = href.match(/^\[(https?:\/\/[^\]]+)\]\((https?:\/\/[^)]+)\)$/i);
  if (markdownHref) href = markdownHref[2];
  // Strip control characters that can be used to disguise javascript: URLs.
  href = href.replace(/[\u0000-\u001f\u007f]/g, '');
  if (!href) return '';
  if (kind === 'image') {
    return /^(https?:\/\/|\/(?!\/))/i.test(href) ? href : '';
  }
  if (/^(https?:\/\/|mailto:|tel:|\/(?!\/)|#)/i.test(href)) return href;
  return '';
}

function sanitizeInlineStyle(raw: string): string {
  if (!raw) return '';
  const kept: string[] = [];
  for (const declaration of raw.split(';')) {
    const separator = declaration.indexOf(':');
    if (separator === -1) continue;
    const property = declaration.slice(0, separator).trim().toLowerCase();
    const value = declaration.slice(separator + 1).trim();
    if (!value) continue;
    const valid =
      (property === 'text-align' && /^(left|right|center|justify)$/i.test(value))
      || (property === 'direction' && /^(rtl|ltr)$/i.test(value))
      || (property === 'color' && /^(#[0-9a-f]{3,8}|rgba?\(\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}(?:\s*,\s*(?:0|1|0?\.\d+))?\s*\)|[a-z]{3,20})$/i.test(value));
    if (valid) kept.push(`${property}: ${value}`);
  }
  return kept.join('; ');
}

function sanitizeAttributes(name: string, attributes: string): string {
  if (name === 'img') {
    const src = sanitizeSafeUrl(readAttribute(attributes, 'src'), 'image');
    if (!src) return '';
    const alt = readAttribute(attributes, 'alt');
    return ` src="${escapeAttribute(src)}"${alt ? ` alt="${escapeAttribute(alt)}"` : ' alt=""'} loading="lazy" decoding="async"`;
  }
  if (name === 'a') {
    const href = sanitizeSafeUrl(readAttribute(attributes, 'href'), 'link');
    return href
      ? ` href="${escapeAttribute(href)}" target="_blank" rel="noopener noreferrer"`
      : '';
  }
  if (!ALLOWED_TAGS.has(name)) return '';
  let result = '';
  const dir = readAttribute(attributes, 'dir').toLowerCase();
  if (dir === 'rtl' || dir === 'ltr') result += ` dir="${dir}"`;
  const styles: string[] = [];
  const align = readAttribute(attributes, 'align').toLowerCase();
  if (['left', 'right', 'center', 'justify'].includes(align)) styles.push(`text-align: ${align}`);
  const style = sanitizeInlineStyle(readAttribute(attributes, 'style'));
  if (style) styles.push(style);
  if (styles.length) result += ` style="${escapeAttribute(styles.join('; '))}"`;
  return result;
}

/** Keep useful editorial formatting (headings, alignment, lists, links, images) while removing unsafe markup. */
export function sanitizeArticleHtml(input: string): string {
  let html = decodeEntities(String(input || '').trim());
  // Some legacy editors export escaped markup with a literal backslash before each tag.
  html = html.replace(/\\(?=<\/?[a-z][^>]*>)/gi, '');
  html = html.replace(/<!--([\s\S]*?)-->/g, '');
  // Drop dangerous elements together with their contents.
  html = html.replace(/<(script|style|iframe|object|embed|svg|math|form|template|noscript)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, '');
  html = html.replace(/<(script|style|iframe|object|embed|svg|math|form|template|noscript)\b[^>]*\/?\s*>/gi, '');
  html = html.replace(/<!(?:doctype|\[CDATA\[)[^>]*>/gi, '');

  return html.replace(/<\/?([a-z][a-z0-9]*)\b([^>]*)>/gi, (tag, rawName: string, attributes: string) => {
    const name = rawName.toLowerCase();
    if (!ALLOWED_TAGS.has(name)) return '';
    const isClosing = tag.startsWith('</');
    if (isClosing) return VOID_TAGS.has(name) ? '' : `</${name}>`;
    if (name === 'br') return '<br />';
    if (name === 'hr') return '<hr />';
    if (name === 'img') {
      const attrs = sanitizeAttributes('img', attributes);
      return attrs ? `<img${attrs} />` : '';
    }
    return `<${name}${sanitizeAttributes(name, attributes)}>`;
  });
}
