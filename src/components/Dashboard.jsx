import React, { useState } from 'react';

export default function Dashboard({ cars, onUpdateCars }) {
  const [bookings, setBookings] = useState(() => {
    const local = localStorage.getItem('test_drives');
    if (local) return JSON.parse(local);
    const mock = [
      { id: 'VM-821903', carId: 'veloce-gts', carName: 'Veloce GTS', pilot: 'Alice Vance', email: 'alice@vance.io', phone: '+1 (415) 882-9011', license: 'CA-8890123', location: 'Silicon Valley HQ Studio', dateTime: 'June 25, 2026 - Morning (09:00 - 12:00)', status: 'approved', timestamp: new Date().toISOString() },
      { id: 'VM-108234', carId: 'aether-x', carName: 'Aether X', pilot: 'Marcus Thorne', email: 'm.thorne@cyber.net', phone: '+1 (212) 773-0912', license: 'NY-0921876', location: 'Manhattan Luxury Lounge', dateTime: 'June 28, 2026 - Afternoon (13:00 - 16:00)', status: 'pending', timestamp: new Date().toISOString() },
      { id: 'VM-332901', carId: 'titan-v', carName: 'Titan V-Spec', pilot: 'Lady Elizabeth', email: 'lizzy@mayfair.uk', phone: '+44 20 7946 0958', license: 'UK-761920B', location: 'London Mayfair Boutique', dateTime: 'June 30, 2026 - Evening (17:00 - 20:00)', status: 'pending', timestamp: new Date().toISOString() },
    ];
    localStorage.setItem('test_drives', JSON.stringify(mock));
    return mock;
  });

  const [activeTab, setActiveTab] = useState('bookings');
  const [modalOpen, setModalOpen] = useState(false);
  const [newCar, setNewCar] = useState({ name: '', brand: '', category: 'Sports', image: '/images/car1.jpg', price: '', hp: '', accel: '', topSpeed: '', engine: '', desc: '', colors: '' });

  const updateBookingStatus = (id, status) => {
    setBookings(prev => {
      const next = prev.map(b => b.id === id ? { ...b, status } : b);
      localStorage.setItem('test_drives', JSON.stringify(next));
      return next;
    });
  };

  const handleAddVehicle = e => {
    e.preventDefault();
    const colorItems = newCar.colors.split(',').map(item => {
      const [name, hex] = item.split(':');
      return { name: name?.trim() || 'Paint', hex: hex?.trim() || '#ffffff', roughness: 0.1, metalness: 0.9, clearcoat: 1, clearcoatRoughness: 0.05 };
    });
    const newCarObj = { id: newCar.name.toLowerCase().replace(/\s+/g, '-'), name: newCar.name, brand: newCar.brand, category: newCar.category, price: parseInt(newCar.price) || 120000, year: 2026, image: newCar.image, engineType: newCar.engine, acceleration: newCar.accel, topSpeed: newCar.topSpeed, horsepower: newCar.hp, colors: colorItems, description: newCar.desc, features: ['Interactive dashboard', 'Dual exhaust', 'Performance telemetry'], specs: { drivetrain: 'RWD', weight: '1,600 kg', transmission: '8-speed auto', dimensions: '4,600×1,900×1,350 mm', range: '600 km', cargoCapacity: '150 L' } };
    onUpdateCars([...cars, newCarObj]);
    setModalOpen(false);
    setNewCar({ name: '', brand: '', category: 'Sports', image: '/images/car1.jpg', price: '', hp: '', accel: '', topSpeed: '', engine: '', desc: '', colors: '' });
  };

  const totalBookings = bookings.length;
  const approved = bookings.filter(b => b.status === 'approved').length;
  const pending   = bookings.filter(b => b.status === 'pending').length;
  const revenue   = bookings.reduce((acc, b) => acc + (cars.find(c => c.id === b.carId)?.price || 0), 0);

  const analyticsCards = [
    { label: 'Total Reservations', value: totalBookings, delta: '↑ 100%', deltaColor: '#00f3ff', accent: false },
    { label: 'Projected Value',    value: `$${revenue.toLocaleString()}`, delta: '↑ 22% leads', deltaColor: '#d4af37', accent: true },
    { label: 'Approved',           value: approved, delta: `${totalBookings > 0 ? Math.round(approved / totalBookings * 100) : 0}% conversion`, deltaColor: '#00f3ff', accent: false },
    { label: 'Fleet Size',         value: cars.length, delta: '4 categories', deltaColor: '#9ca3af', accent: false },
  ];

  const inputCls = "w-full bg-[rgba(255,255,255,0.04)] border border-white/10 rounded-xl px-4 py-3 text-sm text-[#f3f4f6] outline-none focus:border-[rgba(0,243,255,0.4)] focus:bg-[rgba(0,243,255,0.04)] transition-all mt-1.5";
  const labelCls = "block text-[10px] font-bold tracking-[1.5px] uppercase text-[#9ca3af]";

  return (
    <>
    <div className="max-w-[1400px] mx-auto px-8 pb-20">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-6 mb-10">
        <div>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00f3ff] animate-pulse" />
            <span className="text-[#9ca3af] text-xs font-bold tracking-[3px] uppercase">Admin Terminal</span>
          </div>
          <h2 className="font-black text-white text-5xl mb-2 tracking-tight" style={{ fontFamily: 'Outfit, sans-serif' }}>Administration</h2>
          <p className="text-[#9ca3af]">Manage reservations and vehicle inventory</p>
        </div>
        <button
          onClick={() => setModalOpen(true)}
          className="gradient-cyan text-black font-black text-xs tracking-[2px] uppercase px-6 py-3.5 rounded-2xl glow-cyan hover:scale-105 hover:shadow-[0_0_30px_rgba(0,243,255,0.5)] transition-all cursor-pointer border-none"
          style={{ fontFamily: 'Outfit, sans-serif' }}
        >
          + Add Vehicle
        </button>
      </div>

      {/* Analytics Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
        {analyticsCards.map((card, i) => (
          <div key={i} className={`glass-panel p-6 ${card.accent ? 'border-[rgba(212,175,55,0.2)]' : ''}`}>
            <div className="text-[10px] font-bold tracking-[2px] uppercase text-[#9ca3af] mb-3">{card.label}</div>
            <div
              className="font-black text-4xl mb-1"
              style={{ fontFamily: 'Outfit, sans-serif', color: card.accent ? '#d4af37' : '#00f3ff' }}
            >{card.value}</div>
            <div className="text-xs font-semibold" style={{ color: card.deltaColor }}>{card.delta}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-6 bg-[rgba(255,255,255,0.03)] border border-white/5 rounded-2xl p-1.5 w-fit">
        {[
          { id: 'bookings', label: `Reservations (${pending + approved})` },
          { id: 'fleet',    label: `Fleet (${cars.length})` },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-6 py-2.5 rounded-xl text-xs font-bold tracking-[1.5px] uppercase transition-all duration-300 cursor-pointer border-none ${
              activeTab === tab.id
                ? 'gradient-cyan text-black shadow-[0_0_16px_rgba(0,243,255,0.25)]'
                : 'bg-transparent text-[#9ca3af] hover:text-white'
            }`}
            style={{ fontFamily: 'Outfit, sans-serif' }}
          >{tab.label}</button>
        ))}
      </div>

      {/* Bookings Table */}
      {activeTab === 'bookings' && (
        <div className="glass-panel overflow-hidden">
          <div className="overflow-x-auto">
            <table className="admin-table">
              <thead>
                <tr>
                  {['Booking ID','Client','Vehicle','Studio','Date & Time','Status','Actions'].map(h => (
                    <th key={h}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {bookings.map(b => (
                  <tr key={b.id}>
                    <td><span className="font-mono font-bold text-[#00f3ff] text-xs">{b.id}</span></td>
                    <td>
                      <div className="font-bold text-white text-sm">{b.pilot}</div>
                      <div className="text-[11px] text-[#9ca3af]">{b.email} • {b.license}</div>
                    </td>
                    <td><span className="font-black text-white text-xs uppercase tracking-wide">{b.carName}</span></td>
                    <td><span className="text-[#9ca3af] text-xs">{b.location}</span></td>
                    <td><span className="text-white text-xs font-semibold">{b.dateTime}</span></td>
                    <td><span className={`status-badge ${b.status}`}>{b.status}</span></td>
                    <td>
                      <div className="table-actions">
                        {b.status === 'pending' ? (
                          <>
                            <button className="btn-table-action approve" onClick={() => updateBookingStatus(b.id, 'approved')}>Approve</button>
                            <button className="btn-table-action cancel"  onClick={() => updateBookingStatus(b.id, 'cancelled')}>Cancel</button>
                          </>
                        ) : (
                          <span className="text-[#9ca3af] text-xs">Finalized</span>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Fleet Table */}
      {activeTab === 'fleet' && (
        <div className="glass-panel overflow-hidden">
          <div className="overflow-x-auto">
            <table className="admin-table">
              <thead>
                <tr>
                  {['Model','Brand','Category','Power','0-100','Price','Colors'].map(h => (
                    <th key={h}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {cars.map(c => (
                  <tr key={c.id}>
                    <td>
                      <div className="flex items-center gap-3">
                        <img src={c.image || '/images/car1.jpg'} alt={c.name} className="w-12 h-8 object-cover rounded-lg border border-white/10" />
                        <span className="font-black text-white text-xs uppercase tracking-wide">{c.name}</span>
                      </div>
                    </td>
                    <td><span className="text-[#9ca3af] text-xs font-semibold">{c.brand}</span></td>
                    <td><span className="status-badge approved" style={{ borderColor: 'rgba(0,243,255,0.3)', color: '#00f3ff', background: 'rgba(0,243,255,0.05)' }}>{c.category}</span></td>
                    <td><span className="text-white text-sm font-bold">{c.horsepower}</span></td>
                    <td><span className="text-white text-sm font-bold">{c.acceleration}</span></td>
                    <td><span className="font-black text-[#d4af37]" style={{ fontFamily: 'Outfit, sans-serif' }}>${c.price.toLocaleString()}</span></td>
                    <td>
                      <div className="flex gap-1.5">
                        {c.colors.map((col, i) => (
                          <span key={i} className="w-3.5 h-3.5 rounded-full border border-white/20 flex-shrink-0" style={{ background: col.hex }} title={col.name} />
                        ))}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>

    {/* ── ADD VEHICLE MODAL ── */}
    {modalOpen && (
      <div className="inventory-form-modal active">
        <div className="inventory-modal-content glass-panel">
          <button onClick={() => setModalOpen(false)} className="absolute top-5 right-6 text-2xl text-[#9ca3af] hover:text-white bg-transparent border-none cursor-pointer">&times;</button>
          <div className="mb-6">
            <h3 className="font-black text-white text-3xl uppercase tracking-tight mb-1" style={{ fontFamily: 'Outfit, sans-serif' }}>Add New Vehicle</h3>
            <p className="text-[#9ca3af] text-sm">Expand the showroom fleet</p>
          </div>
          <form id="add-vehicle-form" onSubmit={handleAddVehicle}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {[
                { label: 'Model Name',       key: 'name',     placeholder: 'e.g. Veloce GTS' },
                { label: 'Brand Name',        key: 'brand',    placeholder: 'e.g. VELOCE' },
                { label: 'Price (USD)',        key: 'price',    placeholder: 'e.g. 150000' },
                { label: 'Horsepower',        key: 'hp',       placeholder: 'e.g. 600 HP' },
                { label: '0-100 km/h',        key: 'accel',    placeholder: 'e.g. 3.2s' },
                { label: 'Top Speed',         key: 'topSpeed', placeholder: 'e.g. 290 km/h' },
                { label: 'Engine / Powertrain', key: 'engine', placeholder: 'e.g. V8 Twin-Turbo' },
              ].map(f => (
                <div key={f.key}>
                  <label className={labelCls}>{f.label}</label>
                  <input type="text" required placeholder={f.placeholder} value={newCar[f.key]} onChange={e => setNewCar(prev => ({ ...prev, [f.key]: e.target.value }))} className={inputCls} />
                </div>
              ))}
              <div>
                <label className={labelCls}>Category</label>
                <select value={newCar.category} onChange={e => setNewCar(p => ({ ...p, category: e.target.value }))} className={inputCls}>
                  {['Sports','SUV','EV','Sedan'].map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className={labelCls}>Vehicle Image</label>
                <select value={newCar.image} onChange={e => setNewCar(p => ({ ...p, image: e.target.value }))} className={inputCls}>
                  {[1,2,3,4,5,6].map(n => <option key={n} value={`/images/car${n}.jpg`}>Car Image {n}</option>)}
                </select>
              </div>
              <div className="col-span-full">
                <label className={labelCls}>Description</label>
                <textarea required rows={3} placeholder="What makes this vehicle unique..." value={newCar.desc} onChange={e => setNewCar(p => ({ ...p, desc: e.target.value }))} className={inputCls} />
              </div>
              <div className="col-span-full">
                <label className={labelCls}>Colors (Name:Hex, comma-separated)</label>
                <input type="text" required placeholder="e.g. Liquid Gold:#d4af37, Carbon Black:#121212" value={newCar.colors} onChange={e => setNewCar(p => ({ ...p, colors: e.target.value }))} className={inputCls} />
              </div>
              <div className="col-span-full">
                <button type="submit" className="w-full gradient-cyan text-black font-black text-sm tracking-[2px] uppercase py-4 rounded-2xl glow-cyan hover:scale-[1.02] transition-all cursor-pointer border-none" style={{ fontFamily: 'Outfit, sans-serif' }}>
                  Add to Showroom Fleet
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    )}
    </>
  );
}
