import api from './api';

// ================= TYPES =================

type GetProductsParams = {
  page?: number;
  limit?: number;
  search?: string;
  sort?: string;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  color?: string;
  size?: string;
  weight?: number;
  unit?: string;
};

type GetProductsByShopIdParams = {
  shopId: string;
  page?: number;
  limit?: number;
  search?: string;
  sort?: string;
};
// GET
export const getProductsApi = async ({
  page = 1,
  limit = 10,
  search = '',
  sort = '-createdAt',
  category = '',
  minPrice = 0,
  maxPrice = 0,
  color = '',
  size = '',
  weight = 0,
  unit = '',
}: GetProductsParams) => {
  const res = await api.get(`/product`, {
    params: {
      page: page,
      limit: limit,
      search: search,
      sort: sort,
      category: category,
      minPrice,
      maxPrice,
      color,
      size,
      weight,
      unit,
    },
  });
  return res.data;
};
// GET
export const getProductsByShopIdApi = async ({
  shopId,
  page = 1,
  limit = 10,
  search = '',
  sort = '-createdAt',
}: GetProductsByShopIdParams) => {
  const res = await api.get(`/product/shop/${shopId}`, {
    params: {
      page: page,
      limit: limit,
      search: search,
      sort: sort,
    },
  });
  return res.data;
};

// GET
export const getProductByProductIdApi = async (productId: string) => {
  const res = await api.get(`/product/${productId}`);
  return res.data;
};

// CREATE
export const createProductApi = async (data: FormData) => {
  const res = await api.post('/product', data);
  return res.data;
};

// UPDATE
export const updateProductApi = async (_id: string, data: FormData) => {
  const res = await api.put(`/product/${_id}`, data);
  return res.data;
};

// DELETE
export const deleteProductApi = async (_id: string) => {
  const res = await api.delete(`/product/${_id}`);
  return res.data;
};
