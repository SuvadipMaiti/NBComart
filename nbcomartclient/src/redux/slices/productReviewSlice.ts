import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

import {
  getReviewsApi,
  getRatingSummaryApi,
  createReviewApi,
  deleteReviewApi,
} from '@/services/productReview.api';

import {
  ProductReviewStateType,
  GetReviewsParamsType,
  CreateReviewPayloadType,
} from '@/types/productReview.types';

// ================= INITIAL STATE =================

const initialState: ProductReviewStateType = {
  reviews: [],
  ratingSummary: {
    averageRating: 0,
    reviewCount: 0,
  },
  loading: false,
  error: null,
};

// =====================================================
// GET REVIEWS
// =====================================================
export const getReviewsAction = createAsyncThunk(
  'review/getReviewsAction',
  async (params: GetReviewsParamsType, { rejectWithValue }) => {
    try {
      return await getReviewsApi(params);
    } catch (err: unknown) {
      const error = err as {
        response?: {
          data?: unknown;
        };
      };
      return rejectWithValue(error?.response?.data);
    }
  },
);

// =====================================================
// GET RATING SUMMARY
// =====================================================
export const getRatingSummaryAction = createAsyncThunk(
  'review/getRatingSummaryAction',
  async (_id: string, { rejectWithValue }) => {
    try {
      return await getRatingSummaryApi(_id);
    } catch (err: unknown) {
      const error = err as {
        response?: {
          data?: unknown;
        };
      };
      return rejectWithValue(error?.response?.data);
    }
  },
);

// =====================================================
// CREATE REVIEW
// =====================================================
export const createReviewAction = createAsyncThunk(
  'review/createReviewAction',
  async (data: CreateReviewPayloadType, { rejectWithValue }) => {
    try {
      return await createReviewApi(data);
    } catch (err: unknown) {
      const error = err as {
        response?: {
          data?: unknown;
        };
      };
      return rejectWithValue(error?.response?.data);
    }
  },
);

// =====================================================
// DELETE REVIEW
// =====================================================
export const deleteReviewAction = createAsyncThunk(
  'review/deleteReviewAction',
  async (_id: string, { rejectWithValue }) => {
    try {
      return await deleteReviewApi(_id);
    } catch (err: unknown) {
      const error = err as {
        response?: {
          data?: unknown;
        };
      };
      return rejectWithValue(error?.response?.data);
    }
  },
);

// ================= SLICE =================

const productReviewSlice = createSlice({
  name: 'productReview',
  initialState,
  reducers: {},

  extraReducers: (builder) => {
    builder
      // ================= GET REVIEWS =================
      .addCase(getReviewsAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getReviewsAction.fulfilled, (state, action) => {
        state.loading = false;

        state.reviews = action.payload.data.reviews;

        state.ratingSummary = {
          averageRating: action.payload.data.averageRating,
          reviewCount: action.payload.data.reviewCount,
        };
      })
      .addCase(getReviewsAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // ================= RATING SUMMARY =================
      .addCase(getRatingSummaryAction.fulfilled, (state, action) => {
        state.ratingSummary = action.payload.data;
      })

      // ================= CREATE REVIEW =================
      .addCase(createReviewAction.pending, (state) => {
        state.loading = true;
      })
      .addCase(createReviewAction.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(createReviewAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // ================= DELETE REVIEW =================
      .addCase(deleteReviewAction.pending, (state) => {
        state.loading = true;
      })
      .addCase(deleteReviewAction.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(deleteReviewAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export default productReviewSlice.reducer;
