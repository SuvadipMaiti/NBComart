import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

import {
  getCartApi,
  guestCartApi,
  addToCartApi,
  updateCartItemApi,
  removeCartItemApi,
  clearCartApi,
  mergeCartApi,
} from '@/services/cart.api';
import {
  CartApiResponseType,
  CartGroupType,
  CartGuestPayloadType,
  CartPayloadRemoveType,
  CartPayloadType,
  CartPayloadUpdateType,
  CartStateType,
} from '@/types/cart.types';

// ================= INITIAL STATE =================

const initialState: CartStateType = {
  cartItems: [],
  cartCount: 0,
  loading: false,
  error: null,
};

// ================= SAFE ERROR TYPE =================

interface ApiError {
  response?: {
    data?: {
      message?: string;
    };
  };
}

// ================= GET CART =================
export const getCartAction = createAsyncThunk(
  'cart/getCart',
  async (_, { rejectWithValue }) => {
    try {
      return await getCartApi();
    } catch (err) {
      const error = err as ApiError;
      return rejectWithValue(error?.response?.data?.message || 'Error');
    }
  },
);

// ================= GUEST CART =================
export const guestCartAction = createAsyncThunk(
  'cart/guestCart',
  async (data: CartGuestPayloadType, { rejectWithValue }) => {
    try {
      return await guestCartApi(data);
    } catch (err) {
      const error = err as ApiError;
      return rejectWithValue(error?.response?.data?.message || 'Error');
    }
  },
);

// ================= ADD TO CART =================
export const addToCartAction = createAsyncThunk(
  'cart/addToCart',
  async (data: CartPayloadType, { rejectWithValue }) => {
    try {
      return await addToCartApi(data);
    } catch (err) {
      const error = err as ApiError;
      return rejectWithValue(error?.response?.data?.message || 'Error');
    }
  },
);

// ================= UPDATE CART ITEM =================
export const updateCartItemAction = createAsyncThunk(
  'cart/updateCartItem',
  async (data: CartPayloadUpdateType, { rejectWithValue }) => {
    try {
      return await updateCartItemApi(data);
    } catch (err) {
      const error = err as ApiError;
      return rejectWithValue(error?.response?.data?.message || 'Error');
    }
  },
);

// ================= REMOVE CART ITEM =================
export const removeCartItemAction = createAsyncThunk(
  'cart/removeCartItem',
  async (data: CartPayloadRemoveType, { rejectWithValue }) => {
    try {
      return await removeCartItemApi(data);
    } catch (err) {
      const error = err as ApiError;
      return rejectWithValue(error?.response?.data?.message || 'Error');
    }
  },
);

// ================= CLEAR CART =================
export const clearCartAction = createAsyncThunk(
  'cart/clearCart',
  async (_, { rejectWithValue }) => {
    try {
      return await clearCartApi();
    } catch (err) {
      const error = err as ApiError;
      return rejectWithValue(error?.response?.data?.message || 'Error');
    }
  },
);

// ================= MERGE CART =================
export const mergeCartAction = createAsyncThunk(
  'cart/mergeCart',
  async (data: CartGuestPayloadType, { rejectWithValue }) => {
    try {
      return await mergeCartApi(data);
    } catch (err) {
      const error = err as ApiError;
      return rejectWithValue(error?.response?.data?.message || 'Error');
    }
  },
);

// ================= HELPER =================

const extractGroups = (payload: CartApiResponseType): CartGroupType[] => {
  return payload?.data?.groups ?? [];
};

// ================= SLICE =================

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    setCartCount: (state, action) => {
      state.cartCount = action.payload;
    },

    incrementCartCount: (state, action) => {
      state.cartCount += action.payload;
    },

    decrementCartCount: (state, action) => {
      state.cartCount = Math.max(0, state.cartCount - action.payload);
    },
  },

  extraReducers: (builder) => {
    builder
      // ================= GET CART =================
      .addCase(getCartAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getCartAction.fulfilled, (state, action) => {
        state.loading = false;
        state.cartItems = extractGroups(action.payload);
      })
      .addCase(getCartAction.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as string) || 'Failed to fetch cart';
      })

      // ================= GUEST CART =================
      .addCase(guestCartAction.pending, (state) => {
        state.loading = true;
      })
      .addCase(guestCartAction.fulfilled, (state, action) => {
        state.loading = false;
        state.cartItems = extractGroups(action.payload);
      })
      .addCase(guestCartAction.rejected, (state, action) => {
        state.loading = false;
        state.error =
          (action.payload as string) || 'Failed to fetch guest cart';
      })
      // ================= ADD =================
      .addCase(addToCartAction.pending, (state) => {
        state.loading = true;
      })
      .addCase(addToCartAction.fulfilled, (state, action) => {
        state.loading = false;
        state.cartItems = extractGroups(action.payload);
      })
      .addCase(addToCartAction.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as string) || 'Add failed';
      })

      // ================= UPDATE =================
      .addCase(updateCartItemAction.fulfilled, (state, action) => {
        state.cartItems = extractGroups(action.payload);
      })

      // ================= REMOVE =================
      .addCase(removeCartItemAction.fulfilled, (state, action) => {
        state.cartItems = extractGroups(action.payload);
      })

      // ================= CLEAR =================
      .addCase(clearCartAction.fulfilled, (state) => {
        state.cartItems = [];
      })

      // ================= MERGE =================
      .addCase(mergeCartAction.fulfilled, (state, action) => {
        state.cartItems = extractGroups(action.payload);
      });
  },
});

export const { setCartCount, incrementCartCount, decrementCartCount } =
  cartSlice.actions;

export default cartSlice.reducer;
