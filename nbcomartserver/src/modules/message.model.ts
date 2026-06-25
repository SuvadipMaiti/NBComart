import mongoose, { Schema, Document } from 'mongoose';

export interface IMessage extends Document {
  chat: mongoose.Types.ObjectId;

  sender: mongoose.Types.ObjectId;

  text: string;

  isRead: boolean;

  createdAt: Date;

  updatedAt: Date;
}

const MessageSchema = new Schema<IMessage>(
  {
    chat: {
      type: Schema.Types.ObjectId,
      ref: 'Chat',
      required: true,
      index: true,
    },

    sender: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },

    text: {
      type: String,
      required: true,
      trim: true,
    },

    isRead: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  },
);

// ================= INDEXES =================

MessageSchema.index({
  chat: 1,
  createdAt: -1,
});

MessageSchema.index({
  sender: 1,
});

export default mongoose.model<IMessage>('Message', MessageSchema);