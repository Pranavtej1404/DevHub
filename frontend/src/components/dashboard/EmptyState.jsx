// src/components/dashboard/EmptyState.jsx
import React from 'react';

const EmptyState = ({ searchQuery, onClear }) => {
  return (
    <div className="dashboard-status-container empty">
      <div className="empty-icon">📁</div>
      <h3>No resources found</h3>
      {searchQuery ? (
        <>
          <p>We couldn't find any resources matching "<strong>{searchQuery}</strong>".</p>
          <button className="btn btn-primary mt-4" onClick={onClear}>
            Clear Search
          </button>
        </>
      ) : (
        <p>There are no resources available yet. Check back soon!</p>
      )}
    </div>
  );
};

export default EmptyState;
