// src/pages/Auth/Login.jsx
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import AuthLayout from '../../components/AuthLayout';
import AuthFormInput from '../../components/AuthFormInput';
import ErrorMessage from '../../components/ErrorMessage';
import { isValidEmail } from '../../utils/validators';

const Login = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const { login, loading, error, setError } = useAuth();
  const navigate = useNavigate();
  const [successMsg, setSuccessMsg] = useState('');

  const onSubmit = async (data) => {
    try {
      await login(data);
      setSuccessMsg('Login successful! Redirecting...');
      // In a real app with a dashboard, we would redirect:
      // navigate('/dashboard');
      // For this auth-only task, we can just show success or redirect to a placeholder.
    } catch (err) {
      // Error is handled by useAuth hook and populated in `error` state
      console.error(err);
    }
  };

  return (
    <AuthLayout 
      title="Welcome Back" 
      subtitle="Please enter your details to sign in."
    >
      <form onSubmit={handleSubmit(onSubmit)} className="auth-form" noValidate>
        {successMsg && <div className="success-message">{successMsg}</div>}
        <ErrorMessage message={error} />
        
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
          placeholder="Enter your password"
          error={errors.password?.message}
          {...register('password', {
            required: 'Password is required'
          })}
        />

        <button 
          type="submit" 
          className="btn btn-primary btn-block mt-4" 
          disabled={loading}
        >
          {loading ? 'Signing in...' : 'Sign In'}
        </button>

        <p className="auth-redirect">
          Don't have an account? <Link to="/register">Sign up</Link>
        </p>
      </form>
      
      {/* 
        NOTE for Future Devs:
        Upvote button and Live UI update belong to feature/dashboard-frontend.
        Do not add dashboard logic here.
      */}
    </AuthLayout>
  );
};

export default Login;
