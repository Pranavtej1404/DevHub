// src/components/dashboard/LoadingState.jsx
import React from 'react';

const LoadingState = () => {
  return (
    <div className="dashboard-status-container">
      <div className="spinner loader-large"></div>
      <p>Loading amazing resources for you...</p>
    </div>
  );
};

export default LoadingState;
