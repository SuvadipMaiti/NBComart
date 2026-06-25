import { NextResponse } from 'next/server';
import { SitemapJobListingType } from '@/types/sitemap.types';

export async function GET() {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/sitemap/job`,
      {
        next: {
          revalidate: 600,
        },
      },
    );

    const result = await response.json();
    const jobs = result?.data?.jobs || [];

    const urls = jobs.map((job: SitemapJobListingType) => {
      const lastmod =
        job.updatedAt || job.createdAt || new Date().toISOString();
      return `
<url>
  <loc>${process.env.NEXT_PUBLIC_URL}/job-dashboard?listing=${job.listingId}</loc>
  <lastmod>${new Date(lastmod).toISOString()}</lastmod>
  <changefreq>weekly</changefreq>
  <priority>0.8</priority>
</url>`;
    });

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('')}
</urlset>`;

    return new NextResponse(xml, {
      headers: {
        'Content-Type': 'application/xml',
        'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
      },
    });
  } catch (error) {
    console.error(error);

    return new NextResponse('Error generating sitemap', {
      status: 500,
    });
  }
}
