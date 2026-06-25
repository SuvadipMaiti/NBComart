import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

import {
  getDeliveryLocationsApi,
  createDeliveryLocationApi,
  updateDeliveryLocationApi,
  deleteDeliveryLocationApi,
} from '@/services/deliveryLocation.api';
import { ErrorResponseType, GetDeliveryLocationsParamsType, DeliveryLocationStateType } from '@/types/deliveryLocation.types';


// ================= INITIAL STATE =================

const initialState: DeliveryLocationStateType = {
  deliveryLocation: null,

  deliveryLocations: [],

  pagination: {
    total: 0,
    page: 1,
    limit: 10,
    pages: 1,
  },

  loading: false,

  error: null,
};

// ================= GET Delivery Locations =================
export const getDeliveryLocationsAction = createAsyncThunk(
  'deliveryLocation/getDeliveryLocationsAction',

  async (
    {
      page = 1,
      limit = 10,
      search = '',
      sort = '-createdAt',
    }: GetDeliveryLocationsParamsType = {},

    { rejectWithValue },
  ) => {
    try {
      return await getDeliveryLocationsApi({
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

// ================= CREATE Delivery Location =================

export const createDeliveryLocationAction = createAsyncThunk(
  'deliveryLocation/createDeliveryLocationAction',

  async (data: FormData, { rejectWithValue }) => {
    try {
      return await createDeliveryLocationApi(data);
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

// ================= UPDATE Delivery Location =================

export const updateDeliveryLocationAction = createAsyncThunk(
  'deliveryLocation/updateDeliveryLocationAction',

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
      return await updateDeliveryLocationApi(_id, data);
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

// ================= DELETE Delivery Location =================

export const deleteDeliveryLocationAction = createAsyncThunk(
  'deliveryLocation/deleteDeliveryLocationAction',

  async (_id: string, { rejectWithValue }) => {
    try {
      return await deleteDeliveryLocationApi(_id);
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

const deliveryLocationSlice = createSlice({
  name: 'deliveryLocation',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // ================= GET =================
      .addCase(getDeliveryLocationsAction.pending, (state) => {
        state.loading = true;
      })
      .addCase(getDeliveryLocationsAction.fulfilled, (state, action) => {
        state.loading = false;
        state.deliveryLocations = action.payload.data.deliveryLocations;
        state.pagination = action.payload.data.pagination;
      })
      .addCase(getDeliveryLocationsAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // ================= CREATE =================
      .addCase(createDeliveryLocationAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createDeliveryLocationAction.fulfilled, (state, action) => {
        state.loading = false;
        state.deliveryLocation = action.payload.data;
      })
      .addCase(createDeliveryLocationAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // ================= UPDATE =================
      .addCase(updateDeliveryLocationAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateDeliveryLocationAction.fulfilled, (state, action) => {
        state.loading = false;
        state.deliveryLocation = action.payload.data;
      })
      .addCase(updateDeliveryLocationAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // ================= DELETE =================
      .addCase(deleteDeliveryLocationAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteDeliveryLocationAction.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(deleteDeliveryLocationAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export default deliveryLocationSlice.reducer;
