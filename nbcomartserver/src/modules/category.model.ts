import mongoose, { Schema, Document } from 'mongoose';

export interface ICategory extends Document {
  categoryId: string;
  name: string;
  isActive: boolean;
  isDeleted: boolean;
  images: string[];
  createdAt: Date;
  updatedAt: Date;
}

const CategorySchema = new Schema<ICategory>(
  {
    categoryId: {
      type: String,
      unique: true,
      lowercase: true,
      trim: true,
      required: true,
    },
    name: {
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

CategorySchema.index({
  isActive: 1,
});

CategorySchema.index({
  createdAt: -1,
});

export default mongoose.model<ICategory>('Category', CategorySchema);
