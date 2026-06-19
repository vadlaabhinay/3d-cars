import React, { useState } from 'react';

export default function Booking({ selectedCar, onConfirmBooking }) {
  if (!selectedCar) {
    return (
    <div style={{ textAlign: 'center', padding: '100px 20px' }}>
      <h2>Select a Vehicle to Book a Test Drive</h2>
      <p style={{ color: 'var(--color-text-muted)', margin: '15px 0 30px' }}>Choose a model from our luxury catalog first.</p>
      <button className="btn-primary" onClick={onNavigateCollection}>View Collection</button>
    </div>
    );
  }

  const [pilot, setPilot] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [license, setLicense] = useState('');
  const [location, setLocation] = useState('Silicon Valley HQ Studio');
  const [timeSlot, setTimeSlot] = useState('Morning (09:00 - 12:00)');
  
  const currentDate = new Date();
  const [currentMonth] = useState(currentDate.getMonth());
  const [currentYear] = useState(currentDate.getFullYear());
  const [selectedDay, setSelectedDay] = useState(null);

  // Ticket modal display status
  const [ticket, setTicket] = useState(null);

  const getMonthName = (idx) => {
    const months = [
      "January", "February", "March", "April", "May", "June",
      "July", "August", "September", "October", "November", "December"
    ];
    return months[idx];
  };

  const handleDayClick = (day, disabled) => {
    if (disabled) return;
    setSelectedDay(day);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!selectedDay) {
      alert("Please select a date on the calendar grid first.");
      return;
    }

    const bookingId = "VM-" + Math.floor(100000 + Math.random() * 900000);
    const dateFormatted = `${getMonthName(currentMonth)} ${selectedDay}, ${currentYear}`;

    const newBooking = {
      id: bookingId,
      carId: selectedCar.id,
      carName: selectedCar.name,
      pilot,
      email,
      phone,
      license,
      location,
      dateTime: `${dateFormatted} - ${timeSlot}`,
      status: "pending",
      timestamp: new Date().toISOString()
    };

    // Store in localStorage
    const saved = JSON.parse(localStorage.getItem("test_drives") || "[]");
    saved.push(newBooking);
    localStorage.setItem("test_drives", JSON.stringify(saved));

    // Show ticket boarding pass modal
    setTicket({
      id: bookingId,
      pilot,
      vehicle: selectedCar.name.toUpperCase(),
      spec: selectedCar.engineType,
      location: location.toUpperCase(),
      datetime: `${dateFormatted.toUpperCase()}\n${timeSlot.toUpperCase()}`
    });
  };

  const handleTicketClose = () => {
    const ticketData = ticket;
    setTicket(null);
    onConfirmBooking(ticketData);
  };

  // Calendar builder math
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDayIndex = new Date(currentYear, currentMonth, 1).getDay();

  const calendarDays = [];
  // Preceding empty slots
  for (let i = 0; i < firstDayIndex; i++) {
    calendarDays.push({ day: null, disabled: true });
  }
  // Month days
  for (let day = 1; day <= daysInMonth; day++) {
    const dateToCheck = new Date(currentYear, currentMonth, day);
    const isDisabled = dateToCheck < currentDate && dateToCheck.toDateString() !== currentDate.toDateString();
    calendarDays.push({ day, disabled: isDisabled });
  }

  const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  return (
    <div className="booking-layout">
        {/* Left: Form */}
        <div className="booking-form-wrapper glass-panel">
          <div className="booking-title">
            <h2>Request a Test Drive</h2>
            <p>Configure your appointment at one of our premium experience studios.</p>
          </div>
          
          <form id="test-drive-form" onSubmit={handleSubmit}>
            <div className="booking-form-grid">
              <div className="form-group">
                <label htmlFor="booking-name">Full Name</label>
                <input
                  type="text"
                  id="booking-name"
                  required
                  placeholder="John Doe"
                  value={pilot}
                  onChange={(e) => setPilot(e.target.value)}
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="booking-email">Email Address</label>
                <input
                  type="email"
                  id="booking-email"
                  required
                  placeholder="john@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label htmlFor="booking-phone">Phone Number</label>
                <input
                  type="tel"
                  id="booking-phone"
                  required
                  placeholder="+1 (555) 000-0000"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label htmlFor="booking-license">Driver License Number</label>
                <input
                  type="text"
                  id="booking-license"
                  required
                  placeholder="DL-9876543-X"
                  value={license}
                  onChange={(e) => setLicense(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label htmlFor="booking-location">Experience Center</label>
                <select
                  id="booking-location"
                  required
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                >
                  <option value="Silicon Valley HQ Studio">Silicon Valley HQ Studio</option>
                  <option value="Manhattan luxury Lounge">Manhattan luxury Lounge</option>
                  <option value="London Mayfair Boutique">London Mayfair Boutique</option>
                  <option value="Tokyo Ginza Experience Center">Tokyo Ginza Experience Center</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="booking-time">Preferred Time slot</label>
                <select
                  id="booking-time"
                  required
                  value={timeSlot}
                  onChange={(e) => setTimeSlot(e.target.value)}
                >
                  <option value="Morning (09:00 - 12:00)">Morning (09:00 - 12:00)</option>
                  <option value="Afternoon (13:00 - 16:00)">Afternoon (13:00 - 16:00)</option>
                  <option value="Evening (17:00 - 20:00)">Evening (17:00 - 20:00)</option>
                </select>
              </div>

              {/* Custom Calendar Picker */}
              <div className="form-group form-full-width">
                <label>Select Date ({getMonthName(currentMonth)} {currentYear})</label>
                <div className="calendar-grid">
                  {daysOfWeek.map(d => (
                    <div key={d} className="calendar-day-header">{d}</div>
                  ))}
                  {calendarDays.map((item, idx) => (
                    <div
                      key={idx}
                      className={`calendar-day ${item.disabled ? 'disabled' : ''} ${selectedDay === item.day ? 'active' : ''}`}
                      onClick={() => handleDayClick(item.day, item.disabled)}
                    >
                      {item.day}
                    </div>
                  ))}
                </div>
              </div>

              <div className="form-group form-full-width" style={{ marginTop: '15px' }}>
                <button type="submit" className="btn-primary" style={{ padding: '14px 20px', fontSize: '14px' }}>
                  Confirm Reservation
                </button>
              </div>
            </div>
          </form>
        </div>

        {/* Right: Summary Panel */}
        <div className="booking-summary-panel glass-panel">
          <h3 style={{ fontSize: '18px', textTransform: 'uppercase', marginBottom: '20px', borderBottom: '1px solid var(--border-glass)', paddingBottom: '10px' }}>
            Summary
          </h3>
          
          <div className="booking-summary-car">
            <img src={selectedCar.image || '/images/car1.jpg'} alt={selectedCar.name} />
            <div className="booking-summary-car-info">
              <h3>{selectedCar.name}</h3>
              <p>{selectedCar.engineType}</p>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <div className="booking-summary-detail-item">
              <span className="booking-summary-detail-lbl">Vehicle Category</span>
              <span className="booking-summary-detail-val">{selectedCar.category}</span>
            </div>
            <div className="booking-summary-detail-item">
              <span className="booking-summary-detail-lbl">Power output</span>
              <span className="booking-summary-detail-val">{selectedCar.horsepower}</span>
            </div>
            <div className="booking-summary-detail-item">
              <span className="booking-summary-detail-lbl">Selected Studio</span>
              <span className="booking-summary-detail-val">{location}</span>
            </div>
            <div className="booking-summary-detail-item">
              <span className="booking-summary-detail-lbl">Appointment Date</span>
              <span className="booking-summary-detail-val" style={{ color: 'var(--accent-cyan)' }}>
                {selectedDay ? `${getMonthName(currentMonth)} ${selectedDay}, ${currentYear}` : 'Select a date'}
              </span>
            </div>
            <div className="booking-summary-detail-item">
              <span className="booking-summary-detail-lbl">Time Window</span>
              <span className="booking-summary-detail-val">{timeSlot}</span>
            </div>
          </div>
        </div>

      {/* Boarding Pass Modal */}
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
                  <div className="ticket-field-label">PILOT</div>
                  <div className="ticket-field-value">{ticket.pilot}</div>
                </div>
                <div>
                  <div className="ticket-field-label">CONFIRMATION ID</div>
                  <div className="ticket-field-value" style={{ color: 'var(--accent-gold)', fontFamily: 'monospace' }}>{ticket.id}</div>
                </div>
              </div>

              <div className="ticket-divider"></div>

              <div className="ticket-field-grid">
                <div>
                  <div className="ticket-field-label">VEHICLE MODEL</div>
                  <div className="ticket-field-value">{ticket.vehicle}</div>
                </div>
                <div>
                  <div className="ticket-field-label">SPECIFICATION</div>
                  <div className="ticket-field-value">{ticket.spec}</div>
                </div>
              </div>

              <div className="ticket-field-grid">
                <div>
                  <div className="ticket-field-label">LOCATION</div>
                  <div className="ticket-field-value">{ticket.location}</div>
                </div>
                <div>
                  <div className="ticket-field-label">DATE & TIME</div>
                  <div className="ticket-field-value" style={{ whiteSpace: 'pre-line' }}>{ticket.datetime}</div>
                </div>
              </div>

              <div className="ticket-divider"></div>

              {/* QR Code visual */}
              <div className="ticket-qrcode">
                <svg width="100%" height="100%" viewBox="0 0 100 100" style={{ shapeRendering: 'crispEdges' }}>
                  <rect x="0" y="0" width="30" height="30" fill="black"/>
                  <rect x="5" y="5" width="20" height="20" fill="white"/>
                  <rect x="10" y="10" width="10" height="10" fill="black"/>
                  <rect x="70" y="0" width="30" height="30" fill="black"/>
                  <rect x="75" y="5" width="20" height="20" fill="white"/>
                  <rect x="80" y="10" width="10" height="10" fill="black"/>
                  <rect x="0" y="70" width="30" height="30" fill="black"/>
                  <rect x="5" y="75" width="20" height="20" fill="white"/>
                  <rect x="10" y="80" width="10" height="10" fill="black"/>
                  <rect x="40" y="5" width="10" height="10" fill="black"/>
                  <rect x="50" y="15" width="15" height="10" fill="black"/>
                  <rect x="45" y="35" width="10" height="15" fill="black"/>
                  <rect x="15" y="45" width="15" height="10" fill="black"/>
                  <rect x="5" y="60" width="10" height="5" fill="black"/>
                  <rect x="75" y="40" width="20" height="10" fill="black"/>
                  <rect x="85" y="65" width="10" height="20" fill="black"/>
                  <rect x="45" y="75" width="20" height="15" fill="black"/>
                </svg>
              </div>
              
              <div style={{ textAlign: 'center', marginTop: '15px' }}>
                <button type="button" className="btn-primary" onClick={handleTicketClose} style={{ width: '100%' }}>Done</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
