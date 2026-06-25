import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import {
  getProductVariantsByProductIdApi,
  createProductVariantApi,
  updateProductVariantApi,
  deleteProductVariantApi,
} from '@/services/productVariant.api';
import { GetProductVariantsParamsType, PaginationType, ProductVariantType } from '@/types/productVariant.types';


interface ProductVariantState {
  productVariant: ProductVariantType | null;
  productVariants: ProductVariantType[];
  pagination: PaginationType;
  loading: boolean;
  error: string | null;
}

const initialState: ProductVariantState = {
  productVariant: null,
  productVariants: [],
  pagination: {
    total: 0,
    page: 1,
    limit: 10,
    pages: 1,
  },
  loading: false,
  error: null,
};

// ================= GET PRODUCT VariantS =================
export const getProductVariantsByProductIdAction = createAsyncThunk(
  'productVariant/getProductVariantsByProductIdAction',
  async (
    {
      productId,
      page = 1,
      limit = 10,
      search = '',
      sort = '-createdAt',
    }: GetProductVariantsParamsType,
    { rejectWithValue },
  ) => {
    try {
      return await getProductVariantsByProductIdApi({
        productId,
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

// ================= CREATE PRODUCT Variant =================
export const createProductVariantAction = createAsyncThunk(
  'productVariant/createProductVariantAction',
  async (data: FormData, { rejectWithValue }) => {
    try {
      return await createProductVariantApi(data);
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

// ================= UPDATE PRODUCT Variant =================
export const updateProductVariantAction = createAsyncThunk(
  'productVariant/updateProductVariantAction',
  async ({ _id, data }: { _id: string; data: FormData }, { rejectWithValue }) => {
    try {
      return await updateProductVariantApi(_id, data);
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
export const deleteProductVariantAction = createAsyncThunk(
  'productVariant/deleteProductAction',
  async (_id: string, { rejectWithValue }) => {
    try {
      return await deleteProductVariantApi(_id);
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

const productVariantSlice = createSlice({
  name: 'productVariant',
  initialState,
  reducers: {},

  extraReducers: (builder) => {
    builder
      // ================= FETCH =================
      .addCase(getProductVariantsByProductIdAction.pending, (state) => {
        state.loading = true;
      })
      .addCase(
        getProductVariantsByProductIdAction.fulfilled,
        (state, action) => {
          state.loading = false;
          state.productVariants = action.payload.data;
        },
      )
      .addCase(
        getProductVariantsByProductIdAction.rejected,
        (state, action) => {
          state.loading = false;
          state.error = action.payload as string;
        },
      )
      // ================= CREATE =================
      .addCase(createProductVariantAction.pending, (state) => {
        state.loading = true;
      })
      .addCase(createProductVariantAction.fulfilled, (state, action) => {
        state.loading = false;
        state.productVariant = action.payload.data;
      })
      .addCase(createProductVariantAction.rejected, (state) => {
        state.loading = false;
      })
      // ================= UPDATE =================
      .addCase(updateProductVariantAction.pending, (state) => {
        state.loading = true;
      })
      .addCase(updateProductVariantAction.fulfilled, (state, action) => {
        state.loading = false;
        state.productVariant = action.payload.data;
      })
      .addCase(updateProductVariantAction.rejected, (state) => {
        state.loading = false;
      })
      // ================= DELETE =================
      .addCase(deleteProductVariantAction.pending, (state) => {
        state.loading = true;
      })
      .addCase(deleteProductVariantAction.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(deleteProductVariantAction.rejected, (state) => {
        state.loading = false;
      });
  },
});

export default productVariantSlice.reducer;
