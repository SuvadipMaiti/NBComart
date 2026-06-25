import mongoose, { Schema, Document, Types } from 'mongoose';

//# ================= INTERFACES =================

export interface IJokeLike {
  user: mongoose.Types.ObjectId;
}

export interface IJoke {
  _id?: Types.ObjectId;

  user: mongoose.Types.ObjectId;

  joke: string;

  likes: mongoose.Types.ObjectId[];

  isActive: boolean;

  createdAt?: Date;

  updatedAt?: Date;
}

export interface IJokeTopic extends Document {
  topicId: string;

  title: string;
  description: string;
  imagelink: string;

  adTitle?: string;

  adDescription?: string;

  adLink?: string;

  createdBy: mongoose.Types.ObjectId;

  jokes: IJoke[];

  isActive: boolean;

  createdAt: Date;

  updatedAt: Date;
}

//# ================= JOKE MESSAGE SCHEMA =================

const JokeSchema = new Schema<IJoke>(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },

    joke: {
      type: String,
      required: true,
      trim: true,
    },
    likes: {
      type: [Schema.Types.ObjectId],
      ref: 'User',
      default: [],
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

//# ================= JOKE TOPIC SCHEMA =================

const JokeTopicSchema = new Schema<IJokeTopic>(
  {
    topicId: {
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
    imagelink: {
      type: String,
      required: false,
      trim: true,
    },
    adTitle: {
      type: String,
      trim: true,
      default: '',
    },

    adDescription: {
      type: String,
      trim: true,
      default: '',
    },

    adLink: {
      type: String,
      trim: true,
      default: '',
    },

    createdBy: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },

    jokes: {
      type: [JokeSchema],
      default: [],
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

//# ================= INDEXES =================

JokeTopicSchema.index({
  title: 'text',
});

JokeTopicSchema.index({
  createdBy: 1,
});

JokeTopicSchema.index({
  createdAt: -1,
});

JokeTopicSchema.index({
  updatedAt: -1,
});

export default mongoose.model<IJokeTopic>('JokeTopic', JokeTopicSchema);
