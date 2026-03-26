// src/components/dashboard/ResourceCard.jsx
import React from 'react';
import UpvoteButton from './UpvoteButton';

const ResourceCard = ({ resource, onUpvote }) => {
  const { id, title, description, url, category, author, upvotes, hasUpvoted } = resource;

  return (
    <div className="resource-card">
      <div className="resource-body">
        <div className="resource-badge">{category || 'General'}</div>
        <h3 className="resource-title">{title}</h3>
        <p className="resource-desc">{description}</p>
        
        <div className="resource-meta">
          {author && <span className="resource-author">Added by {author}</span>}
          <a href={url} target="_blank" rel="noopener noreferrer" className="resource-link">
            Visit Website &rarr;
          </a>
        </div>
      </div>
      
      <div className="resource-footer">
        <div className="upvote-section">
          <UpvoteButton 
            count={upvotes} 
            isUpvoted={hasUpvoted} 
            onClick={() => onUpvote(id)} 
          />
        </div>
      </div>
    </div>
  );
};

export default ResourceCard;
