import axios from "axios";
import type { AxiosInstance } from "axios";
// 🔹 request interceptor (TypeScript-safe)
import type { InternalAxiosRequestConfig } from "axios";
const API_BASE =  "http://localhost:4000/api/v1";

const axiosInstance: AxiosInstance = axios.create({
  baseURL: API_BASE,
  timeout: 10000,
  headers: { "Content-Type": "application/json" },
});

// JWT helpers
export const getToken = (): string | null => localStorage.getItem("authToken");

export const setToken = (token: string) => {
  localStorage.setItem("authToken", token);
  axiosInstance.defaults.headers.common["Authorization"] = `Bearer ${token}`;
};

export const clearToken = () => {
  localStorage.removeItem("authToken");
  delete axiosInstance.defaults.headers.common["Authorization"];
};

// initialize token if exists
const token = getToken();
if (token) {
  axiosInstance.defaults.headers.common["Authorization"] = `Bearer ${token}`;
}

axiosInstance.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // ensure headers always exist
    config.headers = config.headers ?? {};
    const t = getToken();
    if (t) {
      (config.headers as Record<string, string>)["Authorization"] = `Bearer ${t}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// 🔹 response interceptor
axiosInstance.interceptors.response.use(
  (res) => res,
  (error) => {
    if (error.response?.status === 401) {
      clearToken();
      // optionally redirect to login
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;
