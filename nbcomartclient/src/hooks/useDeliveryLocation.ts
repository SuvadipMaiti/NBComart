import { useAppDispatch, useAppSelector } from '@/redux/hooks';

import {
  getDeliveryLocationsAction,
  createDeliveryLocationAction,
  updateDeliveryLocationAction,
  deleteDeliveryLocationAction,
} from '@/redux/slices/deliveryLocationSlice';
import { GetDeliveryLocationsParamsType } from '@/types/deliveryLocation.types';



export const useDeliveryLocation = () => {
  const dispatch = useAppDispatch();

  // ================= REDUX STATE =================

  const {
    deliveryLocations,
    deliveryLocation,
    loading,
    error,
    pagination,
  } = useAppSelector(
    (state) => state.deliveryLocationReducer,
  );

  // ================= GET Delivery Locations =================

  const getDeliveryLocations = async ({
    page = 1,
    limit = 10,
    search = '',
    sort = '-createdAt',
  }: GetDeliveryLocationsParamsType = {}) => {
    const res = await dispatch(
      getDeliveryLocationsAction({
        page,
        limit,
        search,
        sort,
      }),
    ).unwrap();

    return res;
  };

  // ================= CREATE Delivery Location =================

  const createDeliveryLocation = async (
    data: FormData,
  ) => {
    const res = await dispatch(
      createDeliveryLocationAction(data),
    ).unwrap();

    return res;
  };

  // ================= UPDATE Delivery Location =================

  const updateDeliveryLocation = async (
    _id: string,
    data: FormData,
  ) => {
    const res = await dispatch(
      updateDeliveryLocationAction({
        _id,
        data,
      }),
    ).unwrap();

    return res;
  };

  // ================= DELETE Delivery Location =================

  const deleteDeliveryLocation = async (
    _id: string,
  ) => {
    const res = await dispatch(
      deleteDeliveryLocationAction(_id),
    ).unwrap();

    return res;
  };

  return {
    deliveryLocation,
    deliveryLocations,
    loading,
    error,
    pagination,

    getDeliveryLocations,
    createDeliveryLocation,
    updateDeliveryLocation,
    deleteDeliveryLocation,
  };
};