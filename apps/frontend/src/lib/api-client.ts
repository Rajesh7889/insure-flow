import axios from 'axios';

export const apiClient = axios.create({ baseURL: '/api', withCredentials: true });

apiClient.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('insureflow_access_token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) localStorage.removeItem('insureflow_access_token');
    return Promise.reject(error);
  },
);
