import React, { useState } from 'react';
import { X, ZoomIn } from 'lucide-react';
import './Gallery.css';

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [lightboxImage, setLightboxImage] = useState(null);

  const filters = [
    { id: 'all', label: 'All Campus Life' },
    { id: 'campus', label: 'Campus & Infrastructure' },
    { id: 'academic', label: 'Academics & Labs' },
    { id: 'sports', label: 'Athletics & Sports' },
    { id: 'events', label: 'Events & Graduation' }
  ];

  const galleryItems = [
    {
      id: 1,
      category: 'campus',
      src: "/assets/gallery_1.jpg",
      title: "Main Campus Courtyard",
      desc: "Sleek architecture meets open green areas at the Bangalore campus."
    },
    {
      id: 2,
      category: 'academic',
      src: "/assets/gallery_2.jpg",
      title: "Modern Science Lab",
      desc: "Middle school students performing biology dissection practices."
    },
    {
      id: 3,
      category: 'sports',
      src: "/assets/gallery_3.jpg",
      title: "Basketball Championship",
      desc: "Kuvempunagar Educational Institute team during the final match of the inter-school league."
    },
    {
      id: 4,
      category: 'academic',
      src: "/assets/gallery_4.png",
      title: "IoT Prototyping Workshop",
      desc: "Robotics club members assembling microcontrollers and neural modules."
    },
    {
      id: 5,
      category: 'events',
      src: "/assets/gallery_5.jpg",
      title: "Graduation Ceremony 2025",
      desc: "Celebrating academic success and leadership journeys of our outgoing batch."
    },
    {
      id: 6,
      category: 'campus',
      src: "/assets/gallery_6.jpg",
      title: "The Central Library Reading Room",
      desc: "A quiet, resource-rich study space for advanced research and reading."
    }
  ];

  const filteredItems = activeFilter === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeFilter);

  return (
    <section id="gallery" className="section gallery-section">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header reveal">
          <span className="section-tag">Visual Chronicles</span>
          <h2 className="section-title">Explore Our Vibrant Campus</h2>
          <p className="section-desc">
            Take a visual tour through our state-of-the-art facilities, classroom research, sport achievements, and graduation events.
          </p>
        </div>

        {/* Filters */}
        <div className="gallery-filters reveal">
          {filters.map(filter => (
            <button
              key={filter.id}
              className={`gallery-filter-btn ${activeFilter === filter.id ? 'active' : ''}`}
              onClick={() => setActiveFilter(filter.id)}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Masonry Grid */}
        <div className="gallery-grid reveal">
          {filteredItems.map(item => (
            <div 
              key={item.id} 
              className="gallery-item-card"
              onClick={() => setLightboxImage(item)}
            >
              <img 
                src={item.src} 
                alt={item.title} 
                className="gallery-img"
              />
              <div className="gallery-item-hover">
                <ZoomIn size={32} className="zoom-icon" />
                <h3 className="item-title">{item.title}</h3>
                <span className="item-desc">{item.desc}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal */}
        {lightboxImage && (
          <div className="lightbox-modal" onClick={() => setLightboxImage(null)}>
            <button className="lightbox-close" onClick={() => setLightboxImage(null)} aria-label="Close Lightbox">
              <X size={32} />
            </button>
            <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
              <img 
                src={lightboxImage.src} 
                alt={lightboxImage.title} 
                className="lightbox-img"
              />
              <div className="lightbox-caption">
                <h3>{lightboxImage.title}</h3>
                <p>{lightboxImage.desc}</p>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
