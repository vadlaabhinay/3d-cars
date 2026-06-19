import React from 'react';

export default function Home({ onExplore, onBook }) {
  return (
    <>
      {/* Hero overlay with glassmorphic card */}
      <div className="relative min-h-screen flex items-center">
        {/* Left hero content */}
        <div className="max-w-[1400px] mx-auto px-8 w-full">
          <div className="max-w-xl">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[rgba(0,243,255,0.25)] bg-[rgba(0,243,255,0.07)] mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00f3ff] animate-pulse" />
              <span className="text-[#00f3ff] text-xs font-bold tracking-[3px] uppercase">Art of Precision</span>
            </div>

            {/* Headline */}
            <h1
              className="font-black leading-none mb-6 tracking-tight"
              style={{ fontFamily: 'Outfit, sans-serif', fontSize: 'clamp(56px, 8vw, 100px)' }}
            >
              <span className="block text-white">Precision</span>
              <span className="block gradient-text-cyan italic">Redefined.</span>
            </h1>

            {/* Subtext */}
            <p className="text-[#9ca3af] text-lg leading-relaxed mb-10 max-w-md">
              Experience the pinnacle of luxury, electric innovation, and raw sports performance — with full 
              <span className="text-white font-semibold"> 360° WebGL </span>
              configurator & interior cabin view.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <button
                id="hero-btn-explore"
                onClick={onExplore}
                className="gradient-cyan text-black font-black text-sm tracking-[2px] uppercase px-8 py-4 rounded-2xl glow-cyan hover:scale-105 hover:shadow-[0_0_40px_rgba(0,243,255,0.5)] transition-all duration-300 cursor-pointer border-none"
                style={{ fontFamily: 'Outfit, sans-serif' }}
              >
                Explore Collection
              </button>
              <button
                id="hero-btn-book"
                onClick={onBook}
                className="text-white font-bold text-sm tracking-[2px] uppercase px-8 py-4 rounded-2xl border border-white/20 hover:border-white/50 hover:bg-white/5 transition-all duration-300 cursor-pointer bg-transparent"
                style={{ fontFamily: 'Outfit, sans-serif' }}
              >
                Book Test Drive
              </button>
            </div>

            {/* Stats Row */}
            <div className="flex gap-10 mt-14 pt-10 border-t border-white/5">
              {[
                { val: '6', label: 'Premium Models' },
                { val: '4', label: 'Showroom Locations' },
                { val: '360°', label: 'WebGL Viewer' },
              ].map((s, i) => (
                <div key={i}>
                  <div
                    className="text-3xl font-black gradient-text-cyan"
                    style={{ fontFamily: 'Outfit, sans-serif' }}
                  >{s.val}</div>
                  <div className="text-xs font-semibold text-[#9ca3af] tracking-widest uppercase mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right decorative panel */}
        <div className="absolute right-8 top-1/2 -translate-y-1/2 hidden xl:flex flex-col gap-4">
          {['SPORTS', 'EV', 'SUV', 'SEDAN'].map((cat, i) => (
            <div
              key={cat}
              onClick={onExplore}
              className="glass-panel px-5 py-3 cursor-pointer hover:border-[rgba(0,243,255,0.3)] hover:bg-[rgba(0,243,255,0.05)] transition-all duration-300 text-center group"
            >
              <div className="text-[10px] font-black tracking-[3px] text-[#9ca3af] group-hover:text-[#00f3ff] transition-colors">{cat}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="scroll-indicator">
        <span>Scroll to explore</span>
        <div className="scroll-line" />
      </div>
    </>
  );
}
