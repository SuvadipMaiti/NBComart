import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

import {
  getCategoriesApi,
  createCategoryApi,
  updateCategoryApi,
  deleteCategoryApi,
} from '@/services/category.api';
import { CategoryStateType, ErrorResponseType, GetCategoriesParamsType } from '@/types/category.types';


// ================= INITIAL STATE =================

const initialState: CategoryStateType = {
  category: null,

  categories: [],

  pagination: {
    total: 0,
    page: 1,
    limit: 10,
    pages: 1,
  },

  loading: false,

  error: null,
};

// ================= GET CATEGORIES =================
export const getCategoriesAction = createAsyncThunk(
  'category/getCategoriesAction',

  async (
    {
      page = 1,
      limit = 10,
      search = '',
      sort = '-createdAt',
    }: GetCategoriesParamsType = {},

    { rejectWithValue },
  ) => {
    try {
      return await getCategoriesApi({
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

// ================= CREATE CATEGORY =================

export const createCategoryAction = createAsyncThunk(
  'category/createCategoryAction',

  async (data: FormData, { rejectWithValue }) => {
    try {
      return await createCategoryApi(data);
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

// ================= UPDATE CATEGORY =================

export const updateCategoryAction = createAsyncThunk(
  'category/updateCategoryAction',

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
      return await updateCategoryApi(_id, data);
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

// ================= DELETE CATEGORY =================

export const deleteCategoryAction = createAsyncThunk(
  'category/deleteCategoryAction',

  async (_id: string, { rejectWithValue }) => {
    try {
      return await deleteCategoryApi(_id);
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

const categorySlice = createSlice({
  name: 'category',

  initialState,

  reducers: {},

  extraReducers: (builder) => {
    builder

      // ================= GET =================
      .addCase(getCategoriesAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getCategoriesAction.fulfilled, (state, action) => {
        state.loading = false;
        state.categories = action.payload.data.categories;
        state.pagination = action.payload.data.pagination;
      })
      .addCase(getCategoriesAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // ================= CREATE =================
      .addCase(createCategoryAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createCategoryAction.fulfilled, (state, action) => {
        state.loading = false;
        state.category = action.payload.data;
      })
      .addCase(createCategoryAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // ================= UPDATE =================
      .addCase(updateCategoryAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateCategoryAction.fulfilled, (state, action) => {
        state.loading = false;
        state.category = action.payload.data;
      })
      .addCase(updateCategoryAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // ================= DELETE =================
      .addCase(deleteCategoryAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteCategoryAction.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(deleteCategoryAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export default categorySlice.reducer;
