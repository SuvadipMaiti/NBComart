import { UserType } from './user.types';

// ================= REVIEW TYPE =================
export type ProductReviewType = {
  _id: string;

  reviewId: string;

  product: string; // product ObjectId (string in frontend)

  user: UserType;

  rating: number;

  review: string;

  isDeleted: boolean;

  createdAt?: string;
  updatedAt?: string;
};

// ================= RATING SUMMARY =================
export type RatingSummaryType = {
  averageRating: number;
  reviewCount: number;
};

// ================= GET REVIEWS PARAMS =================
export type GetReviewsParamsType = {
  _id: string;
  page?: number;
  limit?: number;
  sort?: string;
};

// ================= CREATE / UPDATE REVIEW =================
export type CreateReviewPayloadType = {
  _id: string;
  rating: number;
  review?: string;
};

// ================= REVIEW STATE =================
export type ProductReviewStateType = {
  reviews: ProductReviewType[];
  ratingSummary: RatingSummaryType;

  loading: boolean;
  error: string | null;
};