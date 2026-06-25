
export type CheckoutItemType = {
  product: {
    _id: string;
    productId: string;
    name: string;
    price?: number;
    images?: string[];
  };

  variant: {
    _id: string;
    productVariantId: string;
    sku?: string;
    price?: number;
    discountedPrice?: number;
    images?: string[];
  };

  quantity: number;

  price: number; // final calculated price (snapshot at order time)
};

export type CheckoutGroupType = {
  shop: {
    _id?: string;
    shopId?: string;
    name?: string;
    images?: string[];
    deliveryLocation?: string;
    phone?:string;
  };
  items: CheckoutItemType[];
  subtotal: number;
  baseDeliveryCharge: number;
  total: number;
};

export type PaymentMethodType = 'cod';

export type PaymentStatusType = 'pending' | 'paid' | 'failed' | 'refunded';

export type OrderStatusType =
      'pending'|
      'confirmed'|
      'packaged'|
      'shipped'|
      'out_for_delivery'|
      'delivered'|
      'cancelled'|
      'refund_requested'|
      'refund_approved'|
      'refunded'|
      'replace_requested'|
      'replace_approved'|
      'replaced';


  export type OrderType = {
  _id: string;

  userId: string;

  groups: CheckoutGroupType[];

  paymentMethod: PaymentMethodType;

  paymentStatus: PaymentStatusType;

  status: OrderStatusType;

  deliveryAddress: string;
  deliveryLocation: string;
  phone: string;

  totalAmount: number;

  createdAt?: string;

  updatedAt?: string;
};


export type CheckoutStateType = {
  checkout: CheckoutGroupType[];
  orders: OrderType[];
  currentOrder: OrderType | null;

  loading: boolean;
  error: string | null;
};


export type PlaceOrderPayloadType = {
  shopId: string;
  groups: CheckoutGroupType[];
  paymentMethod: PaymentMethodType;
  deliveryAddress: string;
  deliveryLocation: string;
  phone: string;
};



