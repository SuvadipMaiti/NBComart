import { Request, Response } from 'express';
import { SortOrder, Types } from 'mongoose';

import Product from '../modules/product.model';
import ProductReview from '../modules/productReview.model';

import { asyncHandler } from '../utils/asyncHandler';
import { ApiError } from '../utils/apiError';
import { ApiResponse } from '../utils/apiResponse';
import { generateSlugId } from '../utils/generateSlugId';

import {
  createReviewSchema,
  reviewQuerySchema,
} from '../validations/productReview.validation';

//# ================= UPDATE PRODUCT RATING =================

const updateProductRating = async (_id: Types.ObjectId) => {
  const stats = await ProductReview.aggregate([
    {
      $match: {
        product: new Types.ObjectId(_id),
        isDeleted: false,
      },
    },
    {
      $group: {
        _id: '$product',
        averageRating: { $avg: '$rating' },
        reviewCount: { $sum: 1 },
      },
    },
  ]);

  const avg = stats?.[0]?.averageRating ?? 0;
  const count = stats?.[0]?.reviewCount ?? 0;

  await Product.findByIdAndUpdate(_id, {
    averageRating: Number(avg.toFixed(1)),
    reviewCount: count,
  });
};

//# ================= CREATE / UPDATE REVIEW =================

export const createReview = asyncHandler(
  async (req: Request, res: Response) => {
    if (!req.user?._id) {
      throw new ApiError(401, 'Please login first');
    }
    const parsed = createReviewSchema.safeParse(req.body);

    if (!parsed.success) {
      throw new ApiError(
        400,
        parsed.error.issues.map((e) => e.message).join(', '),
      );
    }
    const { _id, rating, review } = parsed.data;

    // rating validation (IMPORTANT FIX)
    if (rating < 1 || rating > 5) {
      throw new ApiError(400, 'Rating must be between 1 and 5');
    }

    const product = await Product.findOne({
      _id,
      isDeleted: false,
    });
    if (!product) {
      throw new ApiError(404, 'Product not found');
    }

    const existingReview = await ProductReview.findOne({
      product: product._id,
      user: req.user._id,
    });
    // ================= UPDATE REVIEW =================
    if (existingReview) {
      existingReview.rating = rating;
      existingReview.review = review;
      existingReview.isDeleted = false;

      await existingReview.save();

      await updateProductRating(product._id);

      return res
        .status(200)
        .json(new ApiResponse(200, 'Review updated', existingReview));
    }
    // ================= CREATE REVIEW =================
    const reviewData = await ProductReview.create({
      reviewId: generateSlugId('pr', product._id.toString()),
      product: product._id,
      user: req.user._id,
      rating,
      review,
    });

    await updateProductRating(product._id);
    return res
      .status(201)
      .json(new ApiResponse(201, 'Review created', reviewData));
  },
);

//# ================= GET REVIEWS =================

export const getReviews = asyncHandler(async (req: Request, res: Response) => {
  const parsed = reviewQuerySchema.safeParse(req.query);

  if (!parsed.success) {
    throw new ApiError(
      400,
      parsed.error.issues.map((e) => e.message).join(', '),
    );
  }

  const { page, limit, sort } = parsed.data;

  const product = await Product.findOne({
    _id: req.params._id,
    isDeleted: false,
  });
  if (!product) {
    throw new ApiError(404, 'Product not found');
  }

  const safeLimit = Math.min(limit, 100);
  const skip = (page - 1) * safeLimit;

  const sortKey = sort || '-createdAt';

  const sortOption: Record<string, SortOrder> = sortKey.startsWith('-')
    ? { [sortKey.slice(1)]: -1 }
    : { [sortKey]: 1 };

  const filter = {
    product: product._id,
    isDeleted: false,
  };

  const reviews = await ProductReview.find(filter)
    .populate('user', 'name username avatar')
    .sort(sortOption)
    .skip(skip)
    .limit(safeLimit);

  const total = await ProductReview.countDocuments(filter);

  return res.status(200).json(
    new ApiResponse(200, 'Reviews fetched', {
      averageRating: product?.averageRating ?? 0,
      reviewCount: product.reviewCount ?? 0,
      reviews,
      pagination: {
        total,
        page,
        limit: safeLimit,
        pages: Math.ceil(total / safeLimit) || 1,
      },
    }),
  );
});

//# ================= DELETE REVIEW =================

export const deleteReview = asyncHandler(
  async (req: Request, res: Response) => {
    if (!req.user?._id) {
      throw new ApiError(401, 'Unauthorized');
    }

    const review = await ProductReview.findById(req.params._id);

    if (!review || review.isDeleted) {
      throw new ApiError(404, 'Review not found');
    }

    if (String(review.user) !== String(req.user._id)) {
      throw new ApiError(403, 'You can only delete your review');
    }

    review.isDeleted = true;
    await review.save();

    await updateProductRating(review.product);

    return res.status(200).json(new ApiResponse(200, 'Review deleted', null));
  },
);

export const getRatingSummary = asyncHandler(
  async (req: Request, res: Response) => {
    const product = await Product.findOne({
      _id: req.params._id,
      isDeleted: false,
    });

    if (!product) {
      throw new ApiError(404, 'Product not found');
    }
    console.log(product);
    return res.status(200).json(
      new ApiResponse(200, 'Rating summary fetched', {
        averageRating: product?.averageRating ?? 0,
        reviewCount: product.reviewCount ?? 0,
      }),
    );
  },
);

export default {
  createReview,
  getReviews,
  deleteReview,
  getRatingSummary,
};
