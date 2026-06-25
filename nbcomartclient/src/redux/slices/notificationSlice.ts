import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

import {
  getNotificationsApi,
  getUnreadCountApi,
  markNotificationReadApi,
  markAllNotificationsReadApi,
  deleteNotificationApi,
} from '@/services/notification.api';

import {
  ErrorResponseType,
  GetNotificationsParamsType,
  NotificationStateType,
} from '@/types/notification.types';

// ================= INITIAL STATE =================

const initialState: NotificationStateType = {
  notifications: [],

  unreadCount: 0,

  pagination: {
    total: 0,
    page: 1,
    limit: 10,
    pages: 1,
  },

  loading: false,

  error: null,
};

// ================= GET NOTIFICATIONS =================

export const getNotificationsAction = createAsyncThunk(
  'notification/getNotificationsAction',

  async (
    params: GetNotificationsParamsType = {},
    { rejectWithValue },
  ) => {
    try {
      return await getNotificationsApi(params);
    } catch (err: unknown) {
      const error = err as {
        response?: {
          data?: ErrorResponseType;
        };
      };

      return rejectWithValue(error?.response?.data);
    }
  },
);

// ================= GET UNREAD COUNT =================

export const getUnreadCountAction = createAsyncThunk(
  'notification/getUnreadCountAction',

  async (_, { rejectWithValue }) => {
    try {
      return await getUnreadCountApi();
    } catch (err: unknown) {
      const error = err as {
        response?: {
          data?: ErrorResponseType;
        };
      };

      return rejectWithValue(error?.response?.data);
    }
  },
);

// ================= MARK AS READ =================

export const markNotificationReadAction = createAsyncThunk(
  'notification/markNotificationReadAction',

  async (_id: string, { rejectWithValue }) => {
    try {
      return await markNotificationReadApi(_id);
    } catch (err: unknown) {
      const error = err as {
        response?: {
          data?: ErrorResponseType;
        };
      };

      return rejectWithValue(error?.response?.data);
    }
  },
);

// ================= MARK ALL AS READ =================

export const markAllNotificationsReadAction =
  createAsyncThunk(
    'notification/markAllNotificationsReadAction',

    async (_, { rejectWithValue }) => {
      try {
        return await markAllNotificationsReadApi();
      } catch (err: unknown) {
        const error = err as {
          response?: {
            data?: ErrorResponseType;
          };
        };

        return rejectWithValue(error?.response?.data);
      }
    },
  );

// ================= DELETE =================

export const deleteNotificationAction = createAsyncThunk(
  'notification/deleteNotificationAction',

  async (_id: string, { rejectWithValue }) => {
    try {
      return await deleteNotificationApi(_id);
    } catch (err: unknown) {
      const error = err as {
        response?: {
          data?: ErrorResponseType;
        };
      };

      return rejectWithValue(error?.response?.data);
    }
  },
);

// ================= SLICE =================

const notificationSlice = createSlice({
  name: 'notification',

  initialState,

  reducers: {},

  extraReducers: (builder) => {
    builder

      // ================= GET NOTIFICATIONS =================

      .addCase(
        getNotificationsAction.pending,
        (state) => {
          state.loading = true;
        },
      )
      .addCase(
        getNotificationsAction.fulfilled,
        (state, action) => {
          state.loading = false;

          state.notifications =
            action.payload.data.notifications;

          state.pagination =
            action.payload.data.pagination;
        },
      )
      .addCase(
        getNotificationsAction.rejected,
        (state, action) => {
          state.loading = false;
          state.error = action.payload as string;
        },
      )

      // ================= GET UNREAD COUNT =================

      .addCase(
        getUnreadCountAction.fulfilled,
        (state, action) => {
          state.unreadCount =
            action.payload.data.count;
        },
      )

      // ================= MARK AS READ =================

      .addCase(
        markNotificationReadAction.fulfilled,
        (state, action) => {
          const updated = action.payload.data;

          const index = state.notifications.findIndex(
            (item) => item._id === updated._id,
          );

          if (index !== -1) {
            state.notifications[index] = updated;
          }

          if (state.unreadCount > 0) {
            state.unreadCount -= 1;
          }
        },
      )

      // ================= MARK ALL AS READ =================

      .addCase(
        markAllNotificationsReadAction.fulfilled,
        (state) => {
          state.notifications =
            state.notifications.map((item) => ({
              ...item,
              isRead: true,
            }));

          state.unreadCount = 0;
        },
      )

      // ================= DELETE =================

      .addCase(
        deleteNotificationAction.fulfilled,
        (state, action) => {
          const deletedId =
            action.meta.arg;

          state.notifications =
            state.notifications.filter(
              (item) => item._id !== deletedId,
            );
        },
      );
  },
});

export default notificationSlice.reducer;