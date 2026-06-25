import { z } from 'zod';

// ================= CREATE / UPDATE REVIEW =================
export const createReviewSchema = z.object({
  _id: z
    .string({
      required_error: 'Product is required',
    })
    .min(1, 'Product is required'),

  rating: z
    .coerce
    .number({
      required_error: 'Rating is required',
      invalid_type_error: 'Rating must be a number',
    })
    .min(1, 'Rating must be between 1 and 5')
    .max(5, 'Rating must be between 1 and 5'),

  review: z
    .string()
    .trim()
    .max(1000, 'Review cannot exceed 1000 characters')
    .optional()
    .default(''),
});

// ================= GET REVIEWS QUERY =================
export const reviewQuerySchema = z.object({
  page: z
    .coerce
    .number()
    .min(1, 'Page must be at least 1')
    .default(1),

  limit: z
    .coerce
    .number()
    .min(1, 'Limit must be at least 1')
    .max(100, 'Limit cannot exceed 100')
    .default(10),

  sort: z
    .string()
    .optional()
    .default('-createdAt'),
});

