/**
 * Canonical two-level product taxonomy shared by the admin panel and public APIs:
 * 2 top-level groups (Cylinder, Label) with 4 approved Label categories.
 */
export const PRODUCT_CATEGORY_GROUPS = {
  cylinder: { fa: 'سیلندر', en: 'Cylinder' },
  label: { fa: 'لیبل', en: 'Label' },
} as const;

export const LABEL_PRODUCT_CATEGORIES = [
  { fa: 'پلی‌استر (PET) و CPP', en: 'Polyester (PET) & CPP' },
  { fa: 'لیبل شرینک اسلیو', en: 'Shrink Sleeve Labels' },
  { fa: 'رول‌های FFS', en: 'FFS Packaging Rolls' },
  { fa: 'لفاف‌های با مانعیت بالا', en: 'High-Barrier Laminates' },
] as const;

export type ProductCategoryNames = { fa: string; en: string };

export const slugifyProductCategory = (value: string) =>
  value
    .normalize('NFKD')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\u0600-\u06ff]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 90);

export const APPROVED_PRODUCT_CATEGORY_SLUGS = new Set<string>([
  slugifyProductCategory(PRODUCT_CATEGORY_GROUPS.cylinder.en),
  ...LABEL_PRODUCT_CATEGORIES.map((category) => slugifyProductCategory(category.en)),
]);

/** Existing seeded catalog products mapped onto the approved label categories. */
export const PRODUCT_CATEGORY_MIGRATION: Record<string, ProductCategoryNames> = {
  'stand-up-zipper-pouch': LABEL_PRODUCT_CATEGORIES[0],
  'three-side-seal-vacuum-pouch': LABEL_PRODUCT_CATEGORIES[0],
  'shrink-sleeve-pvc-360': LABEL_PRODUCT_CATEGORIES[1],
  'shrink-sleeve-petg-high-contour': LABEL_PRODUCT_CATEGORIES[1],
  'ffs-snack-metallized-roll': LABEL_PRODUCT_CATEGORIES[2],
  'ffs-pearlized-cold-seal-roll': LABEL_PRODUCT_CATEGORIES[2],
  'high-barrier-alu-laminate': LABEL_PRODUCT_CATEGORIES[3],
  'high-barrier-detergent-laminate': LABEL_PRODUCT_CATEGORIES[3],
};

/** Category slugs created by earlier taxonomies; pruned once no product uses them. */
export const RETIRED_PRODUCT_CATEGORY_SLUGS = [
  'pouch', 'sleeve', 'roll', 'laminate',
  'bopp-bopp-label', 'bopp-cpp-label', 'pe-ps-label',
  '3-layer-aluminum-laminate', '2-layer-laminate-with-product', 'opp-paper-laminate',
  'pvc-shrink-sleeve-label', 'pet-shrink-sleeve-label',
];
