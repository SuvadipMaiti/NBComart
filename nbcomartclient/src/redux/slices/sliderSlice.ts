import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

import {
  getSlidersApi,
  createSliderApi,
  updateSliderApi,
  deleteSliderApi,
} from '@/services/slider.api';
import { ErrorResponseType, GetSlidersParamsType, SliderStateType } from '@/types/slider.types';


// ================= INITIAL STATE =================

const initialState: SliderStateType = {
  slider: null,

  sliders: [],

  pagination: {
    total: 0,
    page: 1,
    limit: 10,
    pages: 1,
  },

  loading: false,

  error: null,
};

// ================= GET SLIDERS =================
export const getSlidersAction = createAsyncThunk(
  'slider/getSlidersAction',

  async (
    {
      page = 1,
      limit = 10,
      search = '',
      sort = '-createdAt',
    }: GetSlidersParamsType = {},

    { rejectWithValue },
  ) => {
    try {
      return await getSlidersApi({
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

// ================= CREATE SLIDER =================

export const createSliderAction = createAsyncThunk(
  'slider/createSliderAction',

  async (data: FormData, { rejectWithValue }) => {
    try {
      return await createSliderApi(data);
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

// ================= UPDATE SLIDER =================

export const updateSliderAction = createAsyncThunk(
  'slider/updateSliderAction',

  async (
    {
      _id,
      data,
    }: {
      _id: string;
      data: FormData;
    },

    { rejectWithValue },
  ) => {
    try {
      return await updateSliderApi(_id, data);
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

// ================= DELETE SLIDER =================

export const deleteSliderAction = createAsyncThunk(
  'slider/deleteSliderAction',

  async (_id: string, { rejectWithValue }) => {
    try {
      return await deleteSliderApi(_id);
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

const sliderSlice = createSlice({
  name: 'slider',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // ================= GET =================
      .addCase(getSlidersAction.pending, (state) => {
        state.loading = true;
      })
      .addCase(getSlidersAction.fulfilled, (state, action) => {
        state.loading = false;
        state.sliders = action.payload.data.sliders;
        state.pagination = action.payload.data.pagination;
      })
      .addCase(getSlidersAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // ================= CREATE =================
      .addCase(createSliderAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createSliderAction.fulfilled, (state, action) => {
        state.loading = false;
        state.slider = action.payload.data;
      })
      .addCase(createSliderAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // ================= UPDATE =================
      .addCase(updateSliderAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateSliderAction.fulfilled, (state, action) => {
        state.loading = false;
        state.slider = action.payload.data;
      })
      .addCase(updateSliderAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // ================= DELETE =================
      .addCase(deleteSliderAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteSliderAction.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(deleteSliderAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export default sliderSlice.reducer;
