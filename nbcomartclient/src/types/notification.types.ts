export type NotificationType = {
  _id: string;
  userId: string;

  title: string;
  message: string;

  type:
    | 'order'
    | 'message'
    | 'review'
    | 'system';

  isRead: boolean;
  link?: string;

  isDeleted?: boolean;

  createdAt?: string;
  updatedAt?: string;
};

export type GetNotificationsParamsType = {
  page?: number;
  limit?: number;
  search?: string;
  sort?: string;

  type?:
    | 'order'
    | 'message'
    | 'review'
    | 'system';

  isRead?: boolean;
};

export type PaginationType = {
  total: number;
  page: number;
  limit: number;
  pages: number;
};

export type ErrorResponseType = {
  success?: boolean;
  message?: string;
};

export type NotificationStateType = {
  notifications: NotificationType[];

  unreadCount: number;

  pagination: PaginationType;

  loading: boolean;

  error: string | null;
};