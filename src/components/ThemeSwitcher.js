import React, { useState, useEffect } from 'react';
import { Palette, Check, Settings, PaintBucket } from 'lucide-react';
import './ThemeSwitcher.css';

const themes = [
  { id: 'ash', name: 'Platinic Ash', bg: '#F1F3F5', accent: '#475569' },
  { id: 'alabaster', name: 'Alabaster Gold', bg: '#FAF6EE', accent: '#D4AF37' },
  { id: 'white', name: 'Platinic White', bg: '#FFFFFF', accent: '#3B82F6' },
  { id: 'rose', name: 'Pastel Rose', bg: '#FFF1F2', accent: '#E11D48' },
  { id: 'sage', name: 'Pastel Sage', bg: '#F0FDF4', accent: '#16A34A' },
  { id: 'lavender', name: 'Pastel Lavender', bg: '#FAF5FF', accent: '#8B5CF6' },
  { id: 'peach', name: 'Pastel Peach', bg: '#FFF7ED', accent: '#F97316' }
];

export default function ThemeSwitcher() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTheme, setActiveTheme] = useState(() => {
    return localStorage.getItem('dws-theme') || 'alabaster';
  });
  const [customBg, setCustomBg] = useState(() => {
    return localStorage.getItem('dws-custom-bg') || '';
  });

  // Apply theme class to document element on load or change
  useEffect(() => {
    // Remove all previous theme classes
    const classes = Array.from(document.documentElement.classList);
    classes.forEach(c => {
      if (c.startsWith('theme-')) {
        document.documentElement.classList.remove(c);
      }
    });
    // Add current theme class
    document.documentElement.classList.add(`theme-${activeTheme}`);
    localStorage.setItem('dws-theme', activeTheme);
  }, [activeTheme]);

  // Apply custom background if selected
  useEffect(() => {
    if (customBg) {
      document.documentElement.style.setProperty('--color-bg-light', customBg);
      // Darken it slightly for the alternate bg
      document.documentElement.style.setProperty('--color-bg-alt', customBg); 
      localStorage.setItem('dws-custom-bg', customBg);
    } else {
      document.documentElement.style.removeProperty('--color-bg-light');
      document.documentElement.style.removeProperty('--color-bg-alt');
      localStorage.removeItem('dws-custom-bg');
    }
  }, [customBg]);

  const handleCustomBgChange = (e) => {
    setCustomBg(e.target.value);
  };

  const clearCustomBg = () => {
    setCustomBg('');
  };

  return (
    <div className={`theme-switcher-wrapper ${isOpen ? 'open' : ''}`}>
      {/* Floating Toggle Button */}
      <button 
        className="theme-switcher-toggle glass-card-dark"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Customize UI Color"
        title="Customize Theme"
      >
        <Settings className={`switcher-icon ${isOpen ? 'rotate' : 'pulse'}`} size={20} />
      </button>

      {/* Floating Panel Panel */}
      <div className="theme-switcher-panel glass-card-dark">
        <div className="panel-header">
          <Palette size={16} className="panel-header-icon" />
          <span>Customize UI Theme</span>
        </div>
        
        <div className="theme-options-list">
          {themes.map((theme) => (
            <button
              key={theme.id}
              className={`theme-option-btn ${activeTheme === theme.id ? 'active' : ''}`}
              onClick={() => setActiveTheme(theme.id)}
              title={theme.name}
            >
              <div 
                className="theme-preview-color" 
                style={{ 
                  background: `linear-gradient(135deg, ${theme.bg} 0%, ${theme.bg} 50%, ${theme.accent} 50%, ${theme.accent} 100%)` 
                }}
              >
                {activeTheme === theme.id && (
                  <div className="check-badge">
                    <Check size={10} strokeWidth={4} />
                  </div>
                )}
              </div>
              <span className="theme-name-label">{theme.name}</span>
            </button>
          ))}
        </div>

        <div className="custom-bg-section">
          <div className="custom-bg-header">
            <PaintBucket size={14} className="panel-header-icon" />
            <span>Custom Background</span>
          </div>
          <div className="custom-bg-controls">
            <input 
              type="color" 
              value={customBg || '#000000'} 
              onChange={handleCustomBgChange}
              className="custom-color-picker"
              title="Choose a custom background color"
            />
            {customBg && (
              <button className="btn-clear-bg" onClick={clearCustomBg}>
                Reset
              </button>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
