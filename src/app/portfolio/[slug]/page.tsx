import { PROJECT_SLUGS } from '@/data/siteData';
import { PortfolioDetailClient } from '@/components/portfolio/PortfolioDetailClient';

export function generateStaticParams() {
  return PROJECT_SLUGS.map((slug) => ({ slug }));
}

export default function PortfolioDetailPage({ params }: { params: { slug: string } }) {
  return <PortfolioDetailClient slug={params.slug} />;
}
