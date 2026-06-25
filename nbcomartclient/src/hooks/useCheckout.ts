import { useAppDispatch, useAppSelector } from '@/redux/hooks';

import {
  getCheckoutAction,
  placeOrderAction,
} from '@/redux/slices/checkoutSlice';
import { CheckoutGroupType } from '@/types/checkout.types';


// ================= HOOK =================

export const useCheckout = () => {
  const dispatch = useAppDispatch();

  const { checkout, orders, currentOrder, loading, error } = useAppSelector(
    (state) => state.checkoutReducer,
  );

  // ================= CREATE CHECKOUT =================
  const getCheckout = async (shopId: string) => {
    return await dispatch(getCheckoutAction(shopId)).unwrap();
  };

  // ================= PLACE ORDER =================
  const placeOrder = async (data: {
    groups: CheckoutGroupType[];
    deliveryAddress: string;
    deliveryLocation: string;
    phone: string;
    paymentMethod: string;
  }) => {
    return await dispatch(placeOrderAction(data)).unwrap();
  };

  return {
    // state
    checkout,
    orders,
    currentOrder,
    loading,
    error,

    // actions
    getCheckout,
    placeOrder,
  };
};
