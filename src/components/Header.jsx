import React, { useState, useEffect } from 'react';

export default function Header({ activePage, onNavigate, onBookDefault }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { id: 'home',       label: 'Home' },
    { id: 'collection', label: 'Collection' },
    { id: 'admin-page', label: 'Dashboard' },
  ];

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[rgba(6,7,9,0.95)] backdrop-blur-2xl border-b border-white/5 py-3'
          : 'bg-transparent py-5'
      }`}
      style={{ pointerEvents: 'auto' }}
    >
      <div className="max-w-[1400px] mx-auto px-8 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => onNavigate('home')}
          className="flex items-center gap-3 group cursor-pointer bg-transparent border-none"
        >
          <div className="w-10 h-10 rounded-xl gradient-cyan flex items-center justify-center glow-cyan">
            <span className="text-black font-black text-sm tracking-widest" style={{ fontFamily: 'Outfit, sans-serif' }}>V</span>
          </div>
          <div className="text-left">
            <div className="text-white font-black text-lg tracking-[3px] leading-none" style={{ fontFamily: 'Outfit, sans-serif' }}>
              VELOCE
            </div>
            <div className="text-[10px] font-semibold tracking-[4px] text-[#00f3ff] leading-none mt-0.5">
              MOTORS
            </div>
          </div>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map(link => (
            <button
              key={link.id}
              onClick={() => onNavigate(link.id)}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold tracking-widest uppercase transition-all duration-300 cursor-pointer border-none bg-transparent ${
                activePage === link.id
                  ? 'text-[#00f3ff] bg-[rgba(0,243,255,0.1)]'
                  : 'text-[#9ca3af] hover:text-white hover:bg-white/5'
              }`}
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={onBookDefault}
            className="gradient-cyan text-black font-black text-[11px] tracking-[2px] uppercase px-6 py-3 rounded-xl glow-cyan hover:scale-105 hover:shadow-[0_0_30px_rgba(0,243,255,0.5)] transition-all duration-300 cursor-pointer border-none"
            style={{ fontFamily: 'Outfit, sans-serif' }}
          >
            Book Test Drive
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-white p-2 bg-transparent border-none cursor-pointer"
          onClick={() => setMobileOpen(v => !v)}
        >
          <div className={`w-6 h-0.5 bg-white transition-all duration-300 ${mobileOpen ? 'rotate-45 translate-y-1.5' : ''}`} />
          <div className={`w-6 h-0.5 bg-white my-1.5 transition-all duration-300 ${mobileOpen ? 'opacity-0' : ''}`} />
          <div className={`w-6 h-0.5 bg-white transition-all duration-300 ${mobileOpen ? '-rotate-45 -translate-y-1.5' : ''}`} />
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-[rgba(6,7,9,0.98)] backdrop-blur-2xl border-t border-white/5 px-6 py-6 flex flex-col gap-3">
          {navLinks.map(link => (
            <button
              key={link.id}
              onClick={() => { onNavigate(link.id); setMobileOpen(false); }}
              className={`w-full text-left px-5 py-3 rounded-xl text-sm font-semibold tracking-widest uppercase transition-all duration-200 cursor-pointer border-none bg-transparent ${
                activePage === link.id ? 'text-[#00f3ff] bg-[rgba(0,243,255,0.1)]' : 'text-[#9ca3af] hover:text-white hover:bg-white/5'
              }`}
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => { onBookDefault(); setMobileOpen(false); }}
            className="gradient-cyan text-black font-black text-[11px] tracking-[2px] uppercase px-6 py-3 rounded-xl transition-all duration-300 cursor-pointer border-none mt-2"
            style={{ fontFamily: 'Outfit, sans-serif' }}
          >
            Book Test Drive
          </button>
        </div>
      )}
    </header>
  );
}
