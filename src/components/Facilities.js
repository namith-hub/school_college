import React from 'react';
import { Presentation, Beaker, BookOpen, Bus, Trophy, Cpu } from 'lucide-react';
import './Facilities.css';

export default function Facilities() {
  const facilities = [
    {
      title: "Smart Classrooms",
      description: "Interactive smartboards, ergonomic seating, and acoustic control systems providing a sensory-optimized learning environment.",
      icon: Presentation,
      image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&q=80&w=600"
    },
    {
      title: "Advanced Science Labs",
      description: "State-of-the-art research stations for Physics, Chemistry, and Biology, equipped with safe high-end testing devices.",
      icon: Beaker,
      image: "https://images.unsplash.com/photo-1518152006812-edab29b069ac?auto=format&fit=crop&q=80&w=600"
    },
    {
      title: "The Digital Library",
      description: "Access to over 50,000 physical volumes and an extensive online portal offering international journals and databases.",
      icon: BookOpen,
      image: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&q=80&w=600"
    },
    {
      title: "Innovation Hub & Makerspace",
      description: "Equipped with 3D printers, laser cutters, and IoT development kits where students build physical software prototypes.",
      icon: Cpu,
      image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=600"
    },
    {
      title: "Academic Transport System",
      description: "A secure, GPS-tracked fleet of buses covering major parts of the city with real-time location alerts for parents.",
      icon: Bus,
      image: "https://images.unsplash.com/photo-1557223562-6c77ef16210f?auto=format&fit=crop&q=80&w=600"
    },
    {
      title: "Athletic & Sports Arena",
      description: "An Olympic-size pool, indoor badminton courts, a synthetic running track, and FIFA-standard football turf.",
      icon: Trophy,
      image: "https://images.unsplash.com/photo-1587280501635-68a0e82cd5ff?auto=format&fit=crop&q=80&w=600"
    }
  ];

  return (
    <section id="facilities" className="section facilities-section">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header reveal">
          <span className="section-tag">Campus Infrastructure</span>
          <h2 className="section-title">World-Class Facilities for Modern Learners</h2>
          <p className="section-desc">
            Our campus is a self-contained learning ecosystem designed to inspire creativity, foster deep scientific research, and support physical wellness.
          </p>
        </div>

        {/* Facilities Grid */}
        <div className="facilities-grid reveal">
          {facilities.map((fac, idx) => {
            const Icon = fac.icon;
            return (
              <div key={idx} className="facility-card">
                <div className="facility-image-wrapper">
                  <img 
                    src={fac.image} 
                    alt={fac.title} 
                    className="facility-image"
                  />
                  <div className="facility-image-overlay"></div>
                </div>

                <div className="facility-content">
                  <div className="facility-icon-box">
                    <Icon className="facility-icon" />
                  </div>
                  <h3 className="facility-title">{fac.title}</h3>
                  <p className="facility-desc">{fac.description}</p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
