import { UserType } from "./user.types";

export type JokeUserType = {
  _id: string;

  name: string;

  username?: string;

  avatar?: string;
};

export type JokeLikeType = {
  user: string;
};

export type JokeType = {
  _id: string;

  user: JokeUserType;

  joke: string;

  likes: JokeLikeType[];

  isActive: boolean;

  createdAt: string;

  updatedAt: string;
};

export type JokeTopicType = {
  _id: string;

  topicId?: string;

  title: string;
  description: string;
  imagelink: string;

  adTitle?: string;

  adDescription?: string;

  adLink?: string;

  jokes: JokeType[];

  createdBy: UserType;

  isActive: boolean;

  createdAt: string;

  updatedAt: string;
};

// ================= QUERY PARAMS =================

export type GetJokeTopicsParamsType = {
  _id?: string;
  
  page?: number;

  limit?: number;

  search?: string;

  sort?: string;
};

export type GetJokesTopicwiseParamsType = {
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

export type JokeStateType = {
  topic: JokeTopicType | null;

  topics: JokeTopicType[];

  jokes: JokeType[];

  pagination: PaginationType;

  loading: boolean;

  error: string | null;
};


