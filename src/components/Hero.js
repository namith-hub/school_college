import React from 'react';
import { ArrowDown, Compass, Award } from 'lucide-react';
import './Hero.css';

export default function Hero({ onExploreClick, onAdmissionClick }) {
  return (
    <section id="hero" className="hero-section">
      <div className="hero-overlay"></div>
      
      {/* Background Image/Video Placeholder */}
      <div className="hero-bg-container">
        <img 
          src="/assets/campus_hero.png" 
          alt="Premium Campus" 
          className="hero-bg-image"
          onError={(e) => {
            // Fallback to stylized abstract SVG background if image fails to load initially
            e.target.style.display = 'none';
          }}
        />
        <div className="hero-bg-fallback"></div>
      </div>

      <div className="container hero-container">
        <div className="hero-content">
          <div className="hero-badge pulse-element">
            <Award className="hero-badge-icon" size={16} />
            <span>Top-Ranked International Academy</span>
          </div>
          
          <h1 className="hero-title">
            Shaping Global Leaders <br />
            <span className="text-highlight">Fostering Innovation</span>
          </h1>
          
          <p className="hero-description">
            Empowering students to think beyond margins. Welcome to Kuvempunagar Educational Institute, where academic rigor meets creative inquiry. We empower student learning with digital-first classrooms, world-class labs, and an inspiring global community.
          </p>

          <div className="hero-actions">
            <button className="btn btn-gold" onClick={onAdmissionClick}>
              Apply for Admission <Compass size={18} />
            </button>
            <button className="btn btn-outline-gold" onClick={onExploreClick}>
              Explore Programs <ArrowDown size={18} />
            </button>
          </div>
        </div>

        {/* Highlight Stats Row */}
        <div className="hero-stats-grid glass-card-dark reveal-scale">
          <div className="stat-item">
            <h3 className="stat-number">100%</h3>
            <p className="stat-label">College Placement</p>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <h3 className="stat-number">50+</h3>
            <p className="stat-label">Advanced Labs</p>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <h3 className="stat-number">12:1</h3>
            <p className="stat-label">Student-Teacher Ratio</p>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <h3 className="stat-number">25k+</h3>
            <p className="stat-label">Alumni Network</p>
          </div>
        </div>
      </div>

      <a href="#about" className="scroll-indicator" onClick={(e) => {
        e.preventDefault();
        document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
      }}>
        <span>Discover Kuvempu</span>
        <ArrowDown size={20} className="scroll-arrow" />
      </a>
    </section>
  );
}
