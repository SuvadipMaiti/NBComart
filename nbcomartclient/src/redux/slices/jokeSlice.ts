import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

import {
  getJokeTopicsApi,
  getJokeTopicApi,
  getJokesTopicwiseApi,
  createJokeTopicApi,
  updateJokeTopicApi,
  createJokeApi,
  jokeLikeApi,
  deleteJokeApi,
  deleteJokeTopicApi,
} from '@/services/joke.api';

import {
  JokeStateType,
  ErrorResponseType,
  GetJokeTopicsParamsType,
  GetJokesTopicwiseParamsType,
} from '@/types/joke.types';

// ================= INITIAL STATE =================

const initialState: JokeStateType = {
  topic: null,

  topics: [],

  jokes: [],

  pagination: {
    total: 0,
    page: 1,
    limit: 10,
    pages: 1,
  },

  loading: false,

  error: null,
};

// ================= GET JOKE TOPICS =================

export const getJokeTopicsAction = createAsyncThunk(
  'joke/getJokeTopicsAction',

  async (
    {
      page = 1,
      limit = 10,
      search = '',
      sort = '-updatedAt',
    }: GetJokeTopicsParamsType = {},

    { rejectWithValue },
  ) => {
    try {
      return await getJokeTopicsApi({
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

// ================= GET JOKE TOPIC =================

export const getJokeTopicAction = createAsyncThunk(
  'joke/getJokeTopicAction',

  async (
    {
      topicId
    }: {
      topicId: string;
    },

    { rejectWithValue },
  ) => {
    try {
      return await getJokeTopicApi({
        topicId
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

// ================= GET JOKES TOPICWISE =================

export const getJokesTopicwiseAction = createAsyncThunk(
  'joke/getJokesTopicwiseAction',

  async (
    {
      _id,
      page = 1,
      limit = 10,
      search = '',
      sort = '-createdAt',
    }: GetJokesTopicwiseParamsType,

    { rejectWithValue },
  ) => {
    try {
      return await getJokesTopicwiseApi(_id as string, {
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

// ================= CREATE JOKE TOPIC =================

export const createJokeTopicAction = createAsyncThunk(
  'joke/createJokeTopicAction',

  async (
    data: {
      title: string;
      description: string;
      imagelink: string;
      adTitle?: string;
      adDescription?: string;
      adLink?: string;
    },

    { rejectWithValue },
  ) => {
    try {
      return await createJokeTopicApi(data);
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

// ================= UPDATE JOKE TOPIC =================

export const updateJokeTopicAction = createAsyncThunk(
  'joke/updateJokeTopicAction',

  async (
    data: {
      _id: string;
      title: string;
      description: string;
      imagelink: string;
      adTitle?: string;
      adDescription?: string;
      adLink?: string;
    },

    { rejectWithValue },
  ) => {
    try {
      return await updateJokeTopicApi(data);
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

// ================= CREATE JOKE =================

export const createJokeAction = createAsyncThunk(
  'joke/createJokeAction',

  async (
    data: {
      _id: string;
      joke: string;
    },

    { rejectWithValue },
  ) => {
    try {
      return await createJokeApi(data);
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

// ================= LIKE / UNLIKE JOKE =================

export const jokeLikeAction = createAsyncThunk(
  'joke/jokeLikeAction',

  async (_id: string, { rejectWithValue }) => {
    try {
      return await jokeLikeApi(_id);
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

// ================= DELETE JOKE =================

export const deleteJokeAction = createAsyncThunk(
  'joke/deleteJokeAction',

  async (_id: string, { rejectWithValue }) => {
    try {
      return await deleteJokeApi(_id);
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

// ================= DELETE JOKE TOPIC =================

export const deleteJokeTopicAction = createAsyncThunk(
  'joke/deleteJokeTopicAction',

  async (_id: string, { rejectWithValue }) => {
    try {
      return await deleteJokeTopicApi(_id);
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

const jokeSlice = createSlice({
  name: 'joke',

  initialState,

  reducers: {},

  extraReducers: (builder) => {
    builder

      //# ================= GET JOKE TOPICS =================

      .addCase(getJokeTopicsAction.pending, (state) => {
        state.loading = true;
      })

      .addCase(getJokeTopicsAction.fulfilled, (state, action) => {
        state.loading = false;
        state.topics = action.payload.data.topics;
        state.pagination = action.payload.data.pagination;
      })

      .addCase(getJokeTopicsAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      //# ================= GET JOKE TOPIC =================

      .addCase(getJokeTopicAction.pending, (state) => {
        state.loading = true;
      })

      .addCase(getJokeTopicAction.fulfilled, (state, action) => {
        state.loading = false;
        state.topic = action.payload.data.topic;
      })

      .addCase(getJokeTopicAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      //# ================= GET JOKES TOPICWISE =================

      .addCase(getJokesTopicwiseAction.pending, (state) => {
        state.loading = true;
      })

      .addCase(getJokesTopicwiseAction.fulfilled, (state, action) => {
        state.loading = false;
        state.topic = action.payload.data.topic;
        state.jokes = action.payload.data.jokes;
        state.pagination = action.payload.data.pagination;
      })

      .addCase(getJokesTopicwiseAction.rejected, (state, action) => {
        state.loading = false;

        state.error = action.payload as string;
      })

      //# ================= CREATE JOKE TOPIC =================

      .addCase(createJokeTopicAction.pending, (state) => {
        state.loading = true;

        state.error = null;
      })

      .addCase(createJokeTopicAction.fulfilled, (state, action) => {
        state.loading = false;

        state.topic = action.payload.data;
      })

      .addCase(createJokeTopicAction.rejected, (state, action) => {
        state.loading = false;

        state.error = action.payload as string;
      })

      //# ================= CREATE JOKE =================

      .addCase(createJokeAction.pending, (state) => {
        state.loading = true;

        state.error = null;
      })

      .addCase(createJokeAction.fulfilled, (state, action) => {
        state.loading = false;

        state.topic = action.payload.data;
      })

      .addCase(createJokeAction.rejected, (state, action) => {
        state.loading = false;

        state.error = action.payload as string;
      })

      //# ================= LIKE / UNLIKE JOKE =================

      .addCase(jokeLikeAction.pending, (state) => {
        state.loading = true;

        state.error = null;
      })

      .addCase(jokeLikeAction.fulfilled, (state, action) => {
        state.loading = false;

        state.topic = action.payload.data;
      })

      .addCase(jokeLikeAction.rejected, (state, action) => {
        state.loading = false;

        state.error = action.payload as string;
      })

      //# ================= DELETE JOKE =================

      .addCase(deleteJokeAction.pending, (state) => {
        state.loading = true;

        state.error = null;
      })

      .addCase(deleteJokeAction.fulfilled, (state, action) => {
        state.loading = false;

        state.topic = action.payload.data;
      })

      .addCase(deleteJokeAction.rejected, (state, action) => {
        state.loading = false;

        state.error = action.payload as string;
      })

      //# ================= DELETE JOKE TOPIC =================

      .addCase(deleteJokeTopicAction.pending, (state) => {
        state.loading = true;

        state.error = null;
      })

      .addCase(deleteJokeTopicAction.fulfilled, (state) => {
        state.loading = false;
      })

      .addCase(deleteJokeTopicAction.rejected, (state, action) => {
        state.loading = false;

        state.error = action.payload as string;
      });
  },
});

export default jokeSlice.reducer;
