/**
 * The only supported product taxonomy: Cylinder and Label, with the exact
 * eight approved Label subcategories.
 */
export const PRODUCT_CATEGORY_GROUPS = {
  cylinder: { fa: 'سیلندر', en: 'Cylinder' },
  label: { fa: 'لیبل', en: 'Label' },
} as const;

export const LABEL_PRODUCT_CATEGORIES = [
  { fa: 'لیبل BOPP - BOPP', en: 'BOPP - BOPP Label' },
  { fa: 'لیبل BOPP - CPP', en: 'BOPP - CPP Label' },
  { fa: 'لیبل PE - PS', en: 'PE - PS Label' },
  { fa: 'لفاف ۳ لایه با آلومینیوم', en: '3-Layer Aluminum Laminate' },
  { fa: 'لفاف ۲ لایه با محصول داخلی', en: '2-Layer Laminate with Product Contact' },
  { fa: 'لفاف OPP - PAPER', en: 'OPP - PAPER Laminate' },
  { fa: 'لیبل شرینک PVC (اسلیو)', en: 'PVC Shrink Sleeve Label' },
  { fa: 'لیبل شرینک PET (اسلیو)', en: 'PET Shrink Sleeve Label' },
] as const;

export type ProductCategoryNames = { fa: string; en: string };

export const slugifyProductCategory = (value: string) =>
  value.normalize('NFKD').trim().toLowerCase()
    .replace(/[^a-z0-9\\u0600-\\u06ff]+/g, '-')
    .replace(/^-+|-+$/g, '').slice(0, 90);

export const APPROVED_PRODUCT_CATEGORY_SLUGS = new Set<string>([
  slugifyProductCategory(PRODUCT_CATEGORY_GROUPS.cylinder.en),
  ...LABEL_PRODUCT_CATEGORIES.map((category) => slugifyProductCategory(category.en)),
]);

/** Preserve existing catalog entries while moving them to the new exact taxonomy. */
export const PRODUCT_CATEGORY_MIGRATION: Record<string, ProductCategoryNames> = {
  'stand-up-zipper-pouch': LABEL_PRODUCT_CATEGORIES[4],
  'three-side-seal-vacuum-pouch': LABEL_PRODUCT_CATEGORIES[2],
  'shrink-sleeve-pvc-360': LABEL_PRODUCT_CATEGORIES[6],
  'shrink-sleeve-petg-high-contour': LABEL_PRODUCT_CATEGORIES[7],
  'ffs-snack-metallized-roll': LABEL_PRODUCT_CATEGORIES[5],
  'ffs-pearlized-cold-seal-roll': LABEL_PRODUCT_CATEGORIES[0],
  'high-barrier-alu-laminate': LABEL_PRODUCT_CATEGORIES[3],
  'high-barrier-detergent-laminate': LABEL_PRODUCT_CATEGORIES[3],
};

/** Any remaining legacy category without an explicit product mapping is retired. */
export const DEFAULT_PRODUCT_CATEGORY = LABEL_PRODUCT_CATEGORIES[0];
