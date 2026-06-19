import React, { useState, useRef, useEffect } from 'react';

// ── Canvas Wireframe Blueprint ────────────────────────────────────────────────
function CarCardCanvas({ colorHex, isHovered }) {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let angle = 0;
    let animId = null;
    function resize() {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
    }
    resize();
    window.addEventListener('resize', resize);
    function project(v) {
      const cos = Math.cos(angle), sin = Math.sin(angle);
      const rx = v.x * cos - v.z * sin;
      const rz = v.x * sin + v.z * cos;
      const ry = v.y;
      const fov = 3.5;
      const z = rz + fov;
      const sc = fov / z;
      return { x: rx * sc, y: ry * sc };
    }
    function draw() {
      const w = canvas.width / (window.devicePixelRatio || 1);
      const h = canvas.height / (window.devicePixelRatio || 1);
      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = 'rgba(0,243,255,0.04)';
      ctx.lineWidth = 1;
      for (let i = 0; i < w; i += 20) { ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, h); ctx.stroke(); }
      for (let j = 0; j < h; j += 20) { ctx.beginPath(); ctx.moveTo(0, j); ctx.lineTo(w, j); ctx.stroke(); }
      ctx.save();
      ctx.translate(w / 2, h / 2 + 10);
      const scale = isHovered ? 46 : 40;
      const vertices = [
        { x: -1, y: 0, z: -2 }, { x: 1, y: 0, z: -2 },
        { x: 1, y: 0, z: 2 },   { x: -1, y: 0, z: 2 },
        { x: -0.9, y: -0.4, z: -1.8 }, { x: 0.9, y: -0.4, z: -1.8 },
        { x: 0.8, y: -0.5, z: 0.2 },   { x: -0.8, y: -0.5, z: 0.2 },
        { x: -0.95, y: -0.15, z: 1.9 }, { x: 0.95, y: -0.15, z: 1.9 },
      ];
      const edges = [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[8,9],[2,9],[3,8],[7,8],[6,9],[0,4],[1,5]];
      const projected = vertices.map(v => {
        const p = project(v);
        return { x: p.x * scale, y: p.y * scale };
      });
      ctx.strokeStyle = colorHex || '#00f3ff';
      ctx.lineWidth = isHovered ? 1.5 : 1;
      ctx.globalAlpha = isHovered ? 0.85 : 0.45;
      ctx.shadowBlur = isHovered ? 10 : 0;
      ctx.shadowColor = colorHex || '#00f3ff';
      edges.forEach(([a, b]) => {
        ctx.beginPath();
        ctx.moveTo(projected[a].x, projected[a].y);
        ctx.lineTo(projected[b].x, projected[b].y);
        ctx.stroke();
      });
      // Cabin roof
      ctx.beginPath();
      ctx.moveTo(projected[4].x, projected[4].y - 14);
      ctx.lineTo(projected[5].x, projected[5].y - 14);
      ctx.lineTo(projected[6].x, projected[6].y - 18);
      ctx.lineTo(projected[7].x, projected[7].y - 18);
      ctx.closePath();
      ctx.stroke();
      ctx.restore();
      angle += isHovered ? 0.018 : 0.006;
      animId = requestAnimationFrame(draw);
    }
    draw();
    return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', resize); };
  }, [isHovered, colorHex]);
  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />;
}

// ── Single Car Card ───────────────────────────────────────────────────────────
function CarCard({ car, isCompared, onSelect, onToggleCompare, onBook }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      className={`relative glass-panel overflow-hidden cursor-pointer group transition-all duration-500 flex flex-col ${
        isCompared ? 'border-[rgba(0,243,255,0.4)] shadow-[0_0_24px_rgba(0,243,255,0.18)]' : 'hover:border-[rgba(0,243,255,0.2)] hover:shadow-[0_0_30px_rgba(0,0,0,0.6)]'
      } hover:-translate-y-2`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Canvas Blueprint */}
      <div className="relative h-48 overflow-hidden bg-[rgba(6,7,9,0.8)]">
        <CarCardCanvas colorHex={car.colors[0]?.hex} isHovered={hovered} />
        {/* Car Photo overlay */}
        <img
          src={car.image}
          alt={car.name}
          className="absolute inset-0 w-full h-full object-cover transition-all duration-700"
          style={{ opacity: hovered ? 0.12 : 0.55, mixBlendMode: 'luminosity' }}
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[rgba(6,7,9,0.95)] via-[rgba(6,7,9,0.3)] to-transparent" />

        {/* Category badge */}
        <div className="absolute top-4 left-4">
          <span className="text-[10px] font-black tracking-[2px] uppercase px-3 py-1.5 rounded-full border border-[rgba(0,243,255,0.3)] text-[#00f3ff] bg-[rgba(0,243,255,0.07)]">
            {car.category}
          </span>
        </div>

        {/* Compare toggle */}
        <button
          onClick={e => { e.stopPropagation(); onToggleCompare(car.id); }}
          className={`absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center text-xs border transition-all duration-200 cursor-pointer ${
            isCompared
              ? 'bg-[#00f3ff] border-[#00f3ff] text-black'
              : 'bg-transparent border-white/20 text-white/60 hover:border-[#00f3ff] hover:text-[#00f3ff]'
          }`}
          title="Compare"
        >
          {isCompared ? '✓' : '+'}
        </button>

        {/* Price tag */}
        <div className="absolute bottom-4 right-4">
          <span className="text-sm font-black text-[#d4af37] text-glow-gold" style={{ fontFamily: 'Outfit, sans-serif' }}>
            ${car.price.toLocaleString()}
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-6 flex flex-col flex-1">
        <div className="mb-4">
          <p className="text-[10px] font-bold tracking-[3px] text-[#9ca3af] uppercase mb-1">{car.brand}</p>
          <h3 className="text-xl font-black text-white uppercase tracking-wide" style={{ fontFamily: 'Outfit, sans-serif' }}>{car.name}</h3>
          <p className="text-[#9ca3af] text-xs mt-1.5 leading-relaxed line-clamp-2">{car.description}</p>
        </div>

        {/* Spec pills */}
        <div className="grid grid-cols-3 gap-2 mb-5">
          {[
            { v: car.horsepower, l: 'Power' },
            { v: car.acceleration, l: '0-100' },
            { v: car.topSpeed, l: 'Top Speed' },
          ].map(s => (
            <div key={s.l} className="bg-[rgba(255,255,255,0.03)] border border-white/5 rounded-xl p-2.5 text-center">
              <div className="text-sm font-black text-[#00f3ff]" style={{ fontFamily: 'Outfit, sans-serif' }}>{s.v}</div>
              <div className="text-[9px] font-semibold text-[#9ca3af] uppercase tracking-wider mt-0.5">{s.l}</div>
            </div>
          ))}
        </div>

        {/* Color dots */}
        <div className="flex items-center gap-2 mb-5">
          {car.colors.slice(0, 5).map((col, i) => (
            <span
              key={i}
              className="w-4 h-4 rounded-full border border-white/20 flex-shrink-0"
              style={{ backgroundColor: col.hex }}
              title={col.name}
            />
          ))}
          {car.colors.length > 5 && (
            <span className="text-[10px] text-[#9ca3af]">+{car.colors.length - 5}</span>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 mt-auto">
          <button
            onClick={() => onSelect(car.id)}
            className="flex-1 gradient-cyan text-black font-black text-xs tracking-[1.5px] uppercase py-3 rounded-xl hover:scale-105 hover:shadow-[0_0_20px_rgba(0,243,255,0.4)] transition-all duration-300 cursor-pointer border-none"
            style={{ fontFamily: 'Outfit, sans-serif' }}
          >
            3D View
          </button>
          <button
            onClick={() => onBook(car.id)}
            className="flex-1 bg-transparent text-white font-bold text-xs tracking-[1.5px] uppercase py-3 rounded-xl border border-white/15 hover:border-white/40 hover:bg-white/5 transition-all duration-300 cursor-pointer"
            style={{ fontFamily: 'Outfit, sans-serif' }}
          >
            Book Drive
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Main Collection Component ─────────────────────────────────────────────────
export default function Collection({ cars, activeCategory, setActiveCategory, searchQuery, setSearchQuery, onSelect, onToggleCompare, comparedCarIds, onBook }) {
  const categories = ['All', 'Sports', 'SUV', 'EV', 'Sedan'];

  const filteredCars = cars.filter(car => {
    const matchesCat = activeCategory === 'All' || car.category.toUpperCase() === activeCategory.toUpperCase();
    const q = searchQuery.toLowerCase().trim();
    return matchesCat && (q === '' || car.name.toLowerCase().includes(q) || car.brand.toLowerCase().includes(q) || car.category.toLowerCase().includes(q) || car.engineType.toLowerCase().includes(q));
  });

  return (
    <div className="max-w-[1400px] mx-auto px-8 pb-20">
      {/* Section Header */}
      <div className="mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[rgba(0,243,255,0.2)] bg-[rgba(0,243,255,0.05)] mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-[#00f3ff]" />
          <span className="text-[#00f3ff] text-xs font-bold tracking-[3px] uppercase">Premium Fleet</span>
        </div>
        <h2
          className="font-black text-white text-5xl mb-3 tracking-tight"
          style={{ fontFamily: 'Outfit, sans-serif' }}
        >
          Luxury Collection
        </h2>
        <p className="text-[#9ca3af] text-base">Explore our precision-engineered lineup of performance vehicles</p>
      </div>

      {/* Search + Filter Row */}
      <div className="flex flex-col md:flex-row gap-4 mb-10 items-start md:items-center">
        {/* Search */}
        <div className="relative flex-1 max-w-sm">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9ca3af] text-sm">🔍</span>
          <input
            type="text"
            placeholder="Search model, brand, engine..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            id="car-search-input"
            className="w-full bg-[rgba(255,255,255,0.04)] border border-white/8 rounded-2xl pl-10 pr-5 py-3.5 text-sm text-white placeholder-[#9ca3af] outline-none focus:border-[rgba(0,243,255,0.4)] focus:bg-[rgba(0,243,255,0.04)] transition-all"
            style={{ fontFamily: 'Montserrat, sans-serif' }}
          />
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-2">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold tracking-[1.5px] uppercase transition-all duration-300 cursor-pointer border ${
                activeCategory === cat
                  ? 'gradient-cyan text-black border-transparent shadow-[0_0_16px_rgba(0,243,255,0.3)]'
                  : 'bg-transparent text-[#9ca3af] border-white/10 hover:border-[rgba(0,243,255,0.3)] hover:text-[#00f3ff]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Results Info */}
      <div className="mb-6 text-[#9ca3af] text-sm">
        <span className="text-white font-bold">{filteredCars.length}</span> vehicles found
        {searchQuery && <span> for "<span className="text-[#00f3ff]">{searchQuery}</span>"</span>}
      </div>

      {/* Car Grid */}
      {filteredCars.length === 0 ? (
        <div className="text-center py-32">
          <div className="text-6xl mb-4">🚗</div>
          <h3 className="text-2xl font-black text-white mb-2" style={{ fontFamily: 'Outfit, sans-serif' }}>No Vehicles Found</h3>
          <p className="text-[#9ca3af]">Try resetting filters or a different search query</p>
          <button
            onClick={() => { setActiveCategory('All'); setSearchQuery(''); }}
            className="mt-6 gradient-cyan text-black font-black text-xs tracking-[2px] uppercase px-6 py-3 rounded-xl cursor-pointer border-none"
            style={{ fontFamily: 'Outfit, sans-serif' }}
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredCars.map(car => (
            <CarCard
              key={car.id}
              car={car}
              isCompared={comparedCarIds.includes(car.id)}
              onSelect={onSelect}
              onToggleCompare={onToggleCompare}
              onBook={onBook}
            />
          ))}
        </div>
      )}
    </div>
  );
}
