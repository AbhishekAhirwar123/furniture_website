// src/components/FloatingPanel.js
import React, { useState } from 'react';
import { FiThumbsUp, FiThumbsDown, FiShare2 } from 'react-icons/fi';

function FloatingPanel() {
  // Use state to manage the counts, which can be updated later via API or user interaction
  const [likes, setLikes] = useState(443);
  const [dislikes, setDislikes] = useState(5);

  return (
    <div className="floating-panel">
      
      {/* Like Button */}
      <div 
        className="panel-item" 
        onClick={() => setLikes(likes + 1)} // Simple counter logic
        title="Like this page"
      >
        <FiThumbsUp className="panel-icon" />
        <span className="panel-count">{likes}</span>
      </div>

      {/* Dislike Button */}
      <div 
        className="panel-item" 
        onClick={() => setDislikes(dislikes + 1)} // Simple counter logic
        title="Dislike this page"
      >
        <FiThumbsDown className="panel-icon" />
        <span className="panel-count">{dislikes}</span>
      </div>

      {/* Share Button (Action Placeholder) */}
      <div 
        className="panel-item" 
        onClick={() => alert("Ready to share this awesome store!")}
        title="Share with friends"
      >
        <FiShare2 className="panel-icon" />
        <span className="panel-count">Share</span>
      </div>
    </div>
  );
}

export default FloatingPanel;