// src/api/api.js
import axios from 'axios';

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

// Create base API instance
const createApiInstance = (contentType = 'application/json') => {
  const instance = axios.create({
    baseURL: BASE_URL,
    withCredentials: true,
    headers: {
      'Content-Type': contentType,
    },
    timeout: 10000,
  });

  // Request interceptor
  instance.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  }, (error) => {
    return Promise.reject(error);
  });

  // Response interceptor
  instance.interceptors.response.use(
    (response) => response.data,
    (error) => {
      if (error.response) {
        switch (error.response.status) {
          case 401:
            localStorage.removeItem('token');
            window.location.href = '/login';
            break;
          case 403:
            window.location.href = '/unauthorized';
            break;
          default:
            return Promise.reject(error.response.data?.message || 'An error occurred');
        }
      }
      return Promise.reject(error);
    }
  );

  return instance;
};

// Create API instances
const Api = createApiInstance();
const ApiFormData = createApiInstance('multipart/form-data');

// API endpoints
export const userApi = {
  register: (userData) => ApiFormData.post('/api/user/create', userData),
  login: (credentials) => Api.post('/api/user/login', credentials),
  getProfile: () => Api.get('/api/user/profile'),
  updateProfile: (userData) => ApiFormData.put('/api/user/update', userData),
  getAllUsers: () => Api.get('/api/user/getuser'),
  deleteUser: (id) => Api.delete(`/api/user/deleteu/${id}`),
  findUserById: (id) => Api.get(`/api/user/finduser?id=${id}`),
};

export const mealApi = {
  getAll: () => Api.get('/api/prod/'),
  getWeeklySpecials: () => Api.get('/api/prod/weekly'),
  create: (mealData) => ApiFormData.post('/api/prod/', mealData),
  update: (id, mealData) => ApiFormData.put(`/api/prod/${id}`, mealData),
  delete: (id) => Api.delete(`/api/prod/${id}`),
  addReview: (mealId, reviewData) => Api.post(`/api/prod/${mealId}/reviews`, reviewData),
};
// Add to your existing api.js
export const adminApi = {
  createAdmin: (adminData) => Api.post('/api/admin/create', adminData),
  login: (credentials) => Api.post('/api/admin/login', credentials),
  getProfile: () => Api.get('/api/admin/profile'),
  // Add other admin endpoints as needed
};
export default {
  user: userApi,
  meal: mealApi,
  admin: adminApi,
};