import api from './api';

export type CartPayload = {
  shopId: string;
  productId: string;
  variantId: string;
  quantity: number;
};

export type CartGuestPayload = [
  {
    shopId: string;
    productId: string;
    variantId: string;
    quantity: number;
  },
];

export type CartPayloadUpdate = {
  variantId: string;
  action: string;
  quantity: number;
};

export type CartPayloadRemove = {
  variantId: string;
};

// ================= GET CART =================
export const getCartApi = async () => {
  const response = await api.get('/cart');
  return response.data;
};

// ================= GUEST CART =================
export const guestCartApi = async (data: CartGuestPayload) => {
  const response = await api.post('/cart/guest', data);
  return response.data;
};

// ================= ADD TO CART =================
export const addToCartApi = async (data: CartPayload) => {
  const response = await api.post('/cart', data);
  return response.data;
};

// ================= UPDATE CART ITEM =================
export const updateCartItemApi = async (data: CartPayloadUpdate) => {
  const response = await api.put('/cart/item', data);
  return response.data;
};

// ================= REMOVE CART ITEM =================
export const removeCartItemApi = async (data: CartPayloadRemove) => {
  const response = await api.delete('/cart/item', { data });
  return response.data;
};

// ================= CLEAR CART =================
export const clearCartApi = async () => {
  const response = await api.delete('/cart');
  return response.data;
};

// ================= MERGE CART =================
export const mergeCartApi = async (data: CartGuestPayload) => {
  const response = await api.post('/cart/merge', data);
  return response.data;
};
