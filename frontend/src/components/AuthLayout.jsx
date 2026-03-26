// src/components/AuthLayout.jsx
import React from 'react';

const AuthLayout = ({ children, title, subtitle }) => {
  return (
    <div className="auth-layout">
      <div className="auth-container">
        <div className="auth-card">
          <div className="auth-header">
            <h2>{title}</h2>
            {subtitle && <p className="auth-subtitle">{subtitle}</p>}
          </div>
          <div className="auth-body">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
