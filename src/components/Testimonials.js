import React, { useState } from 'react';
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import './Testimonials.css';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
    {
      id: 1,
      quote: "The academic rigor at Kuvempunagar Educational Institute is perfectly balanced with student care. My daughter was coached for the national Olympiads and secured a top rank, all while enjoying robotics and music. The teachers here modeled mentorship, not just instruction.",
      name: "Sarah Jenkins",
      role: "Parent of Grade 10 Student",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150"
    },
    {
      id: 2,
      quote: "Kuvempunagar Educational Institute didn't just help me score high grades; it built my confidence. The IoT makerspace was my home for two years, where I created a smart watering project. Today, as a computer science undergraduate at Oxford, I owe it all to the foundation laid here.",
      name: "Arhan Sen",
      role: "Alumnus, Class of 2025",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150"
    },
    {
      id: 3,
      quote: "As working parents, safety, transport sync, and ethics were our top concerns. Kuvempunagar Educational Institute's GPS-tracked transit, prompt portal updates, and strong focus on character-first leadership have given us absolute peace of mind. We couldn't ask for a better school.",
      name: "Marcus & Elena Diaz",
      role: "Parents of Middle School Student",
      image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=150"
    }
  ];

  const handleNext = () => {
    setActiveIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  return (
    <section id="testimonials" className="section testimonials-section">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header reveal">
          <span className="section-tag">Reviews & Stories</span>
          <h2 className="section-title">What Our Community Says</h2>
          <p className="section-desc">
            Read first-hand accounts from parents and former students about their educational journeys with Kuvempunagar Educational Institute.
          </p>
        </div>

        {/* Carousel Slider */}
        <div className="testimonials-slider-container reveal">
          <div className="quote-icon-decor">
            <Quote size={80} />
          </div>

          <div className="slider-viewport">
            <div className="testimonials-track" style={{ transform: `translateX(-${activeIndex * 100}%)` }}>
              {testimonials.map((test) => (
                <div key={test.id} className="testimonial-slide">
                  <div className="testimonial-card glass-card">
                    <div className="stars-box">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="star-icon" size={18} fill="#D4AF37" stroke="#D4AF37" />
                      ))}
                    </div>
                    
                    <p className="testimonial-text">"{test.quote}"</p>
                    
                    <div className="testimonial-user">
                      <img 
                        src={test.image} 
                        alt={test.name} 
                        className="user-image"
                      />
                      <div className="user-info">
                        <h4 className="user-name">{test.name}</h4>
                        <p className="user-role">{test.role}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Dots */}
          <div className="slider-nav">
            <div className="slider-dots">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  className={`slider-dot ${activeIndex === idx ? 'active' : ''}`}
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Go to testimonial ${idx + 1}`}
                />
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
