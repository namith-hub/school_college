import React, { useState, useEffect } from 'react';
import { Menu, X, GraduationCap, ArrowRight } from 'lucide-react';
import './Navbar.css';

export default function Navbar({ currentPage, setCurrentPage, activeSection }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigation = (pageId, e) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);

    if (pageId === 'contact') {
      setCurrentPage('home');
      setTimeout(() => {
        const element = document.getElementById('contact');
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    } else {
      setCurrentPage(pageId);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const navLinks = [
    { label: 'Home', page: 'home' },
    { label: 'About', page: 'about' },
    { label: 'Programs', page: 'programs' },
    { label: 'Facilities', page: 'facilities' },
    { label: 'Student Life', page: 'student-life' },
    { label: 'Gallery', page: 'gallery' },
    { label: 'Careers', page: 'careers' },
    { label: 'Contact', page: 'contact' }
  ];

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container container">
        <a href="#home" className="navbar-logo" onClick={(e) => handleNavigation('home', e)}>
          <div className="logo-icon-box">
            <GraduationCap className="logo-icon" />
          </div>
          <div className="logo-text-box">
            <span className="logo-title">KUVEMPUNAGAR</span>
            <span className="logo-subtitle">EDUCATIONAL INSTITUTE</span>
          </div>
        </a>

        {/* Desktop Menu */}
        <div className="navbar-menu">
          {navLinks.map((link, idx) => {
            const isActive = link.page === 'contact' 
              ? (currentPage === 'home' && activeSection === 'contact')
              : link.page === 'home'
                ? (currentPage === 'home' && activeSection !== 'contact')
                : currentPage === link.page;

            return (
              <a
                key={idx}
                href={`#${link.page}`}
                onClick={(e) => handleNavigation(link.page, e)}
                className={`nav-link ${isActive ? 'active' : ''}`}
              >
                {link.label}
              </a>
            );
          })}
          
          <a href="#contact" className="btn btn-gold btn-nav" onClick={(e) => handleNavigation('contact', e)}>
            Admissions 2026 <ArrowRight size={16} />
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="navbar-toggle" 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle Menu"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <div className={`mobile-menu-drawer ${isMobileMenuOpen ? 'open' : ''}`}>
        <div className="mobile-menu-links">
          {navLinks.map((link, idx) => {
            const isActive = link.page === 'contact' 
              ? (currentPage === 'home' && activeSection === 'contact')
              : link.page === 'home'
                ? (currentPage === 'home' && activeSection !== 'contact')
                : currentPage === link.page;

            return (
              <a
                key={idx}
                href={`#${link.page}`}
                onClick={(e) => handleNavigation(link.page, e)}
                className={`mobile-nav-link ${isActive ? 'active' : ''}`}
              >
                {link.label}
              </a>
            );
          })}
          <a href="#contact" className="btn btn-gold mobile-btn-nav" onClick={(e) => handleNavigation('contact', e)}>
            Admissions 2026 <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </nav>
  );
}
