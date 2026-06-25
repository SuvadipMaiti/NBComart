import { NextResponse } from 'next/server';

export async function GET() {
  const baseUrl = process.env.NEXT_PUBLIC_URL || 'https://nbcomart.com';

  const pages = [
    {
      path: '',
      priority: '1.0',
      changefreq: 'daily',
    },
    {
      path: '/product',
      priority: '1.0',
      changefreq: 'daily',
    },
    {
      path: '/shop',
      priority: '1.0',
      changefreq: 'daily',
    },
    {
      path: '/joke-dashboard',
      priority: '1.0',
      changefreq: 'daily',
    },
    {
      path: '/tool/image-compressor',
      priority: '0.9',
      changefreq: 'weekly',
    },
    {
      path: '/contact-us',
      priority: '0.8',
      changefreq: 'monthly',
    },
    {
      path: '/about-us',
      priority: '0.8',
      changefreq: 'monthly',
    },
    {
      path: '/become-a-seller',
      priority: '0.8',
      changefreq: 'monthly',
    },
    {
      path: '/faq',
      priority: '0.8',
      changefreq: 'monthly',
    },
    {
      path: '/privacy-policy',
      priority: '0.5',
      changefreq: 'yearly',
    },
    {
      path: '/terms-condition',
      priority: '0.5',
      changefreq: 'yearly',
    },
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset
  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">

${pages
  .map(
    (page) => `
  <url>
    <loc>${baseUrl}${page.path}</loc>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
    <lastmod>${new Date().toISOString()}</lastmod>
  </url>`,
  )
  .join('')}

</urlset>`;

  return new NextResponse(xml, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'public, s-maxage=86400, stale-while-revalidate=43200',
    },
  });
}
