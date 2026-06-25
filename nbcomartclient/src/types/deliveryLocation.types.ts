export type DeliveryLocationType = {
  _id: string;
  deliveryLocationId?: string;
  title: string;
  isActive: boolean;
};

export type GetDeliveryLocationsParamsType = {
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

export type DeliveryLocationStateType = {
  deliveryLocation: DeliveryLocationType | null;
  deliveryLocations: DeliveryLocationType[];
  pagination: PaginationType;
  loading: boolean;
  error: string | null;
}