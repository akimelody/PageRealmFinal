// web/src/api/client.js
import axios from 'axios';

export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080';

const api = axios.create({
  baseURL: API_BASE_URL,                 // ← 不要再帶 /api
  headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
  withCredentials: true,
});

// 帶 JWT（保留你們原本行為）
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('JWT_TOKEN');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err?.response?.status === 401) {
      // 可選：清 token / 導回登入
    }
    return Promise.reject(err);
  }
);

export default api;
