import api from './api';
// ================= TYPES =================

type GetShopsParams = {
  page?: number;
  limit?: number;
  search?: string;
  sort?: string;
};

// ================= GET SHOPS =================
export const getShopsApi = async ({
  page = 1,
  limit = 10,
  search = '',
  sort = '-createdAt',
}: GetShopsParams) => {
  const res = await api.get(`/shop`, {
    params: {
      page: page,
      limit: limit,
      search: search,
      sort: sort,
    },
  });
  return res.data;
};

// ================= GET MY SHOPS =================
export const getMyShopsApi = async ({
  page = 1,
  limit = 10,
  search = '',
  sort = '-createdAt',
}: GetShopsParams) => {
  const res = await api.get(`/shop/list/mine`, {
    params: {
      page: page,
      limit: limit,
      search: search,
      sort: sort,
    },
  });
  return res.data;
};

// ================= GET SHOP BY ID =================
export const getShopByShopIdApi = async (shopId: string) => {
  const res = await api.get(`/shop/${shopId}`);
  return res.data;
};

// ================= CREATE SHOP =================
export const createShopApi = async (data: FormData) => {
  const res = await api.post('/shop', data, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return res.data;
};

// ================= UPDATE SHOP =================
export const updateShopApi = async (_id: string, data: FormData) => {
  const res = await api.put(`/shop/${_id}`, data, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return res.data;
};

// ================= DELETE SHOP =================
export const deleteShopApi = async (_id: string) => {
  const res = await api.delete(`/shop/${_id}`);
  return res.data;
};
