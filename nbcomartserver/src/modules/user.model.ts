import mongoose, { Schema, Document } from 'mongoose';
import { Role } from '../types/role';

export interface IUser extends Document {
  username: string;
  name: string;
  email: string;
  password: string;
  role: Role;
  avatar?: string;
  phone?: string;
  deliveryAddress?: string;
  deliveryLocation?: string;
  googleId?: string | null;
  otp?: string | null;
  otpExpiry?: Date | null;
  activationToken?: string | null;
  active: boolean;
  terms: boolean;
  isOnline?: boolean;
  lastSeen?: Date;
}

const UserSchema = new Schema<IUser>(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
      minlength: 8,
    },
    role: {
      type: String,
      enum: ['user', 'seller', 'admin'],
      default: 'user',
    },
    avatar: {
      type: String,
      default: '',
    },
    phone: { type: String },
    deliveryAddress: { type: String },
    deliveryLocation: {type: String},
    googleId: {
      type: String,
      default: null,
    },

    otp: { type: String, default: null },
    otpExpiry: { type: Date, default: null },
    activationToken: { type: String, default: null },

    active: {
      type: Boolean,
      default: false,
    },
    terms: {
      type: Boolean,
      default: false,
    },
     isOnline: {
      type: Boolean,
      default: true,
    },
    lastSeen: { type: Date, default: null },
  },
  { timestamps: true },
);

export default mongoose.model<IUser>('User', UserSchema);
