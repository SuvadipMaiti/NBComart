import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import {
  registerUser,
  loginUser,
  accountVerification,
  accountVerificationLink,
  googleLoginUser,
  forgotPasswordEmail,
  forgotPasswordOtp,
  forgotPasswordNewPassword,
  updatePassword,
  updateProfile,
  updateDeliveryAddress,
  getUserDataById,
  getUserDataByUsername,
  setLogoutData,
} from '@/redux/slices/authSlice';

export const useAuth = () => {
  const dispatch = useAppDispatch();

  // get products from redux store
  const { user } = useAppSelector((state) => state.authReducer);

  // REGISTER
  const register = async (data: {
    name: string;
    email: string;
    password: string;
    confirmPassword: string;
    terms: boolean;
  }) => {
    const res = await dispatch(registerUser(data)).unwrap();
    // future business logic
    return res;
  };

  // LOGIN
  const login = async (data: { email: string; password: string }) => {
    const res = await dispatch(loginUser(data)).unwrap();
    // business logic (IMPORTANT PLACE)
    return res;
  };

  // ACCOUNT VERIFICATION
  const accountVerify = async (token: string) => {
    const res = await dispatch(accountVerification(token)).unwrap();
    return res;
  };

  // ACCOUNT VERIFICATION LINK
  const accountVerifyLink = async (email: string) => {
    const res = await dispatch(accountVerificationLink(email)).unwrap();
    return res;
  };

  // GOOGLE LOGIN
  const googleLogin = async (data: {
    name: string;
    email: string;
    googleAvatar: string;
    googleId: string;
    token: string;
  }) => {
    const res = await dispatch(googleLoginUser(data)).unwrap();
    // business logic (IMPORTANT PLACE)
    return res;
  };

  // FORGOT PASSWORD EMAIL
  const forgotPasswordEmailSend = async (email: string) => {
    const res = await dispatch(forgotPasswordEmail(email)).unwrap();
    // business logic (IMPORTANT PLACE)
    return res;
  };

  // FORGOT PASSWORD OTP
  const forgotPasswordOtpSend = async (data: {
    email: string;
    otp: string;
  }) => {
    const res = await dispatch(forgotPasswordOtp(data)).unwrap();
    // business logic (IMPORTANT PLACE)
    return res;
  };

  // FORGOT PASSWORD NEW PASSWORD
  const forgotPasswordNewPasswordSend = async (data: {
    email: string;
    otp: string;
    password: string;
    confirmPassword: string;
  }) => {
    const res = await dispatch(forgotPasswordNewPassword(data)).unwrap();
    // business logic (IMPORTANT PLACE)
    return res;
  };

  // UPDATE PASSWORD NEW PASSWORD
  const updatePasswordSend = async (
    _id: string,
    data: {
      password: string;
      confirmPassword: string;
    },
  ) => {
    const res = await dispatch(updatePassword({ _id, ...data })).unwrap();
    // business logic (IMPORTANT PLACE)
    return res;
  };

  // UPDATE PROFILE
  const updateProfileSend = async (
    _id: string,
    data: {
      name: string;
      avatar: File | null;
      role: string;
    },
  ) => {
    const res = await dispatch(updateProfile({ _id, ...data })).unwrap();
    // business logic (IMPORTANT PLACE)
    return res;
  };

    // UPDATE PROFILE
  const updateDeliveryAddressSend = async (
    _id: string,
    data: {
      deliveryAddress: string;
      deliveryLocation: string;
      phone: string;
    },
  ) => {
    const res = await dispatch(updateDeliveryAddress({ _id, ...data })).unwrap();
    // business logic (IMPORTANT PLACE)
    return res;
  };

  // GET USER BY ID
  const getUserById = async (_id: string) => {
    const res = await dispatch(getUserDataById({ _id })).unwrap();
    // business logic (IMPORTANT PLACE)
    return res;
  };

    // GET USER BY USERNAME
  const getUserByUsername = async (username: string) => {
    const res = await dispatch(getUserDataByUsername({ username })).unwrap();
    // business logic (IMPORTANT PLACE)
    return res;
  };

    const setLogout = async () => {
    const res = await dispatch(setLogoutData()).unwrap();
    // business logic (IMPORTANT PLACE)
    return res;
  };

  

  return {
    user,
    register,
    login,
    accountVerify,
    accountVerifyLink,
    googleLogin,
    forgotPasswordEmailSend,
    forgotPasswordOtpSend,
    forgotPasswordNewPasswordSend,
    updatePasswordSend,
    updateProfileSend,
    updateDeliveryAddressSend,
    getUserById,
    getUserByUsername,
    setLogout,
  };
};
