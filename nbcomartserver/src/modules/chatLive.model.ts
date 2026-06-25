import mongoose, { Schema, Document } from 'mongoose';

export interface IChatLive extends Document {
  receiver: mongoose.Types.ObjectId;
  chat: mongoose.Types.ObjectId;
}

const ChatLiveSchema = new Schema<IChatLive>(
  {
    receiver: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },

    chat: {
      type: Schema.Types.ObjectId,
      ref: 'Chat',
      required: true,
      index: true,
    },
  },
  {
    timestamps: true,
  },
);

// Prevent duplicate records
ChatLiveSchema.index(
  {
    receiver: 1,
    chat: 1,
  },
  {
    unique: true,
  },
);

export default mongoose.model<IChatLive>(
  'ChatLive',
  ChatLiveSchema,
);