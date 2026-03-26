// src/components/dashboard/ErrorState.jsx
import React from 'react';

const ErrorState = ({ message, onRetry }) => {
  return (
    <div className="dashboard-status-container error">
      <div className="error-icon">⚠️</div>
      <h3>Something went wrong</h3>
      <p>{message || 'Unable to load resources at the moment.'}</p>
      {onRetry && (
        <button className="btn btn-primary mt-4" onClick={onRetry}>
          Try Again
        </button>
      )}
    </div>
  );
};

export default ErrorState;
