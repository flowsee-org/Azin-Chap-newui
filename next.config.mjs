// Vercel serves the site from the domain root. The self-hosted server sets
// NEXT_PUBLIC_BASE_PATH=/azinchapui at build time to serve it under that prefix.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
const adminUrl = (process.env.NEXT_PUBLIC_ADMIN_URL || process.env.CMS_PUBLIC_URL || 'https://azin-chap-dashboard.vercel.app').replace(/\/$/, '');

/** @type {import('next').NextConfig} */
const nextConfig = {
  basePath,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath
  },
  images: {
    formats: ['image/avif', 'image/webp']
  },
  async redirects() {
    return [
      {
        // Archived product (removed from the catalog by business decision);
        // its data is retained as ARCHIVED, only the public URL is retired.
        source: '/products/ffs-pearlized-cold-seal-roll',
        destination: '/products/',
        permanent: true,
      },
      {
        source: '/products/ffs-pearlized-cold-seal-roll/',
        destination: '/products/',
        permanent: true,
      },
      {
        // Samples now live on their product pages; the standalone listing is retired.
        source: '/portfolio',
        destination: '/products',
        permanent: true
      },
      {
        // Services are the single reference for the four core services;
        // the old five-line capabilities page is retired into it.
        source: '/capabilities',
        destination: '/services',
        permanent: true
      },
      {
        source: '/admin',
        destination: `${adminUrl}/admin`,
        permanent: false
      },
      {
        source: '/admin/:path*',
        destination: `${adminUrl}/admin/:path*`,
        permanent: false
      }
    ];
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' }
        ]
      }
    ];
  }
};

export default nextConfig;
