import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import {
  getProductsApi,
  getProductsByShopIdApi,
  getProductByProductIdApi,
  createProductApi,
  updateProductApi,
  deleteProductApi,
} from '@/services/product.api';
import { GetProductsByShopIdParamsType, GetProductsParamsType, ProductStateType } from '@/types/product.types';


// ================= INITIAL STATE =================

const initialState: ProductStateType = {
  product: null,
  products: [],
  pagination: {
    total: 0,
    page: 1,
    limit: 10,
    pages: 1,
  },
  loading: false,
  error: null,
};

// ================= GET PRODUCTS list =================
export const getProductsAction = createAsyncThunk(
  'product/getProductsAction',
  async (
    {
      page = 1,
      limit = 10,
      search = '',
      sort = '-createdAt',
      category = '',
      minPrice = 0,
      maxPrice = 0,
      color = '',
      size = '',
      weight = 0,
      unit = '',
    }: GetProductsParamsType,
    { rejectWithValue },
  ) => {
    try {
      return await getProductsApi({
        page,
        limit,
        search,
        sort,
        category,
        minPrice,
        maxPrice,
        color,
        size,
        weight,
        unit,
      });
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
// ================= GET PRODUCTS =================
export const getProductsByShopIdAction = createAsyncThunk(
  'product/getProductsByShopIdAction',
  async (
    {
      shopId,
      page = 1,
      limit = 10,
      search = '',
      sort = '-createdAt',
    }: GetProductsByShopIdParamsType,
    { rejectWithValue },
  ) => {
    try {
      return await getProductsByShopIdApi({
        shopId,
        page,
        limit,
        search,
        sort,
      });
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

// ================= GET PRODUCT =================
export const getProductByProductIdAction = createAsyncThunk(
  'product/getProductByProductIdAction',
  async (productId: string, { rejectWithValue }) => {
    try {
      return await getProductByProductIdApi(productId);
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

// ================= CREATE PRODUCT =================
export const createProductAction = createAsyncThunk(
  'product/createProductAction',
  async (data: FormData, { rejectWithValue }) => {
    try {
      return await createProductApi(data);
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

// ================= UPDATE PRODUCT =================
export const updateProductAction = createAsyncThunk(
  'product/updateProductAction',
  async ({ _id, data }: { _id: string; data: FormData }, { rejectWithValue }) => {
    try {
      return await updateProductApi(_id, data);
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

// ================= DELETE PRODUCT =================
export const deleteProductAction = createAsyncThunk(
  'product/deleteProductAction',
  async (_id: string, { rejectWithValue }) => {
    try {
      return await deleteProductApi(_id);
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

const productSlice = createSlice({
  name: 'product',
  initialState,
  reducers: {},

  extraReducers: (builder) => {
    builder
      // ================= FETCH =================
      .addCase(getProductsAction.pending, (state) => {
        state.loading = true;
      })
      .addCase(getProductsAction.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload.data.products;
        state.pagination = action.payload.data.pagination;
      })
      .addCase(getProductsAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // ================= FETCH =================
      .addCase(getProductsByShopIdAction.pending, (state) => {
        state.loading = true;
      })
      .addCase(getProductsByShopIdAction.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload.data.products;
        state.pagination = action.payload.data.pagination;
      })
      .addCase(getProductsByShopIdAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // ================= FETCH =================
      .addCase(getProductByProductIdAction.pending, (state) => {
        state.loading = true;
      })
      .addCase(getProductByProductIdAction.fulfilled, (state, action) => {
        state.loading = false;
        state.product = action.payload.data;
      })
      .addCase(getProductByProductIdAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // ================= CREATE =================
      .addCase(createProductAction.pending, (state) => {
        state.loading = true;
      })
      .addCase(createProductAction.fulfilled, (state, action) => {
        state.loading = false;
        state.product = action.payload.data;
      })
      .addCase(createProductAction.rejected, (state) => {
        state.loading = false;
      })
      // ================= UPDATE =================
      .addCase(updateProductAction.pending, (state) => {
        state.loading = true;
      })
      .addCase(updateProductAction.fulfilled, (state, action) => {
        state.loading = false;
        state.product = action.payload.data;
      })
      .addCase(updateProductAction.rejected, (state) => {
        state.loading = false;
      })
      // ================= DELETE =================
      .addCase(deleteProductAction.pending, (state) => {
        state.loading = true;
      })
      .addCase(deleteProductAction.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(deleteProductAction.rejected, (state) => {
        state.loading = false;
      });
  },
});

export default productSlice.reducer;
