import { useAppDispatch, useAppSelector } from '@/redux/hooks';

import {
  getSlidersAction,
  createSliderAction,
  updateSliderAction,
  deleteSliderAction,
} from '@/redux/slices/sliderSlice';
import { GetSlidersParamsType } from '@/types/slider.types';



export const useSlider = () => {
  const dispatch = useAppDispatch();

  // ================= REDUX STATE =================

  const {
    sliders,
    slider,
    loading,
    error,
    pagination,
  } = useAppSelector(
    (state) => state.sliderReducer,
  );

  // ================= GET SLIDERS =================

  const getSliders = async ({
    page = 1,
    limit = 10,
    search = '',
    sort = '-createdAt',
  }: GetSlidersParamsType = {}) => {
    const res = await dispatch(
      getSlidersAction({
        page,
        limit,
        search,
        sort,
      }),
    ).unwrap();

    return res;
  };

  // ================= CREATE SLIDER =================

  const createSlider = async (
    data: FormData,
  ) => {
    const res = await dispatch(
      createSliderAction(data),
    ).unwrap();

    return res;
  };

  // ================= UPDATE SLIDER =================

  const updateSlider = async (
    _id: string,
    data: FormData,
  ) => {
    const res = await dispatch(
      updateSliderAction({
        _id,
        data,
      }),
    ).unwrap();

    return res;
  };

  // ================= DELETE SLIDER =================

  const deleteSlider = async (
    _id: string,
  ) => {
    const res = await dispatch(
      deleteSliderAction(_id),
    ).unwrap();

    return res;
  };

  return {
    slider,
    sliders,
    loading,
    error,
    pagination,

    getSliders,
    createSlider,
    updateSlider,
    deleteSlider,
  };
};