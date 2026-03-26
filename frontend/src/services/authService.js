// src/services/authService.js
import api from './api';

export const authService = {
  /**
   * Register a new user
   * @param {Object} userData - { name, email, password }
   */
  register: async (userData) => {
    try {
      const response = await api.post('/auth/register', userData);
      return response.data;
    } catch (error) {
      if (error.response && error.response.data) {
        throw new Error(error.response.data.message || 'Registration failed');
      }
      throw new Error('Network error or server is down');
    }
  },

  /**
   * Log in an existing user
   * @param {Object} credentials - { email, password }
   */
  login: async (credentials) => {
    try {
      const response = await api.post('/auth/login', credentials);
      // Typically, the backend returns the token in response.data.token
      // We will let the calling hook/page handle saving the token to localStorage.
      return response.data;
    } catch (error) {
      if (error.response && error.response.data) {
        throw new Error(error.response.data.message || 'Login failed');
      }
      throw new Error('Network error or server is down');
    }
  },

  /**
   * Helper function to save JWT token
   * @param {string} token 
   */
  setToken: (token) => {
    localStorage.setItem('token', token);
  },

  /**
   * Helper function to retrieve JWT token
   * @returns {string|null} token
   */
  getToken: () => {
    return localStorage.getItem('token');
  },

  /**
   * Helper function to clear JWT token
   */
  removeToken: () => {
    localStorage.removeItem('token');
  }
};
