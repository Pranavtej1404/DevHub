// src/pages/NotFound.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="not-found-container">
      <h1>404</h1>
      <p>Oops! The page you're looking for doesn't exist.</p>
      <Link to="/login" className="btn btn-primary mt-4">
        Go to Login
      </Link>
    </div>
  );
};

export default NotFound;
