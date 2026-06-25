import mongoose, { Schema, Document } from 'mongoose';

export interface ISlider extends Document {
  sliderId: string;
  title: string;
  description: string;
  isActive: boolean;
  isDeleted: boolean;
  images: string[];
  createdAt: Date;
  updatedAt: Date;
}

const SliderSchema = new Schema<ISlider>(
  {
    sliderId: {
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
    description: {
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

SliderSchema.index({
  isActive: 1,
});

SliderSchema.index({
  createdAt: -1,
});

export default mongoose.model<ISlider>('Slider', SliderSchema);
