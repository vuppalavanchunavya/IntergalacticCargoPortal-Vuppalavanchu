import axios from 'axios';
import toast from 'react-hot-toast';

const api = axios.create({
  baseURL: '/',
});

api.interceptors.request.use((config) => {
  const token = window.localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error?.response?.status;
    const message = error?.response?.data?.message;

    if (status === 401) {
      toast.error('Your session has expired. Please log in again.');
      window.localStorage.removeItem('token');
      window.localStorage.removeItem('user');
      window.dispatchEvent(new Event('auth:logout'));
      return Promise.reject(error);
    }

    if (status === 403 && message) {
      toast.error(message);
      return Promise.reject(error);
    }

    return Promise.reject(error);
  }
);

export default api;

