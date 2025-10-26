// src/api/axios.js
import axios from "axios";

// Load the base URL from the environment variable, fallback to localhost if undefined
const axiosInstance = axios.create({
  baseURL: process.env.REACT_APP_API_BASE_URL || "http://localhost:9090",
});

// Interceptor to attach JWT token before every request
axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token"); // JWT from login
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Bug-related API calls
export const getOpenBugs = () => axiosInstance.get("/api/bugs/open");
export const getResolvedBugs = () => axiosInstance.get("/api/bugs/resolved");
export const getMyResolvedBugs = () => axiosInstance.get("/api/bugs/my-resolved");
export const getBugById = (id) => axiosInstance.get(`/api/bugs/${id}`);
export const updateBug = (id, data) => axiosInstance.put(`/api/bugs/${id}`, data);
export const getBugsByProject = (projectId) => axiosInstance.get(`/api/bugs/project/${projectId}`);

export default axiosInstance;
