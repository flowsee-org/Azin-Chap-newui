import { permanentRedirect } from 'next/navigation';
import { PRODUCT_SLUGS, isArchivedProductSlug } from '@/data/siteData';

export const dynamicParams = true;
export const revalidate = 0;
import { ProductDetailClient } from '@/components/products/ProductDetailClient';

export function generateStaticParams() {
  return PRODUCT_SLUGS.filter((slug) => !isArchivedProductSlug(slug)).map((slug) => ({ slug }));
}

export default function ProductDetailPage({ params }: { params: { slug: string } }) {
  // Archived products have no public detail page; send old links to the catalog.
  if (isArchivedProductSlug(params.slug)) {
    permanentRedirect('/products/');
  }
  return <ProductDetailClient slug={params.slug} />;
}
