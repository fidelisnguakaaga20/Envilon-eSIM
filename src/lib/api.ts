import axios from "axios";

const api = axios.create({
  // Keep this BASE (no /api/v1 here) so requests can use full paths cleanly
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:4700",
  withCredentials: true,
});

// Attach token automatically
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers = config.headers ?? {};
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default api;