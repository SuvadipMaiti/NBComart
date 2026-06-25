import { useAppDispatch } from '@/redux/hooks';

import {
  getReviewsAction,
  getRatingSummaryAction,
  createReviewAction,
  deleteReviewAction,
} from '@/redux/slices/productReviewSlice';

import { GetReviewsParamsType } from '@/types/productReview.types';


export const useProductReview = () => {
  const dispatch = useAppDispatch();

  // ================= GET REVIEWS =================
  const getReviews = async ({
    _id,
    page = 1,
    limit = 10,
    sort = '-createdAt',
  }: GetReviewsParamsType) => {
    const res = await dispatch(
      getReviewsAction({
        _id,
        page,
        limit,
        sort,
      }),
    ).unwrap();

    return res;
  };

  // ================= GET RATING SUMMARY =================
  const getRatingSummary = async (_id: string) => {
    const res = await dispatch(
      getRatingSummaryAction(_id),
    ).unwrap();

    return res;
  };

  // ================= CREATE / UPDATE REVIEW =================
  const createReview = async (data: {
    _id: string;
    rating: number;
    review?: string;
  }) => {
    const res = await dispatch(
      createReviewAction(data),
    ).unwrap();

    return res;
  };

  // ================= DELETE REVIEW =================
  const deleteReview = async (_id: string) => {
    const res = await dispatch(
      deleteReviewAction(_id),
    ).unwrap();

    return res;
  };

  return {
    getReviews,
    getRatingSummary,
    createReview,
    deleteReview,
  };
};