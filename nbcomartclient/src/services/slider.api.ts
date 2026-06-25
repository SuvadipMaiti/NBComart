import { GetSlidersParamsType } from '@/types/slider.types';
import api from './api';



// ================= GET SLIDERS =================
export const getSlidersApi = async ({
  page = 1,
  limit = 10,
  search = '',
  sort = '-createdAt',
}: GetSlidersParamsType = {}) => {
  const response = await api.get(`/slider`, {
    params: {
      page: page,
      limit: limit,
      search: search,
      sort: sort,
    },
  });

  return response.data;
};

// ================= CREATE SLIDER =================

export const createSliderApi =
  async (data: FormData) => {
    const response = await api.post(
      '/slider',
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

// ================= UPDATE SLIDER =================

export const updateSliderApi =
  async (
    _id: string,
    data: FormData,
  ) => {
    const response = await api.put(
      `/slider/${_id}`,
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

// ================= DELETE SLIDER =================

export const deleteSliderApi =
  async (_id: string) => {
    const response =
      await api.delete(
        `/slider/${_id}`,
      );

    return response.data;
  };