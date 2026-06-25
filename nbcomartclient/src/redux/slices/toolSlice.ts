import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

import { imageCompressorApi } from '@/services/tool.api';

// ================= TYPES =================

interface ToolStateType {
  loading: boolean;
  error: string | null;
}

interface ErrorResponseType {
  message?: string;
}

// ================= INITIAL STATE =================

const initialState: ToolStateType = {
  loading: false,
  error: null,
};

// ================= IMAGE COMPRESSOR =================

export const imageCompressorAction = createAsyncThunk(
  'tool/imageCompressorAction',
  async (data: FormData, { rejectWithValue }) => {
    try {
      const response = await imageCompressorApi(data);

      const blob = response.data;

      const disposition = response.headers?.['content-disposition'];

      let filename = 'compressed-file';

      if (disposition) {
        const match = disposition.match(/filename="?([^"]+)"?/);

        if (match?.[1]) {
          filename = match[1];
        }
      }

      const url = URL.createObjectURL(blob);

      const a = document.createElement('a');

      a.href = url;
      a.download = filename;

      document.body.appendChild(a);

      a.click();

      a.remove();

      setTimeout(() => {
        URL.revokeObjectURL(url);
      }, 1000);

      // Return only serializable data
      return {
        success: true,
        filename,
      };
    } catch (err: unknown) {
      const error = err as {
        response?: {
          data?: ErrorResponseType;
        };
      };

      return rejectWithValue(
        error?.response?.data?.message || 'Compression failed',
      );
    }
  },
);

// ================= SLICE =================

const toolSlice = createSlice({
  name: 'tool',

  initialState,

  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(imageCompressorAction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(imageCompressorAction.fulfilled, (state) => {
        state.loading = false;
      })

      .addCase(imageCompressorAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export default toolSlice.reducer;
