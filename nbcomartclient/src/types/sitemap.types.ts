export type SitemapProductVariantType = {
  productVariantId: string;
  updatedAt?: string;
  createdAt?: string;
};

export type SitemapProductType = {
  productId: string;
  updatedAt?: string;
  createdAt?: string;
  variants: SitemapProductVariantType[];
};

export type SitemapShopType = {
  shopId: string;
  createdAt?: string;
  updatedAt?: string;
};


export type SitemapJokeTopicType = {
  topicId?: string;
  title: string;
  createdAt: string;
  updatedAt: string;
};

export type SitemapJobListingType = {
  listingId?: string;
  title: string;
  createdAt: string;
  updatedAt: string;
};
