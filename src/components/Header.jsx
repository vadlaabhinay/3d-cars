import React, { useState, useEffect } from 'react';

export default function Header({ activePage, onNavigate, onBookDefault }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header id="main-header" className={scrolled ? 'scrolled' : ''}>
      <div className="logo" id="logo-btn" onClick={() => onNavigate('home')}>
        <span>⚡</span> VELOCE
      </div>
      <nav>
        <span className={`nav-link ${activePage === 'home' ? 'active' : ''}`} onClick={() => onNavigate('home')}>Home</span>
        <span className={`nav-link ${activePage === 'collection' || activePage === 'viewer' ? 'active' : ''}`} onClick={() => onNavigate('collection')}>Collection</span>
        <span className={`nav-link ${activePage === 'booking-page' ? 'active' : ''}`} onClick={() => onNavigate('booking-page')}>Book Drive</span>
        <span className={`nav-link ${activePage === 'admin-page' ? 'active' : ''}`} onClick={() => onNavigate('admin-page')}>Admin Dashboard</span>
      </nav>
      <div className="nav-actions">
        <button className="btn-primary" id="nav-cta-btn" onClick={onBookDefault}>Book Appointment</button>
      </div>
    </header>
  );
}
