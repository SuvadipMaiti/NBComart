import mongoose, { Schema, Document, Types } from 'mongoose';

export interface IChat extends Document {
  chatId: string;

  users: mongoose.Types.ObjectId[];

  lastMessage?: string;

  lastMessageAt?: Date;

  isActive: boolean;

  createdAt: Date;

  updatedAt: Date;
}

const ChatSchema = new Schema<IChat>(
  {
    chatId: {
      type: String,
      unique: true,
      lowercase: true,
      trim: true,
      required: true,
    },
    users: [
      {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true,
      },
    ],

    lastMessage: {
      type: String,
      trim: true,
      default: '',
    },

    lastMessageAt: {
      type: Date,
      default: Date.now,
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  },
);

// ================= INDEXES =================

ChatSchema.index({
  users: 1,
});

ChatSchema.index({
  updatedAt: -1,
});

export default mongoose.model<IChat>('Chat', ChatSchema);