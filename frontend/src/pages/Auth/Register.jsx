// src/pages/Auth/Register.jsx
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import AuthLayout from '../../components/AuthLayout';
import AuthFormInput from '../../components/AuthFormInput';
import ErrorMessage from '../../components/ErrorMessage';
import { isValidEmail, isValidPassword } from '../../utils/validators';

const Register = () => {
  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const { register: registerUser, loading, error, setError } = useAuth();
  const navigate = useNavigate();
  const [successMessage, setSuccessMessage] = useState('');

  const password = watch('password');

  const onSubmit = async (data) => {
    // Remove confirmPassword before sending to API if backend doesn't expect it
    const { confirmPassword, ...submitData } = data;
    try {
      await registerUser(submitData);
      setSuccessMessage('Registration successful! Please login.');
      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <AuthLayout 
      title="Create Account" 
      subtitle="Sign up to get started."
    >
      <form onSubmit={handleSubmit(onSubmit)} className="auth-form" noValidate>
        {successMessage && <div className="success-message">{successMessage}</div>}
        <ErrorMessage message={error} />
        
        <AuthFormInput
          label="Name / Username"
          type="text"
          id="name"
          placeholder="Enter your name"
          error={errors.name?.message}
          {...register('name', {
            required: 'Name is required'
          })}
        />

        <AuthFormInput
          label="Email"
          type="email"
          id="email"
          placeholder="Enter your email"
          error={errors.email?.message}
          {...register('email', {
            required: 'Email is required',
            validate: (value) => isValidEmail(value) || 'Invalid email format'
          })}
        />

        <AuthFormInput
          label="Password"
          type="password"
          id="password"
          placeholder="Create a password"
          error={errors.password?.message}
          {...register('password', {
            required: 'Password is required',
            validate: (value) => isValidPassword(value) || 'Password must be at least 6 characters'
          })}
        />

        <AuthFormInput
          label="Confirm Password"
          type="password"
          id="confirmPassword"
          placeholder="Confirm your password"
          error={errors.confirmPassword?.message}
          {...register('confirmPassword', {
            required: 'Please confirm your password',
            validate: (value) => value === password || 'Passwords do not match'
          })}
        />

        <button 
          type="submit" 
          className="btn btn-primary btn-block mt-4" 
          disabled={loading || successMessage}
        >
          {loading ? 'Signing up...' : 'Sign Up'}
        </button>

        <p className="auth-redirect">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </form>
    </AuthLayout>
  );
};

export default Register;
