import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import {
  getShopsApi,
  getMyShopsApi,
  getShopByShopIdApi,
  createShopApi,
  updateShopApi,
  deleteShopApi,
} from '@/services/shop.api';
import { GetShopsParamsType, ShopStateType } from '@/types/shop.types';



const initialState: ShopStateType = {
  shop: null,
  shops: [],
  loading: false,
  error: null,
  pagination: {
    total: 0,
    page: 1,
    limit: 10,
    pages: 1,
  },
};

// ================= GET SHOPS =================
export const getShopsAction = createAsyncThunk(
  'shop/getShopsAction',
  async (
    {
      page = 1,
      limit = 10,
      search = '',
      sort = '-createdAt',
    }: GetShopsParamsType = {},
    { rejectWithValue },
  ) => {
    try {
      return await getShopsApi({ page, limit, search, sort });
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

// ================= GET MY SHOPS =================
export const getMyShopsAction = createAsyncThunk(
  'shop/getMyShopsAction',
  async (
    {
      page = 1,
      limit = 10,
      search = '',
      sort = '-createdAt',
    }: GetShopsParamsType = {},
    { rejectWithValue },
  ) => {
    try {
      return await getMyShopsApi({ page, limit, search, sort });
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

export const getShopByShopIdAction = createAsyncThunk(
  'shop/getShopByShopIdAction',
  async (shopId: string, { rejectWithValue }) => {
    try {
      return await getShopByShopIdApi(shopId);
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

// ================= CREATE SHOP =================
export const createShopAction = createAsyncThunk(
  'shop/createShopAction',
  async (data: FormData, { rejectWithValue }) => {
    try {
      return await createShopApi(data);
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

// ================= UPDATE SHOP =================
export const updateShopAction = createAsyncThunk(
  'shop/updateShopAction',
  async ({ _id, data }: { _id: string; data: FormData }, { rejectWithValue }) => {
    try {
      return await updateShopApi(_id, data);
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

// ================= DELETE SHOP =================
export const deleteShopAction = createAsyncThunk(
  'shop/deleteShopAction',
  async (_id: string, { rejectWithValue }) => {
    try {
      return await deleteShopApi(_id);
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

const shopSlice = createSlice({
  name: 'shop',
  initialState,
  reducers: {},

  extraReducers: (builder) => {
    builder
      // ================= FETCH =================
      .addCase(getShopsAction.pending, (state) => {
        state.loading = true;
      })
      .addCase(getShopsAction.fulfilled, (state, action) => {
        state.loading = false;
        state.shops = action.payload.data.shops;
        state.pagination = action.payload.pagination;
      })
      .addCase(getShopsAction.rejected, (state) => {
        state.loading = false;
      })
      // =================GET MY SHOPS FETCH =================
      .addCase(getMyShopsAction.pending, (state) => {
        state.loading = true;
      })
      .addCase(getMyShopsAction.fulfilled, (state, action) => {
        state.loading = false;
        state.shops = action.payload.data.shops;
        state.pagination = action.payload.pagination;
      })
      .addCase(getMyShopsAction.rejected, (state) => {
        state.loading = false;
      })
      // ================= FETCH =================
      .addCase(getShopByShopIdAction.pending, (state) => {
        state.loading = true;
      })
      .addCase(getShopByShopIdAction.fulfilled, (state, action) => {
        state.loading = false;
        state.shop = action.payload.data;
      })
      .addCase(getShopByShopIdAction.rejected, (state) => {
        state.loading = false;
      })
      // ================= CREATE =================
      .addCase(createShopAction.pending, (state) => {
        state.loading = true;
      })
      .addCase(createShopAction.fulfilled, (state, action) => {
        state.loading = false;
        state.shop = action.payload.data;
      })
      .addCase(createShopAction.rejected, (state) => {
        state.loading = false;
      })
      // ================= UPDATE =================
      .addCase(updateShopAction.pending, (state) => {
        state.loading = true;
      })
      .addCase(updateShopAction.fulfilled, (state, action) => {
        state.loading = false;
        state.shop = action.payload.data;
      })
      .addCase(updateShopAction.rejected, (state) => {
        state.loading = false;
      })

      // ================= DELETE =================
      .addCase(deleteShopAction.pending, (state) => {
        state.loading = true;
      })
      .addCase(deleteShopAction.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(deleteShopAction.rejected, (state) => {
        state.loading = false;
      });
  },
});

export default shopSlice.reducer;
