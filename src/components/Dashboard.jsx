import React, { useState } from 'react';

export default function Dashboard({ cars, onUpdateCars }) {
  const [bookings, setBookings] = useState(() => {
    const local = localStorage.getItem("test_drives");
    if (local) return JSON.parse(local);
    const mock = [
      {
        id: "VM-821903",
        carId: "veloce-gts",
        carName: "Veloce GTS",
        pilot: "Alice Vance",
        email: "alice@vance.io",
        phone: "+1 (415) 882-9011",
        license: "CA-8890123",
        location: "Silicon Valley HQ Studio",
        dateTime: "June 25, 2026 - Morning (09:00 - 12:00)",
        status: "approved",
        timestamp: new Date().toISOString()
      },
      {
        id: "VM-108234",
        carId: "aether-x",
        carName: "Aether X",
        pilot: "Marcus Thorne",
        email: "m.thorne@cyber.net",
        phone: "+1 (212) 773-0912",
        license: "NY-0921876",
        location: "Manhattan luxury Lounge",
        dateTime: "June 28, 2026 - Afternoon (13:00 - 16:00)",
        status: "pending",
        timestamp: new Date().toISOString()
      },
      {
        id: "VM-332901",
        carId: "titan-v",
        carName: "Titan V-Spec",
        pilot: "Lady Elizabeth",
        email: "lizzy@mayfair.uk",
        phone: "+44 20 7946 0958",
        license: "UK-761920B",
        location: "London Mayfair Boutique",
        dateTime: "June 30, 2026 - Evening (17:00 - 20:00)",
        status: "pending",
        timestamp: new Date().toISOString()
      }
    ];
    localStorage.setItem("test_drives", JSON.stringify(mock));
    return mock;
  });

  const [activeTab, setActiveTab] = useState('bookings');
  const [modalOpen, setModalOpen] = useState(false);

  const [newCarName, setNewCarName] = useState('');
  const [newCarBrand, setNewCarBrand] = useState('');
  const [newCarCategory, setNewCarCategory] = useState('Sports');
  const [newCarImage, setNewCarImage] = useState('/images/car1.jpg');
  const [newCarPrice, setNewCarPrice] = useState('');
  const [newCarHP, setNewCarHP] = useState('');
  const [newCarAccel, setNewCarAccel] = useState('');
  const [newCarTopSpeed, setNewCarTopSpeed] = useState('');
  const [newCarEngine, setNewCarEngine] = useState('');
  const [newCarDesc, setNewCarDesc] = useState('');
  const [newCarColors, setNewCarColors] = useState('');

  const updateBookingStatus = (id, targetStatus) => {
    setBookings((prev) => {
      const next = prev.map(b => b.id === id ? { ...b, status: targetStatus } : b);
      localStorage.setItem("test_drives", JSON.stringify(next));
      return next;
    });
  };

  const handleAddVehicle = (e) => {
    e.preventDefault();

    const colorItems = newCarColors.split(",").map(item => {
      const parts = item.split(":");
      const cName = parts[0]?.trim() || "Paint";
      const cHex = parts[1]?.trim() || "#ffffff";
      return {
        name: cName,
        hex: cHex,
        roughness: 0.1,
        metalness: 0.9,
        clearcoat: 1.0,
        clearcoatRoughness: 0.05
      };
    });

    const newCarId = newCarName.toLowerCase().replace(/\s+/g, "-");
    const newCarObj = {
      id: newCarId,
      name: newCarName,
      brand: newCarBrand,
      category: newCarCategory,
      price: parseInt(newCarPrice) || 120000,
      year: 2026,
      image: newCarImage,
      engineType: newCarEngine,
      acceleration: newCarAccel,
      topSpeed: newCarTopSpeed,
      horsepower: newCarHP,
      colors: colorItems,
      description: newCarDesc,
      features: [
        "Interactive dashboard console",
        "Dual exhaust configurations",
        "Performance telemetry sync"
      ],
      specs: {
        drivetrain: "Rear-Wheel Drive (RWD)",
        weight: "1,600 kg",
        transmission: "8-speed automatic",
        dimensions: "4,600 x 1,900 x 1,350 mm",
        range: "600 km",
        cargoCapacity: "150 L"
      }
    };

    const nextCars = [...cars, newCarObj];
    onUpdateCars(nextCars);
    setModalOpen(false);

    setNewCarName('');
    setNewCarBrand('');
    setNewCarCategory('Sports');
    setNewCarImage('/images/car1.jpg');
    setNewCarPrice('');
    setNewCarHP('');
    setNewCarAccel('');
    setNewCarTopSpeed('');
    setNewCarEngine('');
    setNewCarDesc('');
    setNewCarColors('');
  };

  const totalBookings = bookings.length;
  const approvedBookings = bookings.filter(b => b.status === "approved").length;
  const pendingBookings = bookings.filter(b => b.status === "pending").length;

  let totalRevenue = 0;
  bookings.forEach(b => {
    const matchedCar = cars.find(c => c.id === b.carId);
    if (matchedCar) {
      totalRevenue += matchedCar.price;
    }
  });

  return (
    <>
    <div className="admin-layout">
        <div className="admin-header-row">
          <div>
            <h2>Administration Terminal</h2>
            <p style={{ color: 'var(--color-text-muted)', marginTop: '5px' }}>
              Manage client test drive reservations and vehicle inventory.
            </p>
          </div>
          <button className="btn-primary" onClick={() => setModalOpen(true)}>Add New Vehicle</button>
        </div>

        {/* Analytics Grid */}
        <div className="admin-analytics-grid">
          <div className="analytics-card glass-panel">
            <div className="analytics-label">Total Reservations</div>
            <div className="analytics-value">{totalBookings}</div>
            <div className="analytics-delta positive">↑ 100% <span style={{ color: 'var(--color-text-muted)' }}>this month</span></div>
          </div>

          <div className="analytics-card glass-panel gold">
            <div className="analytics-label">Projected Bookings Value</div>
            <div className="analytics-value">${totalRevenue.toLocaleString()}</div>
            <div className="analytics-delta positive">↑ 22% <span style={{ color: 'var(--color-text-muted)' }}>leads pipeline</span></div>
          </div>

          <div className="analytics-card glass-panel">
            <div className="analytics-label">Approved Appointments</div>
            <div className="analytics-value">{approvedBookings}</div>
            <div className="analytics-delta positive">
              {totalBookings > 0 ? Math.round((approvedBookings / totalBookings) * 100) : 0}%{' '}
              <span style={{ color: 'var(--color-text-muted)' }}>conversion rate</span>
            </div>
          </div>

          <div className="analytics-card glass-panel">
            <div className="analytics-label">Active Showroom Fleet</div>
            <div className="analytics-value">{cars.length}</div>
            <div className="analytics-delta"><span style={{ color: 'var(--color-text-muted)' }}>4 categories online</span></div>
          </div>
        </div>

        {/* Tabs & Table layout */}
        <div>
          <div className="admin-tabs">
            <button className={`admin-tab-btn ${activeTab === 'bookings' ? 'active' : ''}`} onClick={() => setActiveTab('bookings')}>
              Active Bookings ({pendingBookings + approvedBookings})
            </button>
            <button className={`admin-tab-btn ${activeTab === 'fleet' ? 'active' : ''}`} onClick={() => setActiveTab('fleet')}>
              Fleet Inventory ({cars.length})
            </button>
          </div>

          {/* Bookings Subpage */}
          {activeTab === 'bookings' && (
            <div id="subpage-bookings" style={{ marginTop: '20px' }}>
              <div className="admin-table-container glass-panel" style={{ padding: '0 10px' }}>
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Booking ID</th>
                      <th>Client / License</th>
                      <th>Vehicle Model</th>
                      <th>Dealership Studio</th>
                      <th>Date & Time</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bookings.map(b => (
                      <tr key={b.id}>
                        <td style={{ fontFamily: 'monospace', fontWeight: 700, color: 'var(--accent-cyan)' }}>{b.id}</td>
                        <td>
                          <div style={{ fontWeight: 600 }}>{b.pilot}</div>
                          <div style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>{b.email} &bull; {b.license}</div>
                        </td>
                        <td><span style={{ fontWeight: 600, textTransform: 'uppercase' }}>{b.carName}</span></td>
                        <td style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>{b.location}</td>
                        <td style={{ fontSize: '12px', fontWeight: 600 }}>{b.dateTime}</td>
                        <td>
                          <span className={`status-badge ${b.status}`}>{b.status}</span>
                        </td>
                        <td>
                          <div className="table-actions">
                            {b.status === "pending" ? (
                              <>
                                <button className="btn-table-action approve" onClick={() => updateBookingStatus(b.id, 'approved')}>
                                  Approve
                                </button>
                                <button className="btn-table-action cancel" onClick={() => updateBookingStatus(b.id, 'cancelled')}>
                                  Cancel
                                </button>
                              </>
                            ) : (
                              <span style={{ color: 'var(--color-text-muted)', fontSize: '12px' }}>Finalized</span>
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

          {/* Fleet Subpage */}
          {activeTab === 'fleet' && (
            <div id="subpage-fleet" style={{ marginTop: '20px' }}>
              <div className="admin-table-container glass-panel" style={{ padding: '0 10px' }}>
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Model Name</th>
                      <th>Brand</th>
                      <th>Category</th>
                      <th>Power (HP)</th>
                      <th>0-100 km/h</th>
                      <th>Pricing</th>
                      <th>Colors Configured</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cars.map(c => (
                      <tr key={c.id}>
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <img
                              src={c.image || '/images/car1.jpg'}
                              alt={c.name}
                              style={{ width: '48px', height: '32px', objectFit: 'cover', borderRadius: '4px', background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border-glass)' }}
                            />
                            <span style={{ fontWeight: 700, textTransform: 'uppercase', color: '#fff' }}>{c.name}</span>
                          </div>
                        </td>
                        <td style={{ fontWeight: 600, fontSize: '12px', color: 'var(--color-text-muted)' }}>{c.brand}</td>
                        <td>
                          <span className="status-badge approved" style={{ borderColor: 'var(--accent-cyan)', color: 'var(--accent-cyan)', background: 'rgba(0,243,255,0.05)' }}>
                            {c.category}
                          </span>
                        </td>
                        <td>{c.horsepower}</td>
                        <td>{c.acceleration}</td>
                        <td style={{ fontWeight: 700, color: 'var(--accent-gold)' }}>${c.price.toLocaleString()}</td>
                        <td>
                          <div style={{ display: 'flex', gap: '6px' }}>
                            {c.colors.map((col, idx) => (
                              <span
                                key={idx}
                                style={{ width: '14px', height: '14px', borderRadius: '50%', background: col.hex, display: 'inline-block', border: '1px solid rgba(255,255,255,0.25)' }}
                                title={col.name}
                              ></span>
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
      </div>


      {modalOpen && (
        <div className="inventory-form-modal active" style={{ pointerEvents: 'auto' }}>
          <div className="inventory-modal-content glass-panel">
            <span className="ar-modal-close" onClick={() => setModalOpen(false)}>&times;</span>
            <h3 style={{ fontSize: '24px', textTransform: 'uppercase', marginBottom: '25px' }}>Add New Fleet Vehicle</h3>
            
            <form id="add-vehicle-form" onSubmit={handleAddVehicle}>
              <div className="booking-form-grid">
                <div className="form-group">
                  <label htmlFor="car-name">Model Name</label>
                  <input
                    type="text"
                    id="car-name"
                    required
                    placeholder="e.g. Veloce GTS"
                    value={newCarName}
                    onChange={(e) => setNewCarName(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="car-brand">Brand Name</label>
                  <input
                    type="text"
                    id="car-brand"
                    required
                    placeholder="e.g. VELOCE"
                    value={newCarBrand}
                    onChange={(e) => setNewCarBrand(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="car-category">Vehicle Category</label>
                  <select
                    id="car-category"
                    required
                    value={newCarCategory}
                    onChange={(e) => setNewCarCategory(e.target.value)}
                  >
                    <option value="Sports">Sports</option>
                    <option value="SUV">SUV</option>
                    <option value="EV">EV</option>
                    <option value="Sedan">Sedan</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="car-image">Vehicle Image</label>
                  <select
                    id="car-image"
                    required
                    value={newCarImage}
                    onChange={(e) => setNewCarImage(e.target.value)}
                  >
                    <option value="/images/car1.jpg">Veloce Red (car1.jpg)</option>
                    <option value="/images/car2.jpg">Aether Cyan (car2.jpg)</option>
                    <option value="/images/car3.jpg">Titan Bronze (car3.jpg)</option>
                    <option value="/images/car4.jpg">Chronos Gold (car4.jpg)</option>
                    <option value="/images/car5.jpg">Premium Coupe (car5.jpg)</option>
                    <option value="/images/car6.jpg">Luxury Sedan (car6.jpg)</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="car-price">Price (USD)</label>
                  <input
                    type="number"
                    id="car-price"
                    required
                    placeholder="e.g. 150000"
                    value={newCarPrice}
                    onChange={(e) => setNewCarPrice(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="car-horsepower">Horsepower (HP)</label>
                  <input
                    type="text"
                    id="car-horsepower"
                    required
                    placeholder="e.g. 600 HP"
                    value={newCarHP}
                    onChange={(e) => setNewCarHP(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="car-accel">0-100 km/h Acceleration</label>
                  <input
                    type="text"
                    id="car-accel"
                    required
                    placeholder="e.g. 3.2s"
                    value={newCarAccel}
                    onChange={(e) => setNewCarAccel(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="car-topspeed">Top Speed</label>
                  <input
                    type="text"
                    id="car-topspeed"
                    required
                    placeholder="e.g. 290 km/h"
                    value={newCarTopSpeed}
                    onChange={(e) => setNewCarTopSpeed(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="car-engine">Engine / Power Source</label>
                  <input
                    type="text"
                    id="car-engine"
                    required
                    placeholder="e.g. V8 Twin-Turbo"
                    value={newCarEngine}
                    onChange={(e) => setNewCarEngine(e.target.value)}
                  />
                </div>

                <div className="form-group form-full-width">
                  <label htmlFor="car-desc">Marketing Description</label>
                  <textarea
                    id="car-desc"
                    required
                    rows="3"
                    placeholder="Explain what makes this vehicle unique..."
                    value={newCarDesc}
                    onChange={(e) => setNewCarDesc(e.target.value)}
                  ></textarea>
                </div>

                <div className="form-group form-full-width">
                  <label htmlFor="car-colors">Colors Configuration (Format: Name:HexCode, separate by comma)</label>
                  <input
                    type="text"
                    id="car-colors"
                    required
                    placeholder="e.g. Liquid Gold:#d4af37, Carbon Black:#121212"
                    value={newCarColors}
                    onChange={(e) => setNewCarColors(e.target.value)}
                  />
                </div>

                <div className="form-group form-full-width" style={{ marginTop: '15px' }}>
                  <button type="submit" className="btn-primary" style={{ width: '100%', padding: '12px' }}>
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
