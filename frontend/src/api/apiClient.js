import axios from "axios";
import localStorageService from "../services/localStorageService";

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: { "Content-Type": "application/json" },
});


apiClient.interceptors.request.use(
  (config) => {
    const token = localStorageService.getToken();
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error)
);


apiClient.interceptors.response.use(
  (res) => res,
  (error) => {
    if (error.response?.status === 401) {
      localStorageService.clearToken();
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export default apiClient;
