import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'https://taskflow-backend-production-b809.up.railway.app/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests automatically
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

// Auth APIs
export const register = (userData) => api.post('/auth/register', userData);
export const login = (credentials) => api.post('/auth/login', credentials);

// Task APIs
export const getAllTasks = (userId) => api.get(`/tasks/user/${userId}`);
export const getTasksByStatus = (userId, status) => api.get(`/tasks/user/${userId}/status/${status}`);
export const createTask = (userId, taskData) => api.post(`/tasks/user/${userId}`, taskData);
export const updateTask = (taskId, taskData) => api.put(`/tasks/${taskId}`, taskData);
export const deleteTask = (taskId) => api.delete(`/tasks/${taskId}`);

export default api;