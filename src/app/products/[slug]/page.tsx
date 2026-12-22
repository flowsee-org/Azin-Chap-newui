import { PRODUCT_SLUGS } from '@/data/siteData';

export const dynamicParams = true;
export const revalidate = 0;
import { ProductDetailClient } from '@/components/products/ProductDetailClient';

export function generateStaticParams() {
  return PRODUCT_SLUGS.map((slug) => ({ slug }));
}

export default function ProductDetailPage({ params }: { params: { slug: string } }) {
  return <ProductDetailClient slug={params.slug} />;
}
