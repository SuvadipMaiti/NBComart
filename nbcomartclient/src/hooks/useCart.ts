import { useAppDispatch, useAppSelector } from '@/redux/hooks';

import {
  getCartAction,
  guestCartAction,
  addToCartAction,
  updateCartItemAction,
  removeCartItemAction,
  clearCartAction,
  mergeCartAction,
} from '@/redux/slices/cartSlice';
import { CartGuestPayloadType, CartPayloadRemoveType, CartPayloadType, CartPayloadUpdateType } from '@/types/cart.types';



export const useCart = () => {
  const dispatch = useAppDispatch();
  const { cartItems, loading, error } = useAppSelector(
    (state) => state.cartReducer,
  );
  // ================= GET CART =================
  const getCart = async () => {
    return await dispatch(getCartAction()).unwrap();
  };

  // ================= GUEST CART =================
  const guestCart = async (data: CartGuestPayloadType) => {
    return await dispatch(guestCartAction(data)).unwrap();
  };

  // ================= ADD TO CART =================
  const addToCart = async (data: CartPayloadType) => {
    return await dispatch(addToCartAction(data)).unwrap();
  };

  // ================= UPDATE CART ITEM =================
  const updateCartItem = async (data: CartPayloadUpdateType) => {
    return await dispatch(updateCartItemAction(data)).unwrap();
  };

  // ================= REMOVE CART ITEM =================
  const removeCartItem = async (data: CartPayloadRemoveType) => {
    return await dispatch(removeCartItemAction(data)).unwrap();
  };

  // ================= CLEAR CART =================
  const clearCart = async () => {
    return await dispatch(clearCartAction()).unwrap();
  };

  // ================= MERGE CART =================
  const mergeCart = async (data: CartGuestPayloadType) => {
    return await dispatch(mergeCartAction(data)).unwrap();
  };

  return {
    cartItems,

    loading,
    error,

    getCart,
    guestCart,
    addToCart,
    updateCartItem,
    removeCartItem,
    clearCart,
    mergeCart,
  };
};
