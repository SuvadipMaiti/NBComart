import axios from "axios";
import Cookies from "js-cookie";  

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL + '/api' || "http://localhost:5000/api",
  withCredentials: true,
});

api.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    try {
        const token = Cookies.get('token');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
      } catch (err) {
        console.log("Invalid auth in cookies:", err);
      }
    
  }

  return config;
});

export default api;


