import { UserType } from "./user.types";

export type ShopType = {
  _id: string;
  shopId: string;
  name: string;
  description?: string;
  phone: string;
  images?: string[];
  owner: UserType | null;
  email: string;
  baseDeliveryCharge: number;
  deliveryLocation: string;
  isDeliveryAvailable: boolean;
  isActive: boolean;
};



export type PaginationType = {
  total: number;
  page: number;
  limit: number;
  pages: number;
}

export type GetShopsParamsType = {
  page?: number;
  limit?: number;
  search?: string;
  sort?: string;
}

export type ShopStateType = {
  shop: ShopType | null;
  shops: ShopType[];
  loading: boolean;
  error: string | null;
  pagination: PaginationType;
}

