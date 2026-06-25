import mongoose, { Schema, Document } from 'mongoose';

export interface IOrderItem {
  product: mongoose.Types.ObjectId;
  variant: mongoose.Types.ObjectId;
  quantity: number;
  price: number;
}

export interface IOrderGroup {
  shop: mongoose.Types.ObjectId;
  items: IOrderItem[];
}

export interface IOrder extends Document {
  orderId: string;

  user: mongoose.Types.ObjectId;
  shop: mongoose.Types.ObjectId;
  groups: IOrderGroup[];

  paymentMethod: 'cod';
  paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded';

  paymentIntentId?: string;

  status: 'pending' |
      'confirmed' |
      'packaged' |
      'shipped' |
      'out_for_delivery' |
      'delivered' |
      'cancelled' |
      'refund_requested' |
      'refund_approved' |
      'refunded' |
      'replace_requested' |
      'replace_approved' |
      'replaced';

  deliveryAddress: string;
  deliveryLocation: string;
  phone: string;

  totalAmount: number;

  currency: string;
}

const OrderSchema = new Schema<IOrder>(
  {
    orderId: {
      type: String,
      unique: true,
    },

    user: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    shop: {
      type: Schema.Types.ObjectId,
      ref: 'Shop',
      required: true,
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
              required: true,
              min: 1,
            },

            price: {
              type: Number,
              required: true,
            },
          },
        ],
      },
    ],

    paymentMethod: {
      type: String,
      enum: ['cod'],
      required: true,
    },

    paymentStatus: {
      type: String,
      enum: ['pending', 'paid', 'failed', 'refunded'],
      default: 'pending',
    },

    paymentIntentId: {
      type: String,
    },

    status: {
      type: String,
      enum: [
      'pending',
      'confirmed',
      'packaged',
      'shipped',
      'out_for_delivery',
      'delivered',
      'cancelled',
      'refund_requested',
      'refund_approved',
      'refunded',
      'replace_requested',
      'replace_approved',
      'replaced',
    ],
      default: 'pending',
    },

    deliveryAddress: {
      type: String,
      required: true,
    },
    deliveryLocation: {
      type: String,
      required: true,
    },
    phone: {
      type: String,
      required: true,
    },
    totalAmount: {
      type: Number,
      required: true,
    },

    currency: {
      type: String,
      default: 'INR',
    },
  },
  { timestamps: true },
);

export default mongoose.model<IOrder>('Order', OrderSchema);
