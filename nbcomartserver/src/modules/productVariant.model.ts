import mongoose, { Schema, Document } from 'mongoose';

export interface IProductVariant extends Document {
  productVariantId: string;
  product: mongoose.Types.ObjectId;
  sku: string;
  color?: string;
  size?: string;
  weight?: number;
  unit?: string;
  price: number;
  discountedPrice?: number;
  variantDeliveryPrice?: number;
  stock: number;
  maxOrderQuantity?: number;
  isAvailable: boolean;
  isDeleted: boolean;
  images: string[];
  createdAt: Date;
  updatedAt: Date;
}

const ProductVariantSchema = new Schema<IProductVariant>(
  {
    productVariantId: {
      type: String,
      unique: true,
      lowercase: true,
      trim: true,
      required: true,
    },
    product: {
      type: Schema.Types.ObjectId,
      ref: 'Product',
      required: true,
      index: true,
    },
    sku: {
      type: String,
      required: true,
      trim: true,
      uppercase: true,
    },
    color: {
      type: String,
      trim: true,
      default: '',
    },
    size: {
      type: String,
      trim: true,
      default: '',
    },
    weight: {
      type: Number,
    },
    unit: {
      type: String,
      trim: true,
      lowercase: true,
    },
    price: {
      type: Number,
      required: true,
      min: 1,
    },
    discountedPrice: {
      type: Number,
      min: 0,
    },
    variantDeliveryPrice: {
      type: Number,
      min: 0,
    },
    stock: {
      type: Number,
      required: true,
      default: 0,
      min: 0,
    },
    maxOrderQuantity: {
      type: Number,
      default: 10,
      min: 1,
    },
    isAvailable: {
      type: Boolean,
      default: true,
    },
    isDeleted: {
      type: Boolean,
      default: false,
    },
    images: [
      {
        type: String,
        default: [],
      },
    ],
  },
  {
    timestamps: true,
  },
);

ProductVariantSchema.index({ color: 'text', size: 'text', sku: 'text' });

ProductVariantSchema.index({
  isAvailable: 1,
});

ProductVariantSchema.index({
  createdAt: -1,
});

export default mongoose.model<IProductVariant>(
  'ProductVariant',
  ProductVariantSchema,
);
