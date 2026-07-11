import React, { useState, useEffect } from 'react';
import StartLearningButton from './StartLearningButton';
import './LoadingScreen.css';

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);
  const animationDuration = 5500; // 5.5 seconds total for the scene

  useEffect(() => {
    const startTime = Date.now();
    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const pct = Math.min((elapsed / animationDuration) * 100, 100);
      setProgress(Math.round(pct));
      
      if (elapsed >= animationDuration) {
        clearInterval(interval);
        setFadeOut(true);
        setTimeout(onComplete, 800); // Wait for fade-out to complete
      }
    }, 50);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className={`loading-screen-container ${fadeOut ? 'fade-out' : ''}`}>
      <div className="animation-scene">
        
        <h1 className="scene-title">Kuvempunagar Educational Institute</h1>
        
        <div className="school-container">
          <div className="school-roof"></div>
          <div className="school-pillars">
            <div className="pillar"></div>
            <div className="pillar"></div>
            <div className="pillar"></div>
            <div className="pillar"></div>
          </div>
          <div className="school-base">
            <div className="school-door"></div>
          </div>
        </div>

        <div className="road"></div>

        <div className="school-van">
          <div className="van-body">
            <div className="van-window"></div>
            <div className="van-stripe"></div>
          </div>
          <div className="van-wheel wheel-left"></div>
          <div className="van-wheel wheel-right"></div>
        </div>

        <div className="children-group">
          <div className="child child-1"></div>
          <div className="child child-2"></div>
          <div className="child child-3"></div>
        </div>

      </div>
      
      <div className="loading-content-overlay">
        <p className="loading-subtitle">Class is in Session • Welcome</p>

        <div className="progress-bar-container">
          <div className="progress-bar-fill" style={{ width: `${progress}%` }}></div>
        </div>
        <span className="progress-percentage">{progress}%</span>
      </div>

      {/* Start button could optionally skip the sequence */}
      <StartLearningButton isLoading={true} onAction={() => {
        setFadeOut(true);
        setTimeout(onComplete, 800);
      }} />
    </div>
  );
}
