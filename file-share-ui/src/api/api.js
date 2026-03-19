import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080/api",
  withCredentials: true, // important for httpOnly refresh token
});

// Attach access token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers["Authorization"] = `Bearer ${token}`;
  return config;
});

// Automatically refresh token if access token expires
api.interceptors.response.use(
  (res) => res,
  async (err) => {
    const originalRequest = err.config;
    if (err.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      try {
        const refreshRes = await axios.post(
          "http://localhost:8080/api/auth/refresh",
          {},
          { withCredentials: true }
        );
        localStorage.setItem("token", refreshRes.data.accessToken);
        originalRequest.headers["Authorization"] = `Bearer ${refreshRes.data.accessToken}`;
        return api(originalRequest); // retry original request
      } catch (refreshErr) {
        localStorage.removeItem("token");
        window.location.href = "/login"; // redirect to login if refresh fails
        return Promise.reject(refreshErr);
      }
    }
    return Promise.reject(err);
  }
);

// Auth APIs
export const login = (data) => api.post("/auth/login", data);
export const register = (data) => api.post("/auth/register", data);
export const forgotPassword = (data) => api.post("/auth/forgot-password", data);
export const resetPassword = (data) => api.post("/auth/reset-password", data);

// File APIs
export const getFiles = () => api.get("/files");
export const uploadFiles = (data) => api.post("/files/upload", data);
export const deleteFile = (id) => api.delete(`/files/${id}`);

export default api;
