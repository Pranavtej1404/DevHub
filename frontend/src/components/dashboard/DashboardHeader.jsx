// src/components/dashboard/DashboardHeader.jsx
import React from 'react';

const DashboardHeader = ({ title }) => {
  return (
    <header className="dashboard-header">
      <div className="header-content">
        <h1>{title || 'Developer Resource Hub'}</h1>
        <p className="header-subtitle">Discover and upvote the best resources for developers.</p>
      </div>
    </header>
  );
};

export default DashboardHeader;
