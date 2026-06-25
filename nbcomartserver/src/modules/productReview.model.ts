import mongoose, { Schema, Document } from 'mongoose';

export interface IProductReview extends Document {
  reviewId: string;

  product: mongoose.Types.ObjectId;

  user: mongoose.Types.ObjectId;

  rating: number;

  review: string;

  isDeleted: boolean;

  createdAt: Date;
  updatedAt: Date;
}

const ProductReviewSchema = new Schema<IProductReview>(
  {
    reviewId: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    product: {
      type: Schema.Types.ObjectId,
      ref: 'Product',
      required: true,
      index: true,
    },

    user: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },

    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
    },

    review: {
      type: String,
      required: true,
      trim: true,
      maxlength: 1000,
    },

    isDeleted: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  },
);

// One review per user per product
ProductReviewSchema.index(
  {
    product: 1,
    user: 1,
  },
  {
    unique: true,
  },
);



export default mongoose.model<IProductReview>(
  'ProductReview',
  ProductReviewSchema,
);