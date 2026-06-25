import mongoose, { Schema, Document } from 'mongoose';

export interface IDeliveryLocation extends Document {
  deliveryLocationId: string;
  title: string;
  isActive: boolean;
  isDeleted: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const DeliveryLocationSchema = new Schema<IDeliveryLocation>(
  {
    deliveryLocationId: {
      type: String,
      unique: true,
      lowercase: true,
      trim: true,
      required: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    isActive: {
      type: Boolean,
      default: true,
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

DeliveryLocationSchema.index({
  isActive: 1,
});

DeliveryLocationSchema.index({
  createdAt: -1,
});

export default mongoose.model<IDeliveryLocation>('DeliveryLocation', DeliveryLocationSchema);
