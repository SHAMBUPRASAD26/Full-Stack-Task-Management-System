import axios from 'axios';

const BASE = process.env.REACT_APP_API_URL || '/api/v1';

const API = axios.create({
  baseURL: BASE,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json'
  }
});

// attach token automatically
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default API;
