import { CheckoutGroupType } from '@/types/checkout.types';
import api from './api';

// ================= CHECKOUT SUMMARY =================
export const getCheckoutApi = async (shopId: string) => {
  const response = await api.get(`/checkout/shop/${shopId}`);
  return response.data;
};

export const placeOrderApi = async (data: {
    groups: CheckoutGroupType[];
    deliveryAddress: string;
    deliveryLocation: string;
    phone: string;
    paymentMethod: string;
  }) => {
  const response = await api.post('/checkout/place-order', data);
  return response.data;
};




