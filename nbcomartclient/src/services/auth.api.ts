import api from "./api";

export const registerApi = async (data: {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  terms: boolean;
}) => {
  const res = await api.post("/auth/register", data);
  return res.data; 
};

export const loginApi = async (data: {
  email: string;
  password: string;
}) => {
  const res = await api.post("/auth/login", data);
  return res.data;
};

export const accountVerificationApi = async (token: string) => {
  const res = await api.post("/auth/account-activation", { token });
  return res.data;
};

export const accountVerificationLinkApi = async (email: string) => {
  const res = await api.post("/auth/account-activation-link-create", { email });
  return res.data;
};

export const googleLoginApi = async (data: {
  name: string;
  email: string;
  googleAvatar: string;
  googleId: string;
  token: string;
}) => {
  const res = await api.post("/auth/logingoogle", data);
  return res.data;
};

export const forgotPasswordEmailApi = async (email: string) => {
  const res = await api.post("/auth/forgot-password-email", { email });
  return res.data;
};

export const forgotPasswordOtpApi = async (data: { email: string; otp: string }) => {
  const res = await api.post("/auth/forgot-password-otp", data);
  return res.data;
};

export const forgotPasswordNewPasswordApi = async (data: { email: string; otp: string; password: string; confirmPassword: string }) => {
  const res = await api.post("/auth/forgot-password-new-password", data);
  return res.data;
};

export const updatePasswordApi = async (data: { _id: string; password: string; confirmPassword: string }) => {
  const res = await api.put(`/user/password/${data._id}`, { 
    password: data.password, 
    confirmPassword: data.confirmPassword 
  });
  return res.data;
};

export const updateProfileApi = async (data: {
  _id: string;
  name: string;
  avatar: File | null;   
  role: string;
}) => {
  const formData = new FormData();
  formData.append("name", data.name);
  formData.append("role", data.role);
  if (data.avatar) {
    formData.append("avatar", data.avatar);
  } else {
    formData.append("avatar", ""); // Send empty string if no avatar is provided
  }
  const res = await api.put(`/user/${data._id}`, formData);
  return res.data;
};


export const updateDeliveryAddressApi = async (data: {
  _id: string;
  deliveryAddress: string;
  deliveryLocation: string;
  phone: string;
}) => {
  const formData = new FormData();
  formData.append("deliveryAddress", data.deliveryAddress);
  formData.append("deliveryLocation", data.deliveryLocation);
  formData.append("phone", data.phone);
  const res = await api.put(`/user/address/${data._id}`, formData);
  return res.data;
};

export const getUserDataByIdApi = async (data: { _id: string }) => {
  const res = await api.get(`/user/find/${data._id}`);
  return res.data;
};

export const getUserDataByUsernameApi = async (data: { username: string }) => {
  const res = await api.get(`/user/find/username/${data.username}`);
  return res.data;
};

export const sertlogoutApi = async () => {
  const res = await api.get(`/user/logout`);
  return res.data;
};