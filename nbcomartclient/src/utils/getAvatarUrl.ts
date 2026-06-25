export const getAvatarUrl = (avatar?: string | null) => {
  if (!avatar) return "/nbcomart-logo.png";

  if (avatar.startsWith("http")) return avatar;

  return `${process.env.NEXT_PUBLIC_API_URL}/uploads/avatar/${avatar}`;
};

export const getProductUrl = (product?: string | null) => {
  if (!product) return "/nbcomart-logo.png";

  if (product.startsWith("http")) return product;

  return `${process.env.NEXT_PUBLIC_API_URL}/uploads/products/${product}`;
};

export const getShopUrl = (shop?: string | null) => {
  if (!shop) return "/nbcomart-logo.png";

  if (shop.startsWith("http")) return shop;

  return `${process.env.NEXT_PUBLIC_API_URL}/uploads/shops/${shop}`;
};

export const getProductVariantUrl = (productVariant?: string | null) => {
  if (!productVariant) return "/nbcomart-logo.png";

  if (productVariant.startsWith("http")) return productVariant;

  return `${process.env.NEXT_PUBLIC_API_URL}/uploads/productVariants/${productVariant}`;
};


export const getCategoryUrl = (category?: string | null) => {
  if (!category) return "/nbcomart-logo.png";

  if (category.startsWith("http")) return category;

  return `${process.env.NEXT_PUBLIC_API_URL}/uploads/categories/${category}`;
};

export const getSliderUrl = (slider?: string | null) => {
  if (!slider) return "/nbcomart-banner.png";

  if (slider.startsWith("http")) return slider;

  return `${process.env.NEXT_PUBLIC_API_URL}/uploads/sliders/${slider}`;
};



