import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

import {
  getOrdersMineApi,
  getMyShopOrdersApi,
  getOrderByOrderIdApi,
  updateOrderStatusApi,
} from '@/services/order.api';
import { GetOrdersParamsType, OrderStateType } from '@/types/order.types';

// ================= INITIAL STATE =================

const initialState: OrderStateType = {
  orders: [],
  currentOrder: null,
  loading: false,
  error: null,
};

// ================= SAFE ERROR =================

interface ApiError {
  response?: {
    data?: {
      message?: string;
    };
  };
}

// ================= GET ORDERS Mine =================
export const getOrdersMineAction = createAsyncThunk(
  'order/getOrdersMine',
  async (
    {
      page = 1,
      limit = 10,
      search = '',
      sort = '',
    }: GetOrdersParamsType = {},
    { rejectWithValue },
  ) => {
    try {
      return await getOrdersMineApi({
        page,
        limit,
        search,
        sort,
      });
    } catch (err) {
      const error = err as ApiError;
      return rejectWithValue(error?.response?.data?.message || 'Error');
    }
  },
);

// ================= GET ORDERS MY SHOP =================
export const getMyShopOrdersAction = createAsyncThunk(
  'order/getMyShopOrders',
  async (
    {
      page = 1,
      limit = 10,
      search = '',
      sort = '',
    }: GetOrdersParamsType = {},
    { rejectWithValue },
  ) => {
    try {
      return await getMyShopOrdersApi({
        page,
        limit,
        search,
        sort,
      });
    } catch (err) {
      const error = err as ApiError;
      return rejectWithValue(error?.response?.data?.message || 'Error');
    }
  },
);

// ================= GET ORDER BY orderId =================
export const getOrderByOrderIdAction = createAsyncThunk(
  'order/getOrderByOrderId',
  async (orderId: string, { rejectWithValue }) => {
    try {
      return await getOrderByOrderIdApi(orderId);
    } catch (err) {
      const error = err as ApiError;
      return rejectWithValue(error?.response?.data?.message || 'Error');
    }
  },
);

// ================= UPDATE order Status =================
export const updateOrderStatusAction = createAsyncThunk(
  'product/updateOrderStatus',
  async (
    {
      orderId,
      status,
    }: {
      orderId: string;
      status: string;
    },
    { rejectWithValue },
  ) => {
    try {
      return await updateOrderStatusApi({orderId, status});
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

const orderSlice = createSlice({
  name: 'order',
  initialState,
  reducers: {
    clearCurrentOrder: (state) => {
      state.currentOrder = null;
    },
  },

  extraReducers: (builder) => {
    builder
      // ================= ORDERS LIST MINE =================
      .addCase(getOrdersMineAction.pending, (state) => {
        state.loading = true;
      })
      .addCase(getOrdersMineAction.fulfilled, (state, action) => {
        state.loading = false;
        state.orders = action.payload?.data || null;
      })
      .addCase(getOrdersMineAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // ================= ORDERS LIST BY SHOPID =================
      .addCase(getMyShopOrdersAction.pending, (state) => {
        state.loading = true;
      })
      .addCase(getMyShopOrdersAction.fulfilled, (state, action) => {
        state.loading = false;
        state.orders = action.payload?.data || null;
      })
      .addCase(getMyShopOrdersAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // ================= SINGLE ORDER =================
      .addCase(getOrderByOrderIdAction.pending, (state) => {
        state.loading = true;
      })
      .addCase(getOrderByOrderIdAction.fulfilled, (state, action) => {
        state.loading = false;
        state.currentOrder = action.payload?.data || null;
      })
      .addCase(getOrderByOrderIdAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearCurrentOrder } = orderSlice.actions;

export default orderSlice.reducer;
