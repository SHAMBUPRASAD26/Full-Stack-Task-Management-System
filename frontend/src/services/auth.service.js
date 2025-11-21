import API from './api';

export const register = (name, email, password) =>
  API.post('/auth/register', { name, email, password });

export const login = async (email, password) => {
  const res = await API.post('/auth/login', { email, password });
  if (res?.data?.token) {
    localStorage.setItem('token', res.data.token);
    localStorage.setItem('email', res.data.email);
  }
  return res;
};

export const logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('email');
};

export const getCurrentUserEmail = () => localStorage.getItem('email');
