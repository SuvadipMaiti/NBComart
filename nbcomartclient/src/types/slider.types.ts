export type SliderType = {
  _id: string;
  sliderId?: string;
  title: string;
  description: string;
  isActive: boolean;
  images: string[];
};

export type GetSlidersParamsType = {
  page?: number;
  limit?: number;
  search?: string;
  sort?: string;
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

export type SliderStateType = {
  slider: SliderType | null;
  sliders: SliderType[];
  pagination: PaginationType;
  loading: boolean;
  error: string | null;
}