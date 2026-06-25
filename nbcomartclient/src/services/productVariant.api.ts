import api from './api';
// ================= TYPES =================

type GetProductVariantsParams = {
  productId: string;
  page?: number;
  limit?: number;
  search?: string;
  sort?: string;
};
// GET
export const getProductVariantsByProductIdApi = async (params: GetProductVariantsParams) => {
  const res = await api.get(`/product-variant/product/${params.productId}`, {
    params: {
      page: params.page,
      limit: params.limit,
      search: params.search,
      sort: params.sort,
    },
  });
  return res.data;
};

// CREATE
export const createProductVariantApi = async (data: FormData) => {
  const res = await api.post('/product-variant', data);
  return res.data;
};

// UPDATE
export const updateProductVariantApi = async (_id: string, data: FormData) => {
  const res = await api.put(`/product-variant/${_id}`, data);
  return res.data;
};

// DELETE
export const deleteProductVariantApi = async (_id: string) => {
  const res = await api.delete(`/product-variant/${_id}`);
  return res.data;
};