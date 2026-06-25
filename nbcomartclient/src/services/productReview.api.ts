import { GetReviewsParamsType } from '@/types/productReview.types';
import api from './api';

// ================= GET REVIEWS + RATING =================
export const getReviewsApi = async ({
  _id,
  page = 1,
  limit = 10,
  sort = '-createdAt',
}: GetReviewsParamsType) => {
  const response = await api.get(`/product-review/product/${_id}`, {
    params: {
      page,
      limit,
      sort,
    },
  });

  return response.data;
};

// ================= GET RATING SUMMARY ONLY =================
export const getRatingSummaryApi = async (_id: string) => {
  const response = await api.get(
    `/product-review/product/${_id}/rating`
  );

  return response.data;
};

// ================= CREATE OR UPDATE REVIEW =================
export const createReviewApi = async (data: {
  _id: string;
  rating: number;
  review?: string;
}) => {
  const response = await api.post('/product-review', data);

  return response.data;
};

// ================= DELETE REVIEW =================
export const deleteReviewApi = async (_id: string) => {
  const response = await api.delete(`/product-review/${_id}`);

  return response.data;
};