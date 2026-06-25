import { useAppDispatch, useAppSelector } from '@/redux/hooks';

import {
  getOrdersMineAction,
  getMyShopOrdersAction,
  getOrderByOrderIdAction,
  updateOrderStatusAction,
  clearCurrentOrder,
} from '@/redux/slices/orderSlice';
import { GetOrdersParamsType } from '@/types/order.types';

// ================= HOOK =================

export const useOrder = () => {
  const dispatch = useAppDispatch();

  const { orders, currentOrder, loading, error } = useAppSelector(
    (state) => state.orderReducer,
  );

  // ================= GET ORDERS my Shop =================
  const getMyShopOrders = async ({
    page = 1,
    limit = 10,
    search = '',
    sort = '',
  }: GetOrdersParamsType = {}) => {
    return await dispatch(
      getMyShopOrdersAction({
        page,
        limit,
        search,
        sort,
      }),
    ).unwrap();
  };

  // ================= GET ORDERS Mine =================
  const getOrdersMine = async ({
    page = 1,
    limit = 10,
    search = '',
    sort = '',
  }: GetOrdersParamsType = {}) => {
    return await dispatch(
      getOrdersMineAction({
        page,
        limit,
        search,
        sort,
      }),
    ).unwrap();
  };

  // ================= GET ORDER BY ID =================
  const getOrderByOrderId = async (orderId: string) => {
    return await dispatch(getOrderByOrderIdAction(orderId)).unwrap();
  };

  // ================= UPDATE ORDER STATUS =================
  const updateOrderStatus = async ({
    orderId,
    status,
  }: {
    orderId: string;
    status: string;
  }) => {
    const res = await dispatch(
      updateOrderStatusAction({orderId, status}),
    ).unwrap();
    return res;
  };

  // ================= CLEAR CURRENT ORDER =================
  const resetCurrentOrder = () => {
    dispatch(clearCurrentOrder());
  };

  return {
    // state
    orders,
    currentOrder,
    loading,
    error,

    // actions
    getOrdersMine,
    getMyShopOrders,
    getOrderByOrderId,
    updateOrderStatus,
    resetCurrentOrder,
  };
};
