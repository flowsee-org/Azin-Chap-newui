export type ArticleMediaInput = {
  slug?: string | null;
  title?: string | null;
  category?: string | null;
  id?: string | null;
};

const COVER_FALLBACKS = [
  '/images/blog-solventless.jpg',
  '/images/blog-rotogravure.jpg',
  '/images/blog-shrink.jpg',
  '/images/project-snacks.jpg',
];

function articleKey(input: ArticleMediaInput): string {
  return `${input.slug || ''} ${input.title || ''} ${input.category || ''}`.toLowerCase();
}

export function resolveArticleCover(input: ArticleMediaInput, index = 0): string {
  const key = articleKey(input);
  if (/solventless|solvent-based|solvent based|بدون حلال|حلالی/.test(key)) return '/images/blog-solventless.jpg';
  if (/rotogravure|روتوگراو/.test(key)) return '/images/blog-rotogravure.jpg';
  if (/shrink|pre-distortion|sleeve|شرینک|اسلیو/.test(key)) return '/images/blog-shrink.jpg';
  if (/cof|friction|ffs|اصطکاک/.test(key)) return '/images/project-snacks.jpg';
  return COVER_FALLBACKS[Math.abs(index) % COVER_FALLBACKS.length];
}

export function resolveArticleCategory(input: ArticleMediaInput, isFa: boolean): string {
  const key = articleKey(input);
  if (/rotogravure|روتوگراو/.test(key)) return isFa ? 'تکنولوژی چاپ' : 'Print Technology';
  if (/shrink|pre-distortion|sleeve|شرینک|اسلیو/.test(key)) return isFa ? 'شرینک اسلیو' : 'Shrink Sleeve';
  if (/solventless|solvent-based|solvent based|cof|friction|ffs|lamination|بدون حلال|لمینت|اصطکاک/.test(key)) {
    return isFa ? 'مهندسی مواد و لمینت' : 'Materials & Lamination';
  }
  return '';
}
