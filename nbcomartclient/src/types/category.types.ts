export type CategoryType = {
  _id: string;
  categoryId?: string;
  name: string;
  isActive: boolean;
  images: string[];
};

export type GetCategoriesParamsType = {
  page?: number;
  limit?: number;
  search?: string;
  sort?: string;
  append?: boolean;
};

export type PaginationType = {
  total: number;
  page: number;
  limit: number;
  pages: number;
}

export type ErrorResponseType = {
  success?: boolean;
  message?: string;
}

export type CategoryStateType = {
  category: CategoryType | null;
  categories: CategoryType[];
  pagination: PaginationType;
  loading: boolean;
  error: string | null;
}