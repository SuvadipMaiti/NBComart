export type OrderItemType = {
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

export type OrderGroupType = {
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
  items: OrderItemType[];
};

export type OrderPayloadType = {
  shopId: string;
  productId: string;
  variantId: string;
  quantity: number;
};





export type OrderGuestPayloadType = [
  {
    shopId: string;
    productId: string;
    variantId: string;
    quantity: number;
  },
];

export type OrderPayloadUpdateType = {
  variantId: string;
  action: string;
  quantity: number;
};

export type OrderPayloadRemoveType = {
  variantId: string;
};






export type OrderStateType = {
  orders: [],
  currentOrder: null,
  loading: boolean;
  error: string | null;
}

export type OrderApiResponseType = {
  data?: {
    groups?: OrderGroupType[];
  };
}


export type GetOrdersParamsType = {
  page?: number;
  limit?: number;
  search?: string;
  sort?: string;
};







