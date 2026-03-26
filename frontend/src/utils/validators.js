// src/utils/validators.js

// Validates email format
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Password requirements: minimum 6 characters (can be extended later)
export const isValidPassword = (password) => {
  return password && password.length >= 6;
};
