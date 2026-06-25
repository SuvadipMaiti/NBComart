import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

import {
  getJobListingsApi,
  getJobListingApi,
  getJobsListingwiseApi,
  createJobListingApi,
  updateJobListingApi,
  createJobResponseApi,
  jobResponseLikeApi,
  deleteJobResponseApi,
  deleteJobListingApi,
} from '@/services/job.api';

import {
  JobStateType,
  ErrorResponseType,
  GetJobListingsParamsType,
  GetJobsListingwiseParamsType,
} from '@/types/job.types';

// ================= INITIAL STATE =================

const initialState: JobStateType = {
  listing: null,

  listings: [],

  jobResponses: [],

  pagination: {
    total: 0,
    page: 1,
    limit: 10,
    pages: 1,
  },

  loading: false,

  error: null,
};

// ================= GET JOB LISTINGS =================

export const getJobListingsAction = createAsyncThunk(
  'job/getJobListingsAction',

  async (
    {
      page = 1,
      limit = 10,
      search = '',
      sort = '-updatedAt',
    }: GetJobListingsParamsType = {},

    { rejectWithValue },
  ) => {
    try {
      return await getJobListingsApi({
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

// ================= GET JOB LISTING =================

export const getJobListingAction = createAsyncThunk(
  'job/getJobListingAction',

  async (
    {
      listingId
    }: {
      listingId: string;
    },

    { rejectWithValue },
  ) => {
    try {
      return await getJobListingApi({
        listingId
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

// ================= GET JOBS LISTINGWISE =================

export const getJobsListingwiseAction = createAsyncThunk(
  'job/getJobsListingwiseAction',

  async (
    {
      _id,
      page = 1,
      limit = 10,
      search = '',
      sort = '-createdAt',
    }: GetJobsListingwiseParamsType,

    { rejectWithValue },
  ) => {
    try {
      return await getJobsListingwiseApi(_id as string, {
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

// ================= CREATE JOB LISTING =================

export const createJobListingAction = createAsyncThunk(
  'job/createJobListingAction',

  async (
    data: {
      title: string;
      description: string;
      imagelink: string;
      adTitle?: string;
      adDescription?: string;
      adLink?: string;
    },

    { rejectWithValue },
  ) => {
    try {
      return await createJobListingApi(data);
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

// ================= UPDATE JOB LISTING =================

export const updateJobListingAction = createAsyncThunk(
  'job/updateJobListingAction',

  async (
    data: {
      _id: string;
      title: string;
      description: string;
      imagelink: string;
      adTitle?: string;
      adDescription?: string;
      adLink?: string;
    },

    { rejectWithValue },
  ) => {
    try {
      return await updateJobListingApi(data);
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

// ================= CREATE JOB Response =================

export const createJobResponseAction = createAsyncThunk(
  'job/createJobResponseAction',

  async (
    data: {
      _id: string;
      jobResponse: string;
    },

    { rejectWithValue },
  ) => {
    try {
      return await createJobResponseApi(data);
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

// ================= LIKE / UNLIKE JOB Response =================

export const jobResponseLikeAction = createAsyncThunk(
  'job/jobResponseLikeAction',

  async (_id: string, { rejectWithValue }) => {
    try {
      return await jobResponseLikeApi(_id);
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

// ================= DELETE JOB Response =================

export const deleteJobResponseAction = createAsyncThunk(
  'job/deleteJobResponseAction',

  async (_id: string, { rejectWithValue }) => {
    try {
      return await deleteJobResponseApi(_id);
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

// ================= DELETE JOB LISTING =================

export const deleteJobListingAction = createAsyncThunk(
  'job/deleteJobListingAction',

  async (_id: string, { rejectWithValue }) => {
    try {
      return await deleteJobListingApi(_id);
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

const jobSlice = createSlice({
  name: 'job',

  initialState,

  reducers: {},

  extraReducers: (builder) => {
    builder

      //# ================= GET JOB LISTINGS =================

      .addCase(getJobListingsAction.pending, (state) => {
        state.loading = true;
      })

      .addCase(getJobListingsAction.fulfilled, (state, action) => {
        state.loading = false;
        state.listings = action.payload.data.listings;
        state.pagination = action.payload.data.pagination;
      })

      .addCase(getJobListingsAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      //# ================= GET JOB LISTING =================

      .addCase(getJobListingAction.pending, (state) => {
        state.loading = true;
      })

      .addCase(getJobListingAction.fulfilled, (state, action) => {
        state.loading = false;
        state.listing = action.payload.data.listing;
      })

      .addCase(getJobListingAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      //# ================= GET JOBS LISTINGWISE =================

      .addCase(getJobsListingwiseAction.pending, (state) => {
        state.loading = true;
      })

      .addCase(getJobsListingwiseAction.fulfilled, (state, action) => {
        state.loading = false;
        state.listing = action.payload.data.listing;
        state.jobResponses = action.payload.data.jobResponses;
        state.pagination = action.payload.data.pagination;
      })

      .addCase(getJobsListingwiseAction.rejected, (state, action) => {
        state.loading = false;

        state.error = action.payload as string;
      })

      //# ================= CREATE JOB LISTING =================

      .addCase(createJobListingAction.pending, (state) => {
        state.loading = true;

        state.error = null;
      })

      .addCase(createJobListingAction.fulfilled, (state, action) => {
        state.loading = false;

        state.listing = action.payload.data;
      })

      .addCase(createJobListingAction.rejected, (state, action) => {
        state.loading = false;

        state.error = action.payload as string;
      })

      //# ================= CREATE JOB Response =================

      .addCase(createJobResponseAction.pending, (state) => {
        state.loading = true;

        state.error = null;
      })

      .addCase(createJobResponseAction.fulfilled, (state, action) => {
        state.loading = false;

        state.listing = action.payload.data;
      })

      .addCase(createJobResponseAction.rejected, (state, action) => {
        state.loading = false;

        state.error = action.payload as string;
      })

      //# ================= LIKE / UNLIKE JOB =================

      .addCase(jobResponseLikeAction.pending, (state) => {
        state.loading = true;

        state.error = null;
      })

      .addCase(jobResponseLikeAction.fulfilled, (state, action) => {
        state.loading = false;

        state.listing = action.payload.data;
      })

      .addCase(jobResponseLikeAction.rejected, (state, action) => {
        state.loading = false;

        state.error = action.payload as string;
      })

      //# ================= DELETE JOB Response =================

      .addCase(deleteJobResponseAction.pending, (state) => {
        state.loading = true;

        state.error = null;
      })

      .addCase(deleteJobResponseAction.fulfilled, (state, action) => {
        state.loading = false;

        state.listing = action.payload.data;
      })

      .addCase(deleteJobResponseAction.rejected, (state, action) => {
        state.loading = false;

        state.error = action.payload as string;
      })

      //# ================= DELETE JOB LISTING =================

      .addCase(deleteJobListingAction.pending, (state) => {
        state.loading = true;

        state.error = null;
      })

      .addCase(deleteJobListingAction.fulfilled, (state) => {
        state.loading = false;
      })

      .addCase(deleteJobListingAction.rejected, (state, action) => {
        state.loading = false;

        state.error = action.payload as string;
      });
  },
});

export default jobSlice.reducer;
