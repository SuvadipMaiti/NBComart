import { GetOrdersParamsType, OrderGroupType } from '@/types/order.types';
import api from './api';

// ================= GET Mine ORDERS =================
export const getOrdersMineApi = async ({
  page = 1,
  limit = 10,
  search = '',
  sort = '',
}: GetOrdersParamsType = {}) => {
  const response = await api.get('/order/order/mine', {
    params: {
      page: page,
      limit: limit,
      search: search,
      sort: sort,
    },
  });
  return response.data;
};

// ================= GET  ORDERS MY SHOP=================
export const getMyShopOrdersApi = async ({
  page = 1,
  limit = 10,
  search = '',
  sort = '',
}: GetOrdersParamsType = {}) => {
  const response = await api.get(`/order/order/myshop`, {
    params: {
      page: page,
      limit: limit,
      search: search,
      sort: sort,
    },
  });
  return response.data;
};

// ================= GET SINGLE orderId =================
export const getOrderByOrderIdApi = async (orderId: string) => {
  const response = await api.get(`/order/find/${orderId}`);
  return response.data;
};

// update order status
export const updateOrderStatusApi = async ({
  orderId,
  status,
}: {
  orderId: string;
  status: string;
}) => {
  const response = await api.post('/order/status/', {
    orderId,
    status,
  });
  return response.data;
};
