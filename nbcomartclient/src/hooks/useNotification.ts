import { useAppDispatch, useAppSelector } from '@/redux/hooks';

import {
  getNotificationsAction,
  getUnreadCountAction,
  markNotificationReadAction,
  markAllNotificationsReadAction,
  deleteNotificationAction,
} from '@/redux/slices/notificationSlice';

import { GetNotificationsParamsType } from '@/types/notification.types';

export const useNotification = () => {
  const dispatch = useAppDispatch();

  // ================= REDUX STATE =================

  const {
    notifications,
    unreadCount,
    loading,
    error,
    pagination,
  } = useAppSelector(
    (state) => state.notificationReducer,
  );

  // ================= GET NOTIFICATIONS =================

  const getNotifications = async ({
    page = 1,
    limit = 10,
    search = '',
    sort = '-createdAt',
    type,
    isRead,
  }: GetNotificationsParamsType = {}) => {
    const res = await dispatch(
      getNotificationsAction({
        page,
        limit,
        search,
        sort,
        type,
        isRead,
      }),
    ).unwrap();

    return res;
  };

  // ================= GET UNREAD COUNT =================

  const getUnreadCount = async () => {
    const res = await dispatch(
      getUnreadCountAction(),
    ).unwrap();

    return res;
  };

  // ================= MARK AS READ =================

  const markAsRead = async (
    _id: string,
  ) => {
    const res = await dispatch(
      markNotificationReadAction(_id),
    ).unwrap();

    return res;
  };

  // ================= MARK ALL AS READ =================

  const markAllAsRead = async () => {
    const res = await dispatch(
      markAllNotificationsReadAction(),
    ).unwrap();

    return res;
  };

  // ================= DELETE NOTIFICATION =================

  const deleteNotification = async (
    _id: string,
  ) => {
    const res = await dispatch(
      deleteNotificationAction(_id),
    ).unwrap();

    return res;
  };

  return {
    notifications,
    unreadCount,
    loading,
    error,
    pagination,

    getNotifications,
    getUnreadCount,
    markAsRead,
    markAllAsRead,
    deleteNotification,
  };
};