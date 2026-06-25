import { UserType } from "./user.types";

export type JobUserType = {
  _id: string;

  name: string;

  username?: string;

  avatar?: string;
};

export type JobResponseLikeType = {
  user: string;
};

export type JobResponseType = {
  _id: string;

  user: JobUserType;

  jobResponse: string;

  likes: JobResponseLikeType[];

  isActive: boolean;

  createdAt: string;

  updatedAt: string;
};

export type JobListingType = {
  _id: string;

  listingId?: string;

  title: string;
  description: string;
  imagelink: string;

  adTitle?: string;

  adDescription?: string;

  adLink?: string;

  jobResponses: JobResponseType[];

  createdBy: UserType;

  isActive: boolean;

  createdAt: string;

  updatedAt: string;
};

// ================= QUERY PARAMS =================

export type GetJobListingsParamsType = {
  _id?: string;
  
  page?: number;

  limit?: number;

  search?: string;

  sort?: string;
};

export type GetJobsListingwiseParamsType = {
  _id?: string;

  page?: number;

  limit?: number;

  search?: string;

  sort?: string;
};

// ================= PAGINATION =================

export type PaginationType = {
  total: number;

  page: number;

  limit: number;

  pages: number;
};

// ================= ERROR =================

export type ErrorResponseType = {
  success?: boolean;

  message?: string;
};

// ================= REDUX STATE =================

export type JobStateType = {
  listing: JobListingType | null;

  listings: JobListingType[];

  jobResponses: JobResponseType[];

  pagination: PaginationType;

  loading: boolean;

  error: string | null;
};


