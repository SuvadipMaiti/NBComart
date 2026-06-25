import PublicProductVariantViewClient from "./PublicProductVariantViewClient";

import { generateSeo } from '@/utils/seo';
import { getProductVariantUrl } from '@/utils/getAvatarUrl';
import { textEditorToText } from '@/utils/textEditorToText';
import { getProductByProductIdApi } from "@/services/product.api";

type Props = {
  params: Promise<{
    productId: string;
  }>;
};

export async function generateMetadata({ params }: Props) {
  const { productId } = await params;

  try {
    const res = await getProductByProductIdApi(productId);

    const productData = res?.data;
    const shopName =
      `NBComart - ${productData?.name} - ${productData?.variants[0]?.sku}` ||
      'NBComart';

    const shopDescription = `${productData?.variants[0]?.sku} - 
      ${textEditorToText(productData?.description)}` ||
      'NBComart - Nearby Community Marketplace';

    const shopImage =
      productData?.variants[0]?.images?.[0]
        ? getProductVariantUrl(productData?.variants[0]?.images[0])
        : '/nbcomart-logo.png';

    const shopUrl = `${process.env.NEXT_PUBLIC_URL}/shop/${productData?.shop?.shopId}`;

    return generateSeo({
      // BASIC
      title: `${shopName} | NBComart`,
      description: shopDescription,

      // URL + IMAGE
      url: shopUrl,
      image: shopImage,

      // KEYWORDS
      keywords: [
        shopName,
        productData?.category?.name,
        productData?.shop?.name,
        productData?.shop?.deliveryLocation,
        productData?.variants[0]?.price,
        'NBComart',
        'online shop',
        'local marketplace',
        'multivendor ecommerce',
        'buy online',
        'seller store',
        'community marketplace',
      ],

      // AUTHORS
      authors: [
        {
          name: shopName,
          url: shopUrl,
        },
      ],

      creator: 'NBComart',

      // ROBOTS
      robots: {
        index: true,
        follow: true,
      },

      // OPEN GRAPH TYPE
      type: 'website',

      // SITE
      siteName: 'NBComart',

      locale: 'en_US',

      // TWITTER
      twitterCard: 'summary_large_image',
    });
  } catch (error) {
    console.log(error);
    return generateSeo({
      title:
        'NBComart – Nearby Marketplace Community & Smart Stock Management Platform',

      description:
        'NBComart is a nearby marketplace community platform with smart stock management, multivendor support, local buying and selling, inventory tracking, and community engagement tools.',
    });
  }
}

export default function PublicProductVariantView() {
  return <PublicProductVariantViewClient />;
}