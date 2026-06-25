export type CartItemType = {
  product?: {
    _id: string;
    productId: string;
    name: string;
    price: number;
    images?: string[];
  };
  variant?: {
    _id: string;
    productVariantId: string;
    sku?: string;
    price?: number;
    discountedPrice?: number;
    variantDeliveryPrice?: number;
    images?: string[];
  };
  quantity: number;
};

export type CartGroupType = {
  _id?: string;
  shop: {
    _id?: string;
    shopId?: string;
    name?: string;
    images?: string[];
    deliveryLocation?: string;
    baseDeliveryCharge?: number;
    phone: string;
  };
  items: CartItemType[];
};

export type CartPayloadType = {
  shopId: string;
  productId: string;
  variantId: string;
  quantity: number;
};





export type CartGuestPayloadType = [
  {
    shopId: string;
    productId: string;
    variantId: string;
    quantity: number;
  },
];

export type CartPayloadUpdateType = {
  variantId: string;
  action: string;
  quantity: number;
};

export type CartPayloadRemoveType = {
  variantId: string;
};






export type CartStateType = {
  cartItems: CartGroupType[];
  cartCount: number;
  loading: boolean;
  error: string | null;
}

export type CartApiResponseType = {
  data?: {
    groups?: CartGroupType[];
  };
}








