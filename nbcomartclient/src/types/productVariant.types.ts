export type ProductVariantType = {
  _id: string;
  productVariantId?: string;
  productId: string;
  sku: string;
  color: string;
  size: string;
  weight?: number;
  unit?: string;
  price: number;
  discountedPrice?: number;
  variantDeliveryPrice?: number;
  stock: number;
  maxOrderQuantity?: number;
  isAvailable: boolean;
  images: [];
  updatedAt?: string;
};

export type GetProductVariantsParamsType = {
  productId: string;
  page?: number;
  limit?: number;
  search?: string;
  sort?: string;
};


export type PaginationType = {
  total: number;
  page: number;
  limit: number;
  pages: number;
}




