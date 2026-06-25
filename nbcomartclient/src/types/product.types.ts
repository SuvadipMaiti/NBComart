import { CategoryType } from './category.types';
import { ShopType } from './shop.types';
import { UserType } from './user.types';

export type ProductType = {
  _id: string;

  productId: string;

  name: string;
  description: string;
  category: CategoryType | null;

  averageRating: number;
  reviewCount: number;

  images: string[];

  owner: UserType | null;
  shop: ShopType | null;

  variant: {
    _id: string;
    productVariantId?: string;
    name: string;
    price: number;
    discountedPrice: number;
    variantDeliveryPrice: number;
    sku: string;
    color: string;
    size: string;
    weight: number;
    unit: string;
    stock: number;
    images: string[];
  } | null;
  variants: [
    {
      _id: string;
      productVariantId: string;
      name: string;
      price: number;
      discountedPrice: number;
      variantDeliveryPrice: number;
      sku: string;
      color: string;
      size: string;
      weight: number;
      unit: string;
      stock: number;
      images: string[];
    },
  ];
  isAvailable: boolean;

  createdAt?: string;
  updatedAt?: string;
};



export type GetProductsParamsType = {
  page?: number;
  limit?: number;
  search?: string;
  sort?: string;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  color?: string;
  size?: string;
  weight?: number;
  unit?: string;
};

export type GetProductsByShopIdParamsType = {
  shopId: string;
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

export type ProductStateType = {
  product: ProductType | null;
  products: ProductType[];
  pagination: PaginationType;
  loading: boolean;
  error: string | null;
}