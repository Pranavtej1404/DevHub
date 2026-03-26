// src/services/api.js
import axios from 'axios';

// Create a reusable axios instance with the configured base URL
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Optional: Add request interceptor to inject token if we need it for other endpoints later
// For this auth-only task, it's not strictly required for login/register, 
// but good practice for extensibility.
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export const ENDPOINTS = {
  RESOURCES: '/resources',
  UPVOTE: (id) => `/resources/${id}/upvote`,
};

export default api;
