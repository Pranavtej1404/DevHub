// src/components/dashboard/ResourceList.jsx
import React from 'react';
import ResourceCard from './ResourceCard';

const ResourceList = ({ resources, onUpvote }) => {
  return (
    <div className="resource-grid">
      {resources.map((resource) => (
        <ResourceCard 
          key={resource.id} 
          resource={resource} 
          onUpvote={onUpvote} 
        />
      ))}
    </div>
  );
};

export default ResourceList;
