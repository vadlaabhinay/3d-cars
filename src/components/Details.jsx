import React from 'react';

export default function Details({ comparedCars, onRemove, onBook, onClose }) {
  if (!comparedCars || comparedCars.length === 0) return null;

  const specs = [
    { label: 'Power Output', key: 'horsepower' },
    { label: '0-100 km/h',   key: 'acceleration' },
    { label: 'Top Speed',    key: 'topSpeed' },
    { label: 'Engine Type',  key: 'engineType' },
    { label: 'Base Price',   key: 'price', format: v => `$${v.toLocaleString()}` },
    { label: 'Category',     key: 'category' },
  ];

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-40 transition-all duration-500"
      style={{ pointerEvents: 'auto' }}
    >
      <div className="max-w-[1400px] mx-auto px-8 pb-6">
        <div className="glass-panel border-[rgba(212,175,55,0.2)] overflow-hidden shadow-[0_-20px_60px_rgba(0,0,0,0.6)]">
          {/* Drawer Header */}
          <div className="flex items-center justify-between px-8 py-5 border-b border-white/5">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-[#d4af37] animate-pulse" />
              <span className="text-xs font-black tracking-[3px] uppercase text-[#d4af37]">
                Comparison Mode — {comparedCars.length}/2 vehicles
              </span>
            </div>
            <button
              onClick={onClose}
              className="text-[#9ca3af] hover:text-white text-xl transition-colors bg-transparent border-none cursor-pointer"
            >
              ✕
            </button>
          </div>

          {/* Comparison Grid */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[500px]">
              <thead>
                <tr className="border-b border-white/5">
                  <th className="text-left px-8 py-4 text-[10px] font-bold tracking-[2px] uppercase text-[#9ca3af] w-36">Specification</th>
                  {comparedCars.map(car => (
                    <th key={car.id} className="px-6 py-4 text-center">
                      <div className="flex flex-col items-center gap-2">
                        <img src={car.image} alt={car.name} className="w-24 h-14 object-cover rounded-lg border border-white/10" />
                        <div className="text-white font-black text-sm uppercase tracking-wide" style={{ fontFamily: 'Outfit, sans-serif' }}>{car.name}</div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => onBook(car.id)}
                            className="gradient-cyan text-black font-black text-[9px] tracking-[1px] uppercase px-3 py-1.5 rounded-lg cursor-pointer border-none"
                            style={{ fontFamily: 'Outfit, sans-serif' }}
                          >Book</button>
                          <button
                            onClick={() => onRemove(car.id)}
                            className="bg-transparent text-[#ff3366] border border-[rgba(255,51,102,0.3)] font-bold text-[9px] tracking-[1px] uppercase px-3 py-1.5 rounded-lg cursor-pointer hover:bg-[rgba(255,51,102,0.1)] transition-all"
                          >Remove</button>
                        </div>
                      </div>
                    </th>
                  ))}
                  {comparedCars.length < 2 && (
                    <th className="px-6 py-4 text-center">
                      <div className="w-24 h-14 rounded-lg border border-dashed border-white/15 flex items-center justify-center mx-auto text-[#9ca3af] text-xs">
                        + Add
                      </div>
                    </th>
                  )}
                </tr>
              </thead>
              <tbody>
                {specs.map(spec => (
                  <tr key={spec.key} className="border-b border-white/5 last:border-none hover:bg-white/[0.02] transition-colors">
                    <td className="px-8 py-4 text-[10px] font-bold tracking-[1px] uppercase text-[#9ca3af]">{spec.label}</td>
                    {comparedCars.map((car, idx) => {
                      const raw = car[spec.key];
                      const val = spec.format ? spec.format(raw) : raw;
                      // Highlight better value (lower accel / higher hp) 
                      return (
                        <td key={car.id} className="px-6 py-4 text-center">
                          <span className={`text-sm font-black ${spec.key === 'price' ? 'text-[#d4af37]' : 'text-white'}`} style={{ fontFamily: 'Outfit, sans-serif' }}>
                            {val}
                          </span>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
