import {
  GetNotificationsParamsType,
} from '@/types/notification.types';

import api from './api';

// ================= GET NOTIFICATIONS =================

export const getNotificationsApi = async ({
  page = 1,
  limit = 10,
  search = '',
  sort = '-createdAt',
  type,
  isRead,
}: GetNotificationsParamsType = {}) => {
  const response = await api.get(
    '/notification',
    {
      params: {
        page,
        limit,
        search,
        sort,
        type,
        isRead,
      },
    },
  );

  return response.data;
};

// ================= GET UNREAD COUNT =================

export const getUnreadCountApi =
  async () => {
    const response = await api.get(
      '/notification/unread-count',
    );

    return response.data;
  };

// ================= MARK AS READ =================

export const markNotificationReadApi =
  async (_id: string) => {
    const response = await api.patch(
      `/notification/${_id}/read`,
    );

    return response.data;
  };

// ================= MARK ALL AS READ =================

export const markAllNotificationsReadApi =
  async () => {
    const response = await api.patch(
      '/notification/read-all',
    );

    return response.data;
  };

// ================= DELETE NOTIFICATION =================

export const deleteNotificationApi =
  async (_id: string) => {
    const response = await api.delete(
      `/notification/${_id}`,
    );

    return response.data;
  };