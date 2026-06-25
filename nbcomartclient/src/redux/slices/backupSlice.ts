import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

import {
  getDBApi,
} from '@/services/backup.api';
import { ErrorResponseType, BackupStateType } from '@/types/backup.types';


// ================= INITIAL STATE =================

const initialState: BackupStateType = {
  loading: false,
  error: null,
};

// ================= GET DB =================
export const getDBAction = createAsyncThunk(
  'DB/getDBAction',

  async (_,{rejectWithValue}) => {
    try {
      return await getDBApi();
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

const backupSlice = createSlice({
  name: 'backup',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // ================= GET =================
      .addCase(getDBAction.pending, (state) => {
        state.loading = true;
      })
      .addCase(getDBAction.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(getDBAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
  },
});

export default backupSlice.reducer;
