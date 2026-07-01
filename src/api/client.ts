import axios, { AxiosError, type InternalAxiosRequestConfig } from "axios";
import { accessTokenAtom, authenticUser, unauthenticUser } from "@/atoms/auth";
import { jotaiStore } from "@/atoms/store";

const baseUrl = import.meta.env.VITE_API_URL;

const api = axios.create({
  baseURL: baseUrl,
  withCredentials: true,
  headers: { "Content-Type": "application/json" },
});

interface RetryableConfig extends InternalAxiosRequestConfig {
  _retry?: boolean;
}

let refreshPromise: Promise<string> | null = null;

const refreshAccessTokenOnce = async () => {
  if (refreshPromise) return refreshPromise;

  refreshPromise = (async () => {
    const { data } = await axios.post<{ accessToken: string }>(
      `${baseUrl}/auth/refresh`,
      undefined,
      { withCredentials: true },
    );

    authenticUser(data.accessToken);
    return data.accessToken;
  })();

  try {
    return await refreshPromise;
  } finally {
    refreshPromise = null;
  }
};

api.interceptors.request.use((config) => {
  const accessToken = jotaiStore.get(accessTokenAtom);

  if (accessToken) config.headers.Authorization = `Bearer ${accessToken}`;

  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as RetryableConfig | undefined;
    const isUnauthorized = error.response?.status === 401;

    if (!originalRequest || !isUnauthorized || originalRequest._retry) {
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    try {
      const accessToken = await refreshAccessTokenOnce();
      originalRequest.headers.Authorization = `Bearer ${accessToken}`;
      return api(originalRequest);
    } catch {
      unauthenticUser();
      return Promise.reject(error);
    }
  },
);

export default api;
