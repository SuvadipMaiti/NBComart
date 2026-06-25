import mongoose, { Schema, Document } from 'mongoose';

export interface ICartItem {
  product: mongoose.Types.ObjectId;
  variant: mongoose.Types.ObjectId;
  quantity: number;
}

export interface ICartGroup {
  shop: mongoose.Types.ObjectId;
  items: ICartItem[];
}

export interface ICart extends Document {
  user: mongoose.Types.ObjectId;
  groups: ICartGroup[];
}

const CartSchema = new Schema<ICart>(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },

    groups: [
      {
        shop: {
          type: Schema.Types.ObjectId,
          ref: 'Shop',
          required: true,
        },

        items: [
          {
            product: {
              type: Schema.Types.ObjectId,
              ref: 'Product',
              required: true,
            },

            variant: {
              type: Schema.Types.ObjectId,
              ref: 'ProductVariant',
              required: true,
            },

            quantity: {
              type: Number,
              default: 1,
              min: 1,
            },
          },
        ],
      },
    ],
  },
  {
    timestamps: true,
  },
);

export default mongoose.model<ICart>('Cart', CartSchema);
