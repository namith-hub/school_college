import React, { useState } from 'react';
import { GraduationCap, Sparkles } from 'lucide-react';
import './StartLearningButton.css';

export default function StartLearningButton({ isLoading, onAction }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div className="fab-container">
      <div className={`fab-tooltip ${hovered ? 'visible' : ''}`}>
        {isLoading ? 'Enter Campus' : 'Start Learning'}
      </div>

      <button 
        className="fab-button premium-glow"
        onClick={onAction}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        aria-label={isLoading ? 'Enter Campus' : 'Start Learning'}
      >
        <div className="fab-star-glow">
          <Sparkles className="star-bg-icon" />
        </div>
        
        <div className="fab-icon-wrapper">
          <GraduationCap className="fab-icon" size={40} />
        </div>
      </button>
    </div>
  );
}
