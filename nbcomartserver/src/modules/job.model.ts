import mongoose, { Schema, Document, Types } from 'mongoose';

//# ================= INTERFACES =================

export interface IJobResponseLike {
  user: mongoose.Types.ObjectId;
}

export interface IJobResponse {
  _id?: Types.ObjectId;

  user: mongoose.Types.ObjectId;

  jobResponse: string;

  likes: mongoose.Types.ObjectId[];

  isActive: boolean;

  createdAt?: Date;

  updatedAt?: Date;
}

export interface IJobListing extends Document {
  listingId: string;

  title: string;
  description: string;
  imagelink: string;

  adTitle?: string;

  adDescription?: string;

  adLink?: string;

  createdBy: mongoose.Types.ObjectId;

  jobResponses: IJobResponse[];

  isActive: boolean;

  createdAt: Date;

  updatedAt: Date;
}

//# ================= JOB Response SCHEMA =================

const JobResponseSchema = new Schema<IJobResponse>(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },

    jobResponse: {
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

//# ================= JOB LISTING SCHEMA =================

const JobListingSchema = new Schema<IJobListing>(
  {
    listingId: {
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

    jobResponses: {
      type: [JobResponseSchema],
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

JobListingSchema.index({
  title: 'text',
});

JobListingSchema.index({
  createdBy: 1,
});

JobListingSchema.index({
  createdAt: -1,
});

JobListingSchema.index({
  updatedAt: -1,
});

export default mongoose.model<IJobListing>('JobListing', JobListingSchema);
