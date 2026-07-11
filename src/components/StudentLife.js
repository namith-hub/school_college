import React, { useState } from 'react';
import { Award, Trophy, Users, Music, Flame, Zap } from 'lucide-react';
import './StudentLife.css';

export default function StudentLife() {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All Highlights' },
    { id: 'clubs', label: 'Student Clubs' },
    { id: 'sports', label: 'Sports & Athletics' },
    { id: 'achieve', label: 'Achievements' }
  ];

  const items = [
    {
      id: 1,
      category: 'clubs',
      title: "Robotics & AI Guild",
      desc: "Students build autonomous rovers, train computer vision models, and prepare for national level hackathons.",
      tag: "Tech & Science",
      icon: Zap
    },
    {
      id: 2,
      category: 'sports',
      title: "Synthetic Turf Football",
      desc: "Inter-school tournaments, weekend coaching academies, and training under licensed football coaches.",
      tag: "Athletics",
      icon: Trophy
    },
    {
      id: 3,
      category: 'achieve',
      title: "National Olympiad Gold",
      desc: "Three of our senior secondary students secured gold medals in the National Mathematics Olympiad 2025.",
      tag: "Academic Laurels",
      icon: Award
    },
    {
      id: 4,
      category: 'clubs',
      title: "Orchestra & Fine Arts",
      desc: "Exploring classical instruments, digital music production, classical dance routines, and exhibition design.",
      tag: "Creative Arts",
      icon: Music
    },
    {
      id: 5,
      category: 'sports',
      title: "Swimming Championship",
      desc: "Our high-school relay team broke the regional record at the inter-institution swimming championship.",
      tag: "Aquatics",
      icon: Flame
    },
    {
      id: 6,
      category: 'achieve',
      title: "Best Delegation - MUN 2025",
      desc: "Kuvempunagar Educational Institute was awarded the 'Best Delegation' trophy at the State Model United Nations conference.",
      tag: "Leadership",
      icon: Users
    }
  ];

  const filteredItems = activeCategory === 'all' 
    ? items 
    : items.filter(item => item.category === activeCategory);

  return (
    <section id="student-life" className="section student-life-section">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header reveal">
          <span className="section-tag">Campus Vibe</span>
          <h2 className="section-title">Vibrant Student Life & Community</h2>
          <p className="section-desc">
            Education goes beyond lecture halls. We foster self-expression, leadership, team coordination, and healthy competition through clubs and sports.
          </p>
        </div>

        {/* Filter Categories */}
        <div className="student-life-filters reveal">
          {categories.map(cat => (
            <button
              key={cat.id}
              className={`filter-btn ${activeCategory === cat.id ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Highlights Grid */}
        <div className="student-life-grid reveal">
          {filteredItems.map(item => {
            const Icon = item.icon;
            return (
              <div key={item.id} className="life-card glass-card gold-border-glow">
                <div className="life-card-header">
                  <div className="life-icon-box">
                    <Icon size={20} />
                  </div>
                  <span className="life-tag">{item.tag}</span>
                </div>
                
                <h3 className="life-title">{item.title}</h3>
                <p className="life-desc">{item.desc}</p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
