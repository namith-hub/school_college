import React from 'react';
import { Eye, Target, Award, Shield, Users, Sparkles } from 'lucide-react';
import './About.css';

export default function About() {
  return (
    <section id="about" className="section about-section">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header reveal">
          <span className="section-tag">About Our Institution</span>
          <h2 className="section-title">Nurturing Minds, Shaping Destinies</h2>
          <p className="section-desc">
            Founded on the pillars of academic rigor, integrity, and future-ready innovation, Kuvempunagar Educational Institute provides a holistic pathway from preschool to higher education.
          </p>
        </div>

        {/* Vision & Mission Grid */}
        <div className="about-grid reveal">
          <div className="glass-card about-card gold-border-glow">
            <div className="card-icon-box">
              <Eye className="card-icon" />
            </div>
            <h3>Our Vision</h3>
            <p>
              To be a global beacon of education, inspiring students to lead with integrity, innovate with purpose, and adapt gracefully to an ever-evolving world.
            </p>
          </div>

          <div className="glass-card about-card gold-border-glow">
            <div className="card-icon-box">
              <Target className="card-icon" />
            </div>
            <h3>Our Mission</h3>
            <p>
              To deliver an immersive, technology-driven curriculum that values critical inquiry, fosters personal growth, and builds inclusive social responsibility.
            </p>
          </div>
        </div>

        {/* Leadership & Director Panel */}
        <div className="leadership-panel reveal-scale">
          <div className="leadership-image-box">
            <img 
              src="/assets/leadership.jpg" 
              alt="Director Dr. Evelyn Thorne" 
              className="leadership-image"
              onError={(e) => {
                e.target.src = "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600";
              }}
            />
            <div className="leadership-image-border"></div>
          </div>
          
          <div className="leadership-content">
            <div className="quote-badge">
              <Sparkles size={16} /> Director's Address
            </div>
            <h3 className="leadership-heading">"Inspiring students to explore, innovate, and lead."</h3>
            <p className="leadership-quote">
              "Education at Kuvempunagar Educational Institute is not about memorizing static facts; it is about building dynamic cognitive architectures. We nurture thinkers who challenge constraints and design human-centric solutions. Our learning spaces encourage students to fail forward, build collaborative prototypes, and lead with empathy."
            </p>
            <div className="leadership-author">
              <h4 className="author-name">Dr. Evelyn Thorne</h4>
              <p className="author-title">Founder & Managing Director, PhD Oxford University</p>
            </div>
          </div>
        </div>

        {/* Core Values Section */}
        <div className="values-showcase reveal">
          <h3 className="values-title">Our Pillars of Excellence</h3>
          <div className="values-grid">
            <div className="value-item">
              <Shield className="value-icon" />
              <h4>Integrity First</h4>
              <p>Honesty, ethics, and mutual respect guide every classroom interaction.</p>
            </div>
            <div className="value-item">
              <Award className="value-icon" />
              <h4>Academic Rigor</h4>
              <p>Challenging academic frameworks backed by top university placement programs.</p>
            </div>
            <div className="value-item">
              <Users className="value-icon" />
              <h4>Inclusive Community</h4>
              <p>A diverse student body learning global cultures and collaborative empathy.</p>
            </div>
            <div className="value-item">
              <Sparkles className="value-icon" />
              <h4>Innovative Spirit</h4>
              <p>State-of-the-art makerspaces, robotics hubs, and active digital curriculum integration.</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
