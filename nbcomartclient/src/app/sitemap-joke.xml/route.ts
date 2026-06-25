import { NextResponse } from 'next/server';
import { SitemapJokeTopicType } from '@/types/sitemap.types';

export async function GET() {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/sitemap/joke`,
      {
        next: {
          revalidate: 600,
        },
      },
    );

    const result = await response.json();
    const jokes = result?.data?.jokes || [];

    const urls = jokes.map((joke: SitemapJokeTopicType) => {
      const lastmod =
        joke.updatedAt || joke.createdAt || new Date().toISOString();
      return `
<url>
  <loc>${process.env.NEXT_PUBLIC_URL}/joke-dashboard?topic=${joke.topicId}</loc>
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
