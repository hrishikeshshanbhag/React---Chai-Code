import axios from "axios";
import { tokenStore } from "./tokenStore";
export const api = axios.create({
  baseURL: "http://localhost:4000/api",
  headers: { "Content-Type": "application/json" },
});

api.interceptors.request.use((config) => {
  const accessToken = tokenStore.getAccessToken();
  if (accessToken) config.headers.Authorization = `Bearer ${accessToken}`;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = tokenStore.getRefreshToken();

        const { data } = await axios.post(
          "http://localhost:4000/api/auth/refresh",
          { refreshToken },
        );

        tokenStore.set({
          accessToken: data.accessToken,
          refreshToken: data.refreshToken,
        });

        originalRequest.headers.Authorization = `Bearer ${data.accessToken}`;

        return api(originalRequest);
      } catch (refreshError) {
        tokenStore.clear();

        const currentUrl = window.location.pathname + window.location.search;
        window.location.href = `/Login?redirect=${encodeURIComponent(currentUrl)}`;

        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  },
);
