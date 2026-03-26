// src/components/Loader.jsx
import React from 'react';

const Loader = ({ size = 'medium', color = '#007bff' }) => {
  const sizeClass = size === 'small' ? 'loader-small' : size === 'large' ? 'loader-large' : 'loader-medium';
  
  return (
    <div className={`loader-container`}>
      <div 
        className={`spinner ${sizeClass}`} 
        style={{ borderTopColor: color }}
        aria-label="Loading..."
      ></div>
    </div>
  );
};

export default Loader;
