// src/components/dashboard/UpvoteButton.jsx
import React, { useState } from 'react';

const UpvoteButton = ({ count, isUpvoted, onClick }) => {
  const [isAnimating, setIsAnimating] = useState(false);

  const handleClick = () => {
    if (isUpvoted) return; // Prevent double upvote if already done
    setIsAnimating(true);
    onClick();
    setTimeout(() => setIsAnimating(false), 600);
  };

  return (
    <button 
      className={`upvote-btn ${isUpvoted ? 'upvoted' : ''} ${isAnimating ? 'animating' : ''}`}
      onClick={handleClick}
      disabled={isUpvoted}
      title={isUpvoted ? "You've already upvoted this" : "Upvote this resource"}
    >
      <span className="upvote-icon">▲</span>
      <span className="upvote-count">{count || 0}</span>
    </button>
  );
};

export default UpvoteButton;
