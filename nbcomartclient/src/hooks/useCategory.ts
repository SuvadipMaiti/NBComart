import { useAppDispatch, useAppSelector } from '@/redux/hooks';

import {
  getCategoriesAction,
  createCategoryAction,
  updateCategoryAction,
  deleteCategoryAction,
} from '@/redux/slices/categorySlice';
import { GetCategoriesParamsType } from '@/types/category.types';



export const useCategory = () => {
  const dispatch = useAppDispatch();

  // ================= REDUX STATE =================

  const {
    categories,
    category,
    loading,
    error,
    pagination,
  } = useAppSelector(
    (state) => state.categoryReducer,
  );

  // ================= GET CATEGORIES =================

  const getCategories = async ({
    page = 1,
    limit = 10,
    search = '',
    sort = '-createdAt',
    append = false,
  }: GetCategoriesParamsType = {}) => {
    const res = await dispatch(
      getCategoriesAction({
        page,
        limit,
        search,
        sort,
        append,
      }),
    ).unwrap();

    return res;
  };

  // ================= CREATE CATEGORY =================

  const createCategory = async (
    data: FormData,
  ) => {
    const res = await dispatch(
      createCategoryAction(data),
    ).unwrap();

    return res;
  };

  // ================= UPDATE CATEGORY =================

  const updateCategory = async (
    _id: string,
    data: FormData,
  ) => {
    const res = await dispatch(
      updateCategoryAction({
        _id,
        data,
      }),
    ).unwrap();

    return res;
  };

  // ================= DELETE CATEGORY =================

  const deleteCategory = async (
    _id: string,
  ) => {
    const res = await dispatch(
      deleteCategoryAction(_id),
    ).unwrap();

    return res;
  };

  return {
    category,
    categories,
    loading,
    error,
    pagination,

    getCategories,
    createCategory,
    updateCategory,
    deleteCategory,
  };
};