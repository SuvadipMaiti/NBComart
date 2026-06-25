import api from './api';

// ================= TYPES =================

type GetCategoriesParams = {
  page?: number;
  limit?: number;
  search?: string;
  sort?: string;
};

// ================= GET CATEGORIES =================
export const getCategoriesApi = async ({
  page = 1,
  limit = 10,
  search = '',
  sort = '-createdAt',
}: GetCategoriesParams = {}) => {
  const response = await api.get(`/category`, {
    params: {
      page: page,
      limit: limit,
      search: search,
      sort: sort,
    },
  });

  return response.data;
};

// ================= CREATE CATEGORY =================

export const createCategoryApi =
  async (data: FormData) => {
    const response = await api.post(
      '/category',
      data,
      {
        headers: {
          'Content-Type':
            'multipart/form-data',
        },
      },
    );

    return response.data;
  };

// ================= UPDATE CATEGORY =================

export const updateCategoryApi =
  async (
    _id: string,
    data: FormData,
  ) => {
    const response = await api.put(
      `/category/${_id}`,
      data,
      {
        headers: {
          'Content-Type':
            'multipart/form-data',
        },
      },
    );

    return response.data;
  };

// ================= DELETE CATEGORY =================

export const deleteCategoryApi =
  async (_id: string) => {
    const response =
      await api.delete(
        `/category/${_id}`,
      );

    return response.data;
  };