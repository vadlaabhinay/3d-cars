import React from 'react';

export default function Home({ onExplore, onBook }) {
  return (
    <>
      <div className="hero-overlay">
        <div className="hero-content">
          <span className="hero-badge">Art of Precision</span>
          <h1 className="hero-title">
            <span>Precision</span>
            <em>Redefined</em>
          </h1>
          <p className="hero-desc">
            Experience the pinnacle of luxury, electric innovation, and raw sports performance.
            Explore our collection interactively with 360° rotation, paint config, and interior
            cockpit viewing in full real-time WebGL.
          </p>
          <div className="hero-buttons">
            <button className="btn-primary" id="hero-btn-explore" onClick={onExplore}>
              Explore Collection
            </button>
            <button className="btn-secondary" id="hero-btn-book" onClick={onBook}>
              Book Test Drive
            </button>
          </div>
        </div>
      </div>
      <div className="scroll-indicator">
        <span>Scroll to explore</span>
        <div className="scroll-line"></div>
      </div>
    </>
  );
}
