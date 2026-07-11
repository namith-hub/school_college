import React from 'react';
import { GraduationCap, Mail, Phone, Send, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';
import './Footer.css';

export default function Footer({ setCurrentPage }) {
  const handleNavigation = (pageId, sectionId, e) => {
    e.preventDefault();
    setCurrentPage(pageId);
    
    if (sectionId) {
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    alert("Thank you for subscribing to our academic newsletter!");
    e.target.reset();
  };

  return (
    <footer className="footer-container">
      <div className="footer-top container">
        
        {/* Logo & Description */}
        <div className="footer-col col-brand">
          <a href="#home" className="footer-logo" onClick={(e) => handleNavigation('home', null, e)}>
            <div className="footer-logo-icon">
              <GraduationCap size={24} />
            </div>
            <div className="footer-logo-text">
              <span className="logo-title">KUVEMPUNAGAR</span>
              <span className="logo-subtitle">EDUCATIONAL INSTITUTE</span>
            </div>
          </a>
          <p className="brand-desc">
            Kuvempunagar Educational Institute is committed to delivering a premier, future-ready curriculum that sparks scientific inquiry, critical thinking, and character integrity.
          </p>
          <div className="social-links-row">
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="social-circle" aria-label="Facebook"><Facebook size={18} /></a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="social-circle" aria-label="Twitter"><Twitter size={18} /></a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="social-circle" aria-label="LinkedIn"><Linkedin size={18} /></a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="social-circle" aria-label="Instagram"><Instagram size={18} /></a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-col">
          <h3>Quick Links</h3>
          <ul className="footer-links">
            <li><a href="#home" onClick={(e) => handleNavigation('home', null, e)}>Home Portal</a></li>
            <li><a href="#about" onClick={(e) => handleNavigation('about', null, e)}>About Institution</a></li>
            <li><a href="#programs" onClick={(e) => handleNavigation('programs', null, e)}>Academic Programs</a></li>
            <li><a href="#facilities" onClick={(e) => handleNavigation('facilities', null, e)}>Campus Facilities</a></li>
            <li><a href="#student-life" onClick={(e) => handleNavigation('student-life', null, e)}>Student Life & Clubs</a></li>
            <li><a href="#gallery" onClick={(e) => handleNavigation('gallery', null, e)}>Masonry Gallery</a></li>
            <li><a href="#faq" onClick={(e) => handleNavigation('home', 'faq', e)}>Common FAQs</a></li>
            <li><a href="#careers" onClick={(e) => handleNavigation('careers', null, e)}>Faculty Recruitment</a></li>
          </ul>
        </div>

        {/* Academic Streams */}
        <div className="footer-col">
          <h3>Our Portfolios</h3>
          <ul className="footer-links">
            <li><a href="#programs" onClick={(e) => handleNavigation('programs', null, e)}>Primary School (CBSE)</a></li>
            <li><a href="#programs" onClick={(e) => handleNavigation('programs', null, e)}>High School (ICSE)</a></li>
            <li><a href="#programs" onClick={(e) => handleNavigation('programs', null, e)}>PU Science (PCMB / PCMC)</a></li>
            <li><a href="#programs" onClick={(e) => handleNavigation('programs', null, e)}>PU Commerce (CEBA)</a></li>
            <li><a href="#programs" onClick={(e) => handleNavigation('programs', null, e)}>BCA (Software Systems)</a></li>
            <li><a href="#programs" onClick={(e) => handleNavigation('programs', null, e)}>B.Sc. Data Science & AI</a></li>
          </ul>
        </div>

        {/* Newsletter & Contact */}
        <div className="footer-col col-news">
          <h3>Subscribe Newsletter</h3>
          <p className="news-desc">Stay updated with academic schedules, sports championships, and campus events.</p>
          
          <form onSubmit={handleSubscribe} className="newsletter-form">
            <input 
              type="email" 
              required
              placeholder="Enter email address" 
              className="form-control form-control-glass newsletter-input"
            />
            <button type="submit" className="newsletter-submit" aria-label="Subscribe">
              <Send size={16} />
            </button>
          </form>

          <div className="contact-compact">
            <div className="contact-line">
              <Phone size={14} className="contact-icon" />
              <span>+91 80 4992 0011</span>
            </div>
            <div className="contact-line">
              <Mail size={14} className="contact-icon" />
              <span>info@kuvempunagar.edu.in</span>
            </div>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        <div className="container bottom-content">
          <p>© {new Date().getFullYear()} Kuvempunagar Educational Institute. All Rights Reserved.</p>
          <div className="bottom-links">
            <a href="#privacy" onClick={(e) => handleNavigation('home', null, e)}>Privacy Policy</a>
            <span>•</span>
            <a href="#terms" onClick={(e) => handleNavigation('home', null, e)}>Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
