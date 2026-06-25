import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import {
  registerApi,
  loginApi,
  accountVerificationApi,
  accountVerificationLinkApi,
  googleLoginApi,
  forgotPasswordEmailApi,
  forgotPasswordOtpApi,
  forgotPasswordNewPasswordApi,
  updatePasswordApi,
  updateProfileApi,
  updateDeliveryAddressApi,
  getUserDataByIdApi,
  getUserDataByUsernameApi,
  sertlogoutApi,
} from '@/services/auth.api';
import Cookies from 'js-cookie';
import { AuthStateType } from '@/types/user.types';

const initialState: AuthStateType = {
  user: null,
  loading: false,
};

// REGISTER THUNK
export const registerUser = createAsyncThunk(
  'auth/register',
  async (
    data: {
      name: string;
      email: string;
      password: string;
      confirmPassword: string;
      terms: boolean;
    },
    { rejectWithValue },
  ) => {
    try {
      return await registerApi(data);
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

// LOGIN THUNK
export const loginUser = createAsyncThunk(
  'auth/login',
  async (data: { email: string; password: string }, { rejectWithValue }) => {
    try {
      return await loginApi(data);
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

// Account verification thunk (for email verification)
export const accountVerification = createAsyncThunk(
  'auth/accountVerification',
  async (token: string, { rejectWithValue }) => {
    try {
      return await accountVerificationApi(token);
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

// Account verification link send to email thunk (for email verification)
export const accountVerificationLink = createAsyncThunk(
  'auth/accountVerificationLink',
  async (email: string, { rejectWithValue }) => {
    try {
      return await accountVerificationLinkApi(email);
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

// GOOGLE LOGIN THUNK
export const googleLoginUser = createAsyncThunk(
  'auth/googleLogin',
  async (
    data: {
      name: string;
      email: string;
      googleAvatar: string;
      googleId: string;
      token: string;
    },
    { rejectWithValue },
  ) => {
    try {
      return await googleLoginApi(data);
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

// Forgot password email thunk (for email verification)
export const forgotPasswordEmail = createAsyncThunk(
  'auth/forgotPasswordEmail',
  async (email: string, { rejectWithValue }) => {
    try {
      return await forgotPasswordEmailApi(email);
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

// Forgot password otp thunk (for email verification)
export const forgotPasswordOtp = createAsyncThunk(
  'auth/forgotPasswordOtp',
  async (data: { email: string; otp: string }, { rejectWithValue }) => {
    try {
      return await forgotPasswordOtpApi(data);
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

// Forgot password new password thunk (for email verification)
export const forgotPasswordNewPassword = createAsyncThunk(
  'auth/forgotPasswordNewPassword',
  async (
    data: {
      email: string;
      otp: string;
      password: string;
      confirmPassword: string;
    },
    { rejectWithValue },
  ) => {
    try {
      return await forgotPasswordNewPasswordApi(data);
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

// update password to new password thunk
export const updatePassword = createAsyncThunk(
  'auth/updatePassword',
  async (
    data: { _id: string; password: string; confirmPassword: string },
    { rejectWithValue },
  ) => {
    try {
      return await updatePasswordApi(data);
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

// update profile thunk
export const updateProfile = createAsyncThunk(
  'auth/updateProfile',
  async (
    data: { _id: string; name: string; avatar: File | null; role: string },
    { rejectWithValue },
  ) => {
    try {
      return await updateProfileApi(data);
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

// update address thunk
export const updateDeliveryAddress = createAsyncThunk(
  'auth/updateDeliveryAddress',
  async (
    data: {
      _id: string;
      deliveryAddress: string;
      deliveryLocation: string;
      phone: string;
    },
    { rejectWithValue },
  ) => {
    try {
      return await updateDeliveryAddressApi(data);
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

// get user by ID thunk
export const getUserDataById = createAsyncThunk(
  'auth/getUserDataById',
  async (data: { _id: string }, { rejectWithValue }) => {
    try {
      return await getUserDataByIdApi(data);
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

// get user by USERNAME thunk
export const getUserDataByUsername = createAsyncThunk(
  'auth/getUserDataByUsername',
  async (data: { username: string }, { rejectWithValue }) => {
    try {
      return await getUserDataByUsernameApi(data);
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

// logout thunk
export const setLogoutData = createAsyncThunk(
  'auth/setLogoutData',
  async (_, { rejectWithValue }) => {
    try {
      return await sertlogoutApi();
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

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    // hydrate from Cookies
    hydrateAuth: (state, action) => {
      state.user = action.payload.user;
    },
  },

  extraReducers: (builder) => {
    builder
      // REGISTER
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(registerUser.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(registerUser.rejected, (state) => {
        state.loading = false;
      })
      // LOGIN
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.data; // store user data
        // persist
        Cookies.set('token', action.payload.data.token);
        Cookies.set('user', JSON.stringify(action.payload.data));
      })
      .addCase(loginUser.rejected, (state) => {
        state.loading = false;
      })
      // ACCOUNT VERIFICATION
      .addCase(accountVerification.pending, (state) => {
        state.loading = true;
      })
      .addCase(accountVerification.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(accountVerification.rejected, (state) => {
        state.loading = false;
      })
      // ACCOUNT VERIFICATION LINK
      .addCase(accountVerificationLink.pending, (state) => {
        state.loading = true;
      })
      .addCase(accountVerificationLink.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(accountVerificationLink.rejected, (state) => {
        state.loading = false;
      })
      // GOOGLE LOGIN
      .addCase(googleLoginUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(googleLoginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.data; // store user data
        // persist
        Cookies.set('token', action.payload.data.token);
        Cookies.set('user', JSON.stringify(action.payload.data));
      })
      .addCase(googleLoginUser.rejected, (state) => {
        state.loading = false;
      })
      // FORGOT PASSWORD EMAIL
      .addCase(forgotPasswordEmail.pending, (state) => {
        state.loading = true;
      })
      .addCase(forgotPasswordEmail.fulfilled, (state, action) => {
        state.loading = false;
        Cookies.set('reset_email', action.payload.data.email);
      })
      .addCase(forgotPasswordEmail.rejected, (state) => {
        state.loading = false;
      })
      // FORGOT PASSWORD OTP
      .addCase(forgotPasswordOtp.pending, (state) => {
        state.loading = true;
      })
      .addCase(forgotPasswordOtp.fulfilled, (state, action) => {
        state.loading = false;
        Cookies.set('reset_otp', action.payload.data.otp);
      })
      .addCase(forgotPasswordOtp.rejected, (state) => {
        state.loading = false;
      })
      // FORGOT PASSWORD NEW PASSWORD
      .addCase(forgotPasswordNewPassword.pending, (state) => {
        state.loading = true;
      })
      .addCase(forgotPasswordNewPassword.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(forgotPasswordNewPassword.rejected, (state) => {
        state.loading = false;
      })
      // UPDATE PASSWORD
      .addCase(updatePassword.pending, (state) => {
        state.loading = true;
      })
      .addCase(updatePassword.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(updatePassword.rejected, (state) => {
        state.loading = false;
      })
      // UPDATE PROFILE
      .addCase(updateProfile.pending, (state) => {
        state.loading = true;
      })
      .addCase(updateProfile.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(updateProfile.rejected, (state) => {
        state.loading = false;
      })
      // UPDATE ADDRESS
      .addCase(updateDeliveryAddress.pending, (state) => {
        state.loading = true;
      })
      .addCase(updateDeliveryAddress.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(updateDeliveryAddress.rejected, (state) => {
        state.loading = false;
      })
      // GET USER BY ID
      .addCase(getUserDataById.pending, (state) => {
        state.loading = true;
      })
      .addCase(getUserDataById.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.data;
      })
      .addCase(getUserDataById.rejected, (state) => {
        state.loading = false;
      })
      // GET USER BY USERNAME
      .addCase(getUserDataByUsername.pending, (state) => {
        state.loading = true;
      })
      .addCase(getUserDataByUsername.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.data;
      })
      .addCase(getUserDataByUsername.rejected, (state) => {
        state.loading = false;
      })
      // GET LOG OUT
      .addCase(setLogoutData.pending, (state) => {
        state.loading = true;
      })
      .addCase(setLogoutData.fulfilled, (state) => {
        state.loading = false;
        state.user = null;
        Cookies.remove('token');
        Cookies.remove('user');
      })
      .addCase(setLogoutData.rejected, (state) => {
        state.loading = false;
      });
  },
});

export const { hydrateAuth } = authSlice.actions;

export default authSlice.reducer;
