import mongoose, { Schema, Document } from 'mongoose';

export interface IShop extends Document {
  shopId: string;
  name: string;
  description?: string;
  phone?: string;
  images: string[];
  owner: mongoose.Types.ObjectId;
  email: string;
  baseDeliveryCharge: number;
  deliveryLocation: string;
  isDeliveryAvailable: boolean;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  isDeleted: boolean;
}

const ShopSchema = new Schema<IShop>(
  {
    shopId: {
      type: String,
      unique: true,
      lowercase: true,
      trim: true,
      required: true,
    },
    name: { type: String, required: true },
    description: { type: String, default: '' },
    images: [
      {
        type: String,
        default: [],
      },
    ],
    owner: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    baseDeliveryCharge: {
      type: Number,
      default: 20,
    },
    deliveryLocation: {
      type: String,
      default: '',
    },
    isDeliveryAvailable: {
      type: Boolean,
      default: true,
    },
    isActive: { type: Boolean, default: true },
    isDeleted: { type: Boolean, default: false },
  },
  { timestamps: true },
);

// search index
ShopSchema.index({ name: 'text' });

export default mongoose.model<IShop>('Shop', ShopSchema);
