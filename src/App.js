import React, { useState, useEffect } from 'react';
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Programs from './components/Programs';
import Facilities from './components/Facilities';
import StudentLife from './components/StudentLife';
import Testimonials from './components/Testimonials';
import Gallery from './components/Gallery';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Careers from './components/Careers';
import Footer from './components/Footer';
import ThemeSwitcher from './components/ThemeSwitcher';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState('home'); // home, careers
  const [activeSection, setActiveSection] = useState('hero');

  // Trigger scroll-reveal animations and watch active section
  useEffect(() => {
    if (isLoading) return;

    // Observe active sections for navbar highlight (only on home page)
    const sectionIds = currentPage === 'home' ? ['hero', 'contact'] : [];
    const sectionObservers = sectionIds.map(id => {
      const el = document.getElementById(id);
      if (!el) return null;

      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setActiveSection(id);
          }
        });
      }, { threshold: 0.3 }); // Highlight when 30% of section is visible

      observer.observe(el);
      return { observer, el };
    }).filter(Boolean);

    // Observe reveal elements for scroll-fade-in animation
    const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -50px 0px" });

    revealElements.forEach(el => revealObserver.observe(el));

    return () => {
      sectionObservers.forEach(({ observer, el }) => observer.unobserve(el));
      revealElements.forEach(el => revealObserver.unobserve(el));
    };
  }, [isLoading, currentPage]);

  const handleEnquireClick = () => {
    setCurrentPage('home');
    setTimeout(() => {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleExploreClick = () => {
    setCurrentPage('programs');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (isLoading) {
    return <LoadingScreen onComplete={() => setIsLoading(false)} />;
  }

  return (
    <div className="App">
      <div className="bg-glow-orb orb-1"></div>
      <div className="bg-glow-orb orb-2"></div>
      <Navbar 
        currentPage={currentPage} 
        setCurrentPage={setCurrentPage} 
        activeSection={activeSection} 
      />

      {currentPage === 'home' ? (
        <>
          <Hero 
            onExploreClick={handleExploreClick} 
            onAdmissionClick={handleEnquireClick} 
          />
          <Testimonials />
          <FAQ />
          <Contact />
        </>
      ) : currentPage === 'about' ? (
        <About />
      ) : currentPage === 'programs' ? (
        <Programs onEnquireClick={handleEnquireClick} />
      ) : currentPage === 'facilities' ? (
        <Facilities />
      ) : currentPage === 'student-life' ? (
        <StudentLife />
      ) : currentPage === 'gallery' ? (
        <Gallery />
      ) : currentPage === 'careers' ? (
        <Careers />
      ) : null}

      <Footer setCurrentPage={setCurrentPage} />
      <ThemeSwitcher />
    </div>
  );
}
