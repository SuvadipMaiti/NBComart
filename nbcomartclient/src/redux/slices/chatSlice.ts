import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

import {
  getChatsApi,
  getChatApi,
  getUserChatsApi,
  createChatApi,
  sendMessageApi,
  deleteMessageApi,
  deleteChatApi,
  checkChatLiveApi,
} from '@/services/chat.api';

import {
  ChatStateType,
  ErrorResponseType,
  GetChatsParamsType,
} from '@/types/chat.types';

// ================= INITIAL STATE =================

const initialState: ChatStateType = {
  chat: null,

  chats: [],

  chatLive: [],

  userChats: [],

  pagination: {
    total: 0,
    page: 1,
    limit: 10,
    pages: 1,
  },

  loading: false,

  error: null,
};

// ================= GET CHATS =================

export const getChatsAction = createAsyncThunk(
  'chat/getChatsAction',

  async (
    {
      page = 1,
      limit = 10,
      search = '',
      sort = '-updatedAt',
    }: GetChatsParamsType = {},

    { rejectWithValue },
  ) => {
    try {
      return await getChatsApi({
        page,
        limit,
        search,
        sort,
      });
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

// ================= GET SINGLE CHAT =================

export const getChatAction = createAsyncThunk(
  'chat/getChatAction',

  async (
    {
      receiver,
      page = 1,
      limit = 10,
      search = '',
      sort = '-updatedAt',
    }: GetChatsParamsType = {},
    { rejectWithValue },
  ) => {
    try {
      return await getChatApi({
        receiver,
        page,
        limit,
        search,
        sort,
      });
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

// ================= GET USER CHATS =================

export const getUserChatsAction = createAsyncThunk(
  'chat/getUserChatsAction',

  async (
    {
      page = 1,
      limit = 10,
      search = '',
      sort = '-updatedAt',
    }: GetChatsParamsType = {},
    { rejectWithValue },
  ) => {
    try {
      return await getUserChatsApi({
        page,
        limit,
        search,
        sort,
      });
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

// ================= CREATE CHAT =================

export const createChatAction = createAsyncThunk(
  'chat/createChatAction',

  async (
    data: {
      userId: string;
    },

    { rejectWithValue },
  ) => {
    try {
      return await createChatApi(data);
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

// ================= SEND MESSAGE =================

export const sendMessageAction = createAsyncThunk(
  'chat/sendMessageAction',

  async (
    data: {
      chatId: string;
      text: string;
    },

    { rejectWithValue },
  ) => {
    try {
      return await sendMessageApi(data);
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

// ================= DELETE MESSAGE =================

export const deleteMessageAction = createAsyncThunk(
  'chat/deleteMessageAction',

  async (messageId: string, { rejectWithValue }) => {
    try {
      return await deleteMessageApi(messageId);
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

// ================= DELETE CHAT =================

export const deleteChatAction = createAsyncThunk(
  'chat/deleteChatAction',

  async (_id: string, { rejectWithValue }) => {
    try {
      return await deleteChatApi(_id);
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

// ================= DELETE CHAT =================

export const checkChatLiveAction = createAsyncThunk(
  'chat/checkChatLiveAction',

  async (
    data: {
      receiver: string;
      chat: string;
    },
    { rejectWithValue },
  ) => {
    try {
      return await checkChatLiveApi(data);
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

const chatSlice = createSlice({
  name: 'chat',

  initialState,

  reducers: {},

  extraReducers: (builder) => {
    builder

      //# ================= GET CHATS =================

      .addCase(getChatsAction.pending, (state) => {
        state.loading = true;
      })

      .addCase(getChatsAction.fulfilled, (state, action) => {
        state.loading = false;

        state.chats = action.payload.data.chats;

        state.pagination = action.payload.data.pagination;
      })

      .addCase(getChatsAction.rejected, (state, action) => {
        state.loading = false;

        state.error = action.payload as string;
      })

      //# ================= GET SINGLE CHAT =================

      .addCase(getChatAction.pending, (state) => {
        state.loading = true;
      })

      .addCase(getChatAction.fulfilled, (state, action) => {
        state.loading = false;

        state.chat = action.payload.data;
      })

      .addCase(getChatAction.rejected, (state, action) => {
        state.loading = false;

        state.error = action.payload as string;
      })

      //# ================= GET USER CHATS =================

      .addCase(getUserChatsAction.pending, (state) => {
        state.loading = true;
      })

      .addCase(getUserChatsAction.fulfilled, (state, action) => {
        state.loading = false;
        state.userChats = action.payload.data.users;
        state.pagination = action.payload.data.pagination;
      })

      .addCase(getUserChatsAction.rejected, (state, action) => {
        state.loading = false;

        state.error = action.payload as string;
      })

      //# ================= CREATE CHAT =================

      .addCase(createChatAction.pending, (state) => {
        state.loading = true;

        state.error = null;
      })

      .addCase(createChatAction.fulfilled, (state, action) => {
        state.loading = false;

        state.chat = action.payload.data;
      })

      .addCase(createChatAction.rejected, (state, action) => {
        state.loading = false;

        state.error = action.payload as string;
      })

      //# ================= SEND MESSAGE =================

      .addCase(sendMessageAction.pending, (state) => {
        state.loading = true;

        state.error = null;
      })

      .addCase(sendMessageAction.fulfilled, (state, action) => {
        state.loading = false;

        state.chat = action.payload.data;
      })

      .addCase(sendMessageAction.rejected, (state, action) => {
        state.loading = false;

        state.error = action.payload as string;
      })

      //# ================= DELETE MESSAGE =================

      .addCase(deleteMessageAction.pending, (state) => {
        state.loading = true;

        state.error = null;
      })

      .addCase(deleteMessageAction.fulfilled, (state, action) => {
        state.loading = false;

        state.chat = action.payload.data;
      })

      .addCase(deleteMessageAction.rejected, (state, action) => {
        state.loading = false;

        state.error = action.payload as string;
      })

      //# ================= DELETE CHAT =================

      .addCase(deleteChatAction.pending, (state) => {
        state.loading = true;

        state.error = null;
      })

      .addCase(deleteChatAction.fulfilled, (state, action) => {
        state.loading = false;
        state.chat = action.payload.data;
      })

      .addCase(deleteChatAction.rejected, (state, action) => {
        state.loading = false;

        state.error = action.payload as string;
      })
      //# ================= GET LIVE CHAT =================
      .addCase(checkChatLiveAction.pending, (state) => {
        state.loading = true;

        state.error = null;
      })
      .addCase(checkChatLiveAction.fulfilled, (state, action) => {
        state.loading = false;
        state.chatLive = action.payload.data;
      })
      .addCase(checkChatLiveAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export default chatSlice.reducer;
