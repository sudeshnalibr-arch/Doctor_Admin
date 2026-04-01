import axios from "axios";
import { Cookies } from "react-cookie";

export const BaseURL = "http://localhost:4000";


export const AxiosInstance = axios.create({
  baseURL: BaseURL,
  headers: {
    "Content-Type": "application/json",
  },

  withCredentials: true, // 🔥🔥🔥 THIS IS THE FIX
});
AxiosInstance.interceptors.request.use(
  function (config) {
    const cookie = new Cookies();
    const token = cookie.get("token"); 
    if (token) {
      config.headers["x-access-token"] = token; 
    }
    return config;
  },
  function (error) {
    return Promise.reject(error);
  },
);
AxiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (
      error.response &&
      error.response.status === 403 &&
      !originalRequest._retry
    ) {
      originalRequest._retry = true;

      try {
        const response = await axios.post(
        `${BaseURL}/admin/refresh-token`,
        {},
        { withCredentials: true }
      );

        const newAccessToken = response.data.token;

        const cookies = new Cookies();
        cookies.set("token", newAccessToken, { path: "/", sameSite: "lax" });

        originalRequest.headers["x-access-token"] = newAccessToken;

        return AxiosInstance(originalRequest);
      } catch (refreshError) {
        console.log("Refresh failed. Login again.");
      }
    }

    return Promise.reject(error);
  },
);
