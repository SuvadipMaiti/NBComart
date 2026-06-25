import PublicShopViewClient from './PublicShopViewClient';

import { generateSeo } from '@/utils/seo';
import { getShopByShopIdApi } from '@/services/shop.api';
import { getShopUrl } from '@/utils/getAvatarUrl';
import { textEditorToText } from '@/utils/textEditorToText';

type Props = {
  params: Promise<{
    shopId: string;
  }>;
};

export async function generateMetadata({ params }: Props) {
  const { shopId } = await params;

  try {
    const res = await getShopByShopIdApi(shopId);

    const shopData = res?.data;

    const shopName =
      `NBComart Shop - ${shopData?.name}` ||
      'NBComart Shop';

    const shopDescription =
      textEditorToText(shopData?.description) ||
      'NBComart - Nearby Community Marketplace';

    const shopImage =
      shopData?.images?.[0]
        ? getShopUrl(shopData.images[0])
        : '/nbcomart-logo.png';

    const shopUrl = `${process.env.NEXT_PUBLIC_URL}/shop/${shopId}`;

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
        shopData?.deliveryLocation,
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

export default function PublicShopView() {
  return <PublicShopViewClient />;
}