import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

import {
  getCheckoutApi,
  placeOrderApi,
} from '@/services/checkout.api';
import { CheckoutGroupType, CheckoutStateType } from '@/types/checkout.types';

// ================= INITIAL STATE =================

const initialState: CheckoutStateType = {
  checkout: [],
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

// ================= CHECKOUT SUMMARY =================
export const getCheckoutAction = createAsyncThunk(
  'checkout/getCheckout',
  async (shopId: string, { rejectWithValue }) => {
    try {
      return await getCheckoutApi(shopId);
    } catch (err) {
      const error = err as ApiError;
      return rejectWithValue(error?.response?.data?.message || 'Error');
    }
  },
);

// ================= PLACE ORDER =================
export const placeOrderAction = createAsyncThunk(
  'checkout/placeOrder',
  async (
    data: {
      groups: CheckoutGroupType[];
      deliveryAddress: string;
      deliveryLocation: string;
      phone: string;
      paymentMethod: string;
    },
    { rejectWithValue },
  ) => {
    try {
      return await placeOrderApi(data);
    } catch (err) {
      const error = err as ApiError;
      return rejectWithValue(error?.response?.data?.message || 'Error');
    }
  },
);


// ================= SLICE =================

const checkoutSlice = createSlice({
  name: 'checkout',
  initialState,
  reducers: {
    clearCurrentOrder: (state) => {
      state.currentOrder = null;
    },
  },

  extraReducers: (builder) => {
    builder

      // ================= CHECKOUT =================
      .addCase(getCheckoutAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getCheckoutAction.fulfilled, (state, action) => {
        state.loading = false;
        state.checkout = action.payload?.data?.groups || [];
      })
      .addCase(getCheckoutAction.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as string) || 'Checkout failed';
      })

      // ================= PLACE ORDER =================
      .addCase(placeOrderAction.pending, (state) => {
        state.loading = true;
      })
      .addCase(placeOrderAction.fulfilled, (state, action) => {
        state.loading = false;
        state.currentOrder = action.payload?.data || null;
      })
      .addCase(placeOrderAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearCurrentOrder } = checkoutSlice.actions;

export default checkoutSlice.reducer;
