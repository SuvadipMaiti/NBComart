import {
  SitemapProductType,
  SitemapProductVariantType,
} from '@/types/sitemap.types';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/sitemap/product`,
      {
        next: {
          revalidate: 600,
        },
      },
    );

    const result = await response.json();

    const products = result?.data?.products || [];

    const urls = products.flatMap((product: SitemapProductType) =>
      (product.variants ?? []).map((variant: SitemapProductVariantType) => {
        const lastmod =
          variant.updatedAt ||
          product.updatedAt ||
          variant.createdAt ||
          product.createdAt ||
          new Date().toISOString();
        return `
<url>
  <loc>${process.env.NEXT_PUBLIC_URL}/product/${product.productId}/${
          variant.productVariantId
        }</loc>
  <lastmod>${new Date(lastmod).toISOString()}</lastmod>
  <changefreq>daily</changefreq>
  <priority>0.9</priority>
</url>`;

        return `
<url>
  <loc>${process.env.NEXT_PUBLIC_URL}/product/${product.productId}/${
          variant?.productVariantId
        }</loc>
  <lastmod>${new Date(lastmod).toISOString()}</lastmod>
  <changefreq>daily</changefreq>
  <priority>0.9</priority>
</url>`;
      }),
    );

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
