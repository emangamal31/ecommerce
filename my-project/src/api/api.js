import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

// Register
export const registerUser = async (userData) => {
  const response = await axios.post(`${API_BASE_URL}/register`, userData);
  return response;
};

// Login
export const loginUser = async (credentials) => {
  const response = await axios.post(`${API_BASE_URL}/login`, credentials);
  return response;
};

// Verify Token (لو حبيتوا تستخدموها بعدين)
export const verifyToken = async (token) => {
  const response = await axios.get(`${API_BASE_URL}/verify`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response;
};