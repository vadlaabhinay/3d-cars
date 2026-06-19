import React, { useState } from 'react';

export default function Booking({ selectedCar, onNavigateCollection, onConfirmBooking }) {
  if (!selectedCar) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen text-center px-8">
        <div className="text-7xl mb-6">🚗</div>
        <h2 className="text-3xl font-black text-white mb-3" style={{ fontFamily: 'Outfit, sans-serif' }}>Select a Vehicle First</h2>
        <p className="text-[#9ca3af] mb-8">Choose a model from our luxury catalog to begin your test drive reservation.</p>
        <button className="gradient-cyan text-black font-black text-sm tracking-[2px] uppercase px-8 py-3.5 rounded-2xl cursor-pointer border-none" onClick={onNavigateCollection} style={{ fontFamily: 'Outfit, sans-serif' }}>
          View Collection
        </button>
      </div>
    );
  }

  const [pilot, setPilot] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [license, setLicense] = useState('');
  const [location, setLocation] = useState('Silicon Valley HQ Studio');
  const [timeSlot, setTimeSlot] = useState('Morning (09:00 - 12:00)');
  const [selectedDay, setSelectedDay] = useState(null);
  const [ticket, setTicket] = useState(null);

  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();
  const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDayIndex = new Date(currentYear, currentMonth, 1).getDay();
  const calendarDays = [];
  for (let i = 0; i < firstDayIndex; i++) calendarDays.push({ day: null, disabled: true });
  for (let d = 1; d <= daysInMonth; d++) {
    const dt = new Date(currentYear, currentMonth, d);
    calendarDays.push({ day: d, disabled: dt < now && dt.toDateString() !== now.toDateString() });
  }

  const handleSubmit = e => {
    e.preventDefault();
    if (!selectedDay) { alert('Please select a date on the calendar.'); return; }
    const bookingId = 'VM-' + Math.floor(100000 + Math.random() * 900000);
    const dateFormatted = `${months[currentMonth]} ${selectedDay}, ${currentYear}`;
    const newBooking = { id: bookingId, carId: selectedCar.id, carName: selectedCar.name, pilot, email, phone, license, location, dateTime: `${dateFormatted} - ${timeSlot}`, status: 'pending', timestamp: new Date().toISOString() };
    const saved = JSON.parse(localStorage.getItem('test_drives') || '[]');
    saved.push(newBooking);
    localStorage.setItem('test_drives', JSON.stringify(saved));
    setTicket({ id: bookingId, pilot, vehicle: selectedCar.name.toUpperCase(), spec: selectedCar.engineType, location: location.toUpperCase(), datetime: `${dateFormatted.toUpperCase()}\n${timeSlot.toUpperCase()}` });
  };

  const handleTicketClose = () => {
    const t = ticket;
    setTicket(null);
    onConfirmBooking(t);
  };

  const inputClass = "w-full bg-[rgba(255,255,255,0.04)] border border-white/10 rounded-2xl px-5 py-3.5 text-[#f3f4f6] text-sm outline-none focus:border-[rgba(0,243,255,0.4)] focus:bg-[rgba(0,243,255,0.04)] transition-all mt-2 appearance-none";
  const labelClass = "block text-[10px] font-bold tracking-[1.5px] uppercase text-[#9ca3af]";

  return (
    <div className="max-w-[1400px] mx-auto px-8 pb-20">
      {/* Header */}
      <div className="mb-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[rgba(212,175,55,0.25)] bg-[rgba(212,175,55,0.06)] mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-[#d4af37] animate-pulse" />
          <span className="text-[#d4af37] text-xs font-bold tracking-[3px] uppercase">Reservation Portal</span>
        </div>
        <h2 className="font-black text-white text-5xl mb-2 tracking-tight" style={{ fontFamily: 'Outfit, sans-serif' }}>Book Test Drive</h2>
        <p className="text-[#9ca3af]">Configure your appointment at a premium experience studio</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-8">
        {/* ── FORM ── */}
        <div className="glass-panel p-8">
          <form onSubmit={handleSubmit} id="test-drive-form">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Full Name */}
              <div>
                <label className={labelClass} htmlFor="booking-name">Full Name</label>
                <input id="booking-name" type="text" required placeholder="John Doe" value={pilot} onChange={e => setPilot(e.target.value)} className={inputClass} />
              </div>
              {/* Email */}
              <div>
                <label className={labelClass} htmlFor="booking-email">Email Address</label>
                <input id="booking-email" type="email" required placeholder="john@example.com" value={email} onChange={e => setEmail(e.target.value)} className={inputClass} />
              </div>
              {/* Phone */}
              <div>
                <label className={labelClass} htmlFor="booking-phone">Phone Number</label>
                <input id="booking-phone" type="tel" required placeholder="+1 (555) 000-0000" value={phone} onChange={e => setPhone(e.target.value)} className={inputClass} />
              </div>
              {/* License */}
              <div>
                <label className={labelClass} htmlFor="booking-license">Driver License</label>
                <input id="booking-license" type="text" required placeholder="DL-9876543-X" value={license} onChange={e => setLicense(e.target.value)} className={inputClass} />
              </div>
              {/* Location */}
              <div>
                <label className={labelClass} htmlFor="booking-location">Experience Center</label>
                <select id="booking-location" required value={location} onChange={e => setLocation(e.target.value)} className={inputClass}>
                  <option value="Silicon Valley HQ Studio">Silicon Valley HQ Studio</option>
                  <option value="Manhattan Luxury Lounge">Manhattan Luxury Lounge</option>
                  <option value="London Mayfair Boutique">London Mayfair Boutique</option>
                  <option value="Tokyo Ginza Experience Center">Tokyo Ginza Experience Center</option>
                </select>
              </div>
              {/* Time Slot */}
              <div>
                <label className={labelClass} htmlFor="booking-time">Preferred Time</label>
                <select id="booking-time" required value={timeSlot} onChange={e => setTimeSlot(e.target.value)} className={inputClass}>
                  <option value="Morning (09:00 - 12:00)">Morning (09:00 - 12:00)</option>
                  <option value="Afternoon (13:00 - 16:00)">Afternoon (13:00 - 16:00)</option>
                  <option value="Evening (17:00 - 20:00)">Evening (17:00 - 20:00)</option>
                </select>
              </div>

              {/* Calendar */}
              <div className="col-span-full">
                <label className={labelClass}>Select Date — {months[currentMonth]} {currentYear}</label>
                <div className="mt-3 bg-[rgba(255,255,255,0.02)] border border-white/6 rounded-2xl p-4">
                  <div className="calendar-grid mb-2">
                    {['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d => (
                      <div key={d} className="calendar-day-header">{d}</div>
                    ))}
                  </div>
                  <div className="calendar-grid">
                    {calendarDays.map((item, idx) => (
                      <div
                        key={idx}
                        className={`calendar-day ${item.disabled ? 'disabled' : ''} ${selectedDay === item.day ? 'active' : ''}`}
                        onClick={() => !item.disabled && item.day && setSelectedDay(item.day)}
                      >
                        {item.day}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Submit */}
              <div className="col-span-full mt-2">
                <button
                  type="submit"
                  className="w-full gradient-cyan text-black font-black text-sm tracking-[2px] uppercase py-4 rounded-2xl glow-cyan hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(0,243,255,0.5)] transition-all duration-300 cursor-pointer border-none"
                  style={{ fontFamily: 'Outfit, sans-serif' }}
                >
                  Confirm Reservation
                </button>
              </div>
            </div>
          </form>
        </div>

        {/* ── SUMMARY PANEL ── */}
        <div className="flex flex-col gap-6">
          {/* Car Preview */}
          <div className="glass-panel overflow-hidden">
            <div className="relative h-44">
              <img src={selectedCar.image || '/images/car1.jpg'} alt={selectedCar.name} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[rgba(6,7,9,0.95)] to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="text-[10px] font-bold tracking-[3px] text-[#9ca3af] uppercase">{selectedCar.brand}</p>
                <h3 className="text-2xl font-black text-white uppercase" style={{ fontFamily: 'Outfit, sans-serif' }}>{selectedCar.name}</h3>
                <p className="text-[#00f3ff] text-sm font-semibold">{selectedCar.engineType}</p>
              </div>
            </div>
            <div className="p-6 flex flex-col gap-3">
              {[
                { l: 'Category',     v: selectedCar.category },
                { l: 'Power Output', v: selectedCar.horsepower },
                { l: 'Studio',       v: location },
                { l: 'Date',         v: selectedDay ? `${months[currentMonth]} ${selectedDay}, ${currentYear}` : '—', accent: true },
                { l: 'Time Slot',    v: timeSlot },
              ].map(s => (
                <div key={s.l} className="flex justify-between items-center py-2 border-b border-white/5 last:border-none">
                  <span className="text-[10px] font-bold tracking-[1.5px] uppercase text-[#9ca3af]">{s.l}</span>
                  <span className={`text-sm font-bold ${s.accent ? 'text-[#00f3ff]' : 'text-white'}`}>{s.v}</span>
                </div>
              ))}
              <div className="mt-3 pt-3 border-t border-white/5 flex justify-between">
                <span className="text-[10px] font-bold tracking-[1.5px] uppercase text-[#9ca3af]">Base Price</span>
                <span className="text-xl font-black text-[#d4af37]" style={{ fontFamily: 'Outfit, sans-serif' }}>${selectedCar.price.toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* Locations */}
          <div className="glass-panel p-6">
            <h4 className="text-[10px] font-black tracking-[2px] uppercase text-[#9ca3af] mb-4">Experience Centers</h4>
            {['🇺🇸 Silicon Valley HQ', '🇺🇸 Manhattan Lounge', '🇬🇧 London Mayfair', '🇯🇵 Tokyo Ginza'].map(loc => (
              <div key={loc} className="text-sm text-[#9ca3af] font-semibold py-2 border-b border-white/5 last:border-none">{loc}</div>
            ))}
          </div>
        </div>
      </div>

      {/* ── BOARDING PASS MODAL ── */}
      {ticket && (
        <div className="ticket-modal-backdrop active">
          <div className="ticket-container">
            <div className="ticket-header">
              <div className="ticket-header-logo">VELOCE MOTORS</div>
              <div className="ticket-header-title">Test Drive Boarding Pass</div>
            </div>
            <div className="ticket-body">
              <div className="ticket-field-grid">
                <div>
                  <div className="ticket-field-label">Pilot</div>
                  <div className="ticket-field-value">{ticket.pilot}</div>
                </div>
                <div>
                  <div className="ticket-field-label">Confirmation ID</div>
                  <div className="ticket-field-value" style={{ color: '#d4af37', fontFamily: 'monospace' }}>{ticket.id}</div>
                </div>
              </div>
              <div className="ticket-divider" />
              <div className="ticket-field-grid">
                <div>
                  <div className="ticket-field-label">Vehicle Model</div>
                  <div className="ticket-field-value">{ticket.vehicle}</div>
                </div>
                <div>
                  <div className="ticket-field-label">Specification</div>
                  <div className="ticket-field-value">{ticket.spec}</div>
                </div>
              </div>
              <div className="ticket-field-grid" style={{ marginTop: 20 }}>
                <div>
                  <div className="ticket-field-label">Location</div>
                  <div className="ticket-field-value">{ticket.location}</div>
                </div>
                <div>
                  <div className="ticket-field-label">Date & Time</div>
                  <div className="ticket-field-value" style={{ whiteSpace: 'pre-line' }}>{ticket.datetime}</div>
                </div>
              </div>
              <div className="ticket-divider" />
              <div className="ticket-qrcode">
                <svg width="100%" height="100%" viewBox="0 0 100 100" style={{ shapeRendering: 'crispEdges' }}>
                  <rect x="0" y="0" width="30" height="30" fill="black"/><rect x="5" y="5" width="20" height="20" fill="white"/><rect x="10" y="10" width="10" height="10" fill="black"/>
                  <rect x="70" y="0" width="30" height="30" fill="black"/><rect x="75" y="5" width="20" height="20" fill="white"/><rect x="80" y="10" width="10" height="10" fill="black"/>
                  <rect x="0" y="70" width="30" height="30" fill="black"/><rect x="5" y="75" width="20" height="20" fill="white"/><rect x="10" y="80" width="10" height="10" fill="black"/>
                  <rect x="40" y="5" width="10" height="10" fill="black"/><rect x="50" y="15" width="15" height="10" fill="black"/>
                  <rect x="45" y="35" width="10" height="15" fill="black"/><rect x="75" y="40" width="20" height="10" fill="black"/>
                  <rect x="85" y="65" width="10" height="20" fill="black"/><rect x="45" y="75" width="20" height="15" fill="black"/>
                </svg>
              </div>
              <div className="text-center mt-4">
                <button
                  onClick={handleTicketClose}
                  className="w-full gradient-gold text-black font-black text-sm tracking-[2px] uppercase py-3.5 rounded-xl glow-gold cursor-pointer border-none"
                  style={{ fontFamily: 'Outfit, sans-serif' }}
                >
                  Done — Collect Boarding Pass
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
