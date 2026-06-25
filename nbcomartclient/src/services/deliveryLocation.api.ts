import { GetDeliveryLocationsParamsType } from '@/types/deliveryLocation.types';
import api from './api';



// ================= GET Delivery Locations =================
export const getDeliveryLocationsApi = async ({
  page = 1,
  limit = 10,
  search = '',
  sort = '-createdAt',
}: GetDeliveryLocationsParamsType = {}) => {
  const response = await api.get(`/delivery-location`, {
    params: {
      page: page,
      limit: limit,
      search: search,
      sort: sort,
    },
  });

  return response.data;
};

// ================= CREATE Delivery Location =================

export const createDeliveryLocationApi =
  async (data: FormData) => {
    const response = await api.post(
      '/delivery-location',
      data
    );

    return response.data;
  };

// ================= UPDATE Delivery Location =================

export const updateDeliveryLocationApi =
  async (
    _id: string,
    data: FormData,
  ) => {
    const response = await api.put(
      `/delivery-location/${_id}`,
      data
    );

    return response.data;
  };

// ================= DELETE Delivery Location =================

export const deleteDeliveryLocationApi =
  async (_id: string) => {
    const response =
      await api.delete(
        `/delivery-location/${_id}`,
      );

    return response.data;
  };