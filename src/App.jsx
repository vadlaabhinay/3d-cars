import React, { useState, useEffect, useRef } from 'react';
import { initialCars } from './data/carData.js';
import { Showroom3D } from './components/Showroom3D.js';
import Header from './components/Header.jsx';
import Home from './components/Home.jsx';
import Collection from './components/Collection.jsx';
import Details from './components/Details.jsx';
import Booking from './components/Booking.jsx';
import Dashboard from './components/Dashboard.jsx';

// Single persistent global Three.js showroom instance
const globalShowroom = new Showroom3D();

export default function App() {
  const [cars, setCars] = useState(() => {
    const local = localStorage.getItem('fleet_cars');
    return local ? JSON.parse(local) : initialCars;
  });

  const [activePage, setActivePage] = useState('home');
  const [selectedCar, setSelectedCar] = useState(null);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [comparedCarIds, setComparedCarIds] = useState([]);

  const [viewerState, setViewerState] = useState({
    doorsOpen: false,
    engineShowing: false,
    wheelsSpinning: false,
    isInterior: false,
    colorHex: ''
  });

  const [toast, setToast] = useState(null);
  const showroomContainerRef = useRef(null);

  // Sync cars to localStorage
  useEffect(() => {
    localStorage.setItem('fleet_cars', JSON.stringify(cars));
  }, [cars]);

  // Toast helper
  const showToast = (message, type = 'info') => {
    setToast({ message, type });
  };

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  // Initialize global Three.js showroom once on mount
  useEffect(() => {
    if (showroomContainerRef.current) {
      globalShowroom.init(showroomContainerRef.current, (hotspotId) => {
        if (hotspotId === 'left-door' || hotspotId === 'right-door') {
          setViewerState((prev) => {
            const nextDoorsOpen = !prev.doorsOpen;
            globalShowroom.setViewState(nextDoorsOpen, prev.engineShowing, prev.wheelsSpinning, prev.isInterior);
            showToast(nextDoorsOpen ? 'Cabin doors opened.' : 'Cabin doors closed.', 'success');
            return { ...prev, doorsOpen: nextDoorsOpen };
          });
        } else if (hotspotId === 'engine') {
          setViewerState((prev) => {
            const nextEngineShowing = !prev.engineShowing;
            globalShowroom.setViewState(prev.doorsOpen, nextEngineShowing, prev.wheelsSpinning, prev.isInterior);
            showToast(nextEngineShowing ? 'Engine compartment opened.' : 'Engine compartment closed.', 'success');
            return { ...prev, engineShowing: nextEngineShowing };
          });
        }
      });
    }
    return () => globalShowroom.destroy();
  }, []);

  // Navigate helper — handles camera sweeps + state resets
  const navigate = (pageId, carOverride) => {
    const activeCar = carOverride || selectedCar || cars[0];
    setActivePage(pageId);

    globalShowroom.setPageMode(pageId, activeCar);

    if (pageId === 'booking-page') {
      globalShowroom.setViewState(true, false, false, true);
      setViewerState({ doorsOpen: true, engineShowing: false, wheelsSpinning: false, isInterior: true, colorHex: activeCar.colors[0].hex });
    } else if (pageId === 'home') {
      globalShowroom.setViewState(false, false, true, false);
      setViewerState({ doorsOpen: false, engineShowing: false, wheelsSpinning: true, isInterior: false, colorHex: activeCar.colors[0].hex });
    } else {
      setViewerState((prev) => ({ ...prev, doorsOpen: false, engineShowing: false, wheelsSpinning: false, isInterior: false }));
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Car selection → viewer
  const handleSelectCar = (carId) => {
    const matched = cars.find(c => c.id === carId);
    if (!matched) return;
    setSelectedCar(matched);
    const firstColor = matched.colors[0];
    setViewerState({ doorsOpen: false, engineShowing: false, wheelsSpinning: false, isInterior: false, colorHex: firstColor.hex });
    globalShowroom.loadCar(matched.id, firstColor.hex, firstColor);
    globalShowroom.setViewState(false, false, false, false);
    globalShowroom.setPageMode('viewer', matched);
    setActivePage('viewer');
  };

  const handleToggleCompare = (carId) => {
    setComparedCarIds((prev) => {
      const idx = prev.indexOf(carId);
      if (idx !== -1) {
        showToast('Removed from comparison.');
        return prev.filter(id => id !== carId);
      }
      if (prev.length >= 2) {
        showToast('Comparison slots filled. (Max: 2 vehicles)', 'warning');
        return prev;
      }
      showToast('Added to comparison drawer.', 'success');
      return [...prev, carId];
    });
  };

  const handleBookCar = (carId) => {
    const matched = cars.find(c => c.id === carId);
    if (matched) {
      setSelectedCar(matched);
      navigate('booking-page', matched);
    }
  };

  // Configurator interaction handlers
  const toggleDoors = () => {
    setViewerState((prev) => {
      const next = !prev.doorsOpen;
      globalShowroom.setViewState(next, prev.engineShowing, prev.wheelsSpinning, prev.isInterior);
      return { ...prev, doorsOpen: next };
    });
  };

  const toggleEngine = () => {
    setViewerState((prev) => {
      const next = !prev.engineShowing;
      globalShowroom.setViewState(prev.doorsOpen, next, prev.wheelsSpinning, prev.isInterior);
      showToast(next ? 'Engine compartment opened.' : 'Engine compartment closed.');
      return { ...prev, engineShowing: next };
    });
  };

  const toggleWheels = () => {
    setViewerState((prev) => {
      const next = !prev.wheelsSpinning;
      globalShowroom.setViewState(prev.doorsOpen, prev.engineShowing, next, prev.isInterior);
      return { ...prev, wheelsSpinning: next };
    });
  };

  const changeColor = (hex, spec) => {
    setViewerState((prev) => ({ ...prev, colorHex: hex }));
    globalShowroom.setPaintColor(hex, spec);
    showToast(`Bespoke paint configured: ${spec.name}`, 'success');
  };

  const setInteriorView = (isInterior) => {
    const car = selectedCar || cars[0];
    setViewerState((prev) => {
      const nextDoors = isInterior ? true : prev.doorsOpen;
      globalShowroom.setPageMode(isInterior ? 'booking-page' : 'viewer', car);
      globalShowroom.setViewState(nextDoors, prev.engineShowing, prev.wheelsSpinning, isInterior);
      return { ...prev, isInterior, doorsOpen: nextDoors };
    });
  };

  // Resolved compared car objects
  const comparedCars = comparedCarIds.map(id => cars.find(c => c.id === id)).filter(Boolean);

  return (
    <div id="app">
      {/* Persistent 3D WebGL Background */}
      <div id="showroom-background-container" ref={showroomContainerRef}></div>

      <Header
        activePage={activePage}
        onNavigate={navigate}
        onBookDefault={() => handleBookCar((selectedCar || cars[0]).id)}
      />

      {/* ── HOME PAGE ── */}
      <div id="home" className={`page ${activePage === 'home' ? 'active' : ''}`}>
        <Home
          onExplore={() => navigate('collection')}
          onBook={() => handleBookCar(cars[0].id)}
        />
      </div>

      {/* ── COLLECTION PAGE ── */}
      <div id="collection" className={`page ${activePage === 'collection' ? 'active' : ''}`}>
        <Collection
          cars={cars}
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onSelect={handleSelectCar}
          onToggleCompare={handleToggleCompare}
          comparedCarIds={comparedCarIds}
          onBook={handleBookCar}
        />
      </div>

      {/* ── 3D VIEWER / CONFIGURATOR PAGE ── */}
      <div id="viewer" className={`page ${activePage === 'viewer' ? 'active' : ''}`} style={{ paddingTop: 0, height: '100vh', overflow: 'hidden' }}>
        {selectedCar && (
          <Configurator
            car={selectedCar}
            viewerState={viewerState}
            toggleDoors={toggleDoors}
            toggleEngine={toggleEngine}
            toggleWheels={toggleWheels}
            changeColor={changeColor}
            setInteriorView={setInteriorView}
            onNavigate={navigate}
          />
        )}
      </div>

      {/* ── BOOKING PAGE ── */}
      <div id="booking-page" className={`page ${activePage === 'booking-page' ? 'active' : ''}`}>
        <Booking
          selectedCar={selectedCar || cars[0]}
          onNavigateCollection={() => navigate('collection')}
          onConfirmBooking={(newBooking) => {
            showToast(`Test drive registered: ID ${newBooking.id}!`, 'success');
            setTimeout(() => navigate('home'), 1500);
          }}
        />
      </div>

      {/* ── ADMIN DASHBOARD PAGE ── */}
      <div id="admin-page" className={`page ${activePage === 'admin-page' ? 'active' : ''}`}>
        <Dashboard cars={cars} onUpdateCars={setCars} />
      </div>

      {/* ── COMPARISON DRAWER (overlay on collection) ── */}
      {activePage === 'collection' && comparedCars.length > 0 && (
        <Details
          comparedCars={comparedCars}
          onRemove={handleToggleCompare}
          onBook={handleBookCar}
          onClose={() => setComparedCarIds([])}
        />
      )}

      {/* ── TOAST NOTIFICATION ── */}
      {toast && (
        <div className="toast-container">
          <div className={`toast ${toast.type}`} style={{ animation: 'slideInRight 0.4s forwards' }}>
            <span style={{ fontSize: '16px' }}>
              {toast.type === 'success' ? '✓' : toast.type === 'warning' ? '⚠️' : toast.type === 'error' ? '✖' : 'ℹ️'}
            </span>
            <span className="toast-message">{toast.message}</span>
          </div>
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────
// Configurator Panel (3D Viewer Sidebar + Controls)
// ─────────────────────────────────────────────
function Configurator({ car, viewerState, toggleDoors, toggleEngine, toggleWheels, changeColor, setInteriorView, onNavigate }) {
  const [arOpen, setArOpen] = useState(false);

  return (
    <div className="viewer-container">
      {/* Left: 3D stage + control buttons */}
      <div className="viewer-3d-stage">
        <div className="viewer-controls-overlay">
          <button className={`viewer-control-btn ${viewerState.doorsOpen ? 'active' : ''}`} onClick={toggleDoors}>
            🚪 Cabin Doors
          </button>
          <button className={`viewer-control-btn ${viewerState.engineShowing ? 'active' : ''}`} onClick={toggleEngine}>
            🔧 Power Core
          </button>
          <button className={`viewer-control-btn ${viewerState.wheelsSpinning ? 'active' : ''}`} onClick={toggleWheels}>
            🔄 Spin Rims
          </button>
          <button className="viewer-control-btn" onClick={() => setArOpen(true)}>
            📱 AR Preview
          </button>
        </div>
      </div>

      {/* Right: Specs + color sidebar */}
      <div className="viewer-sidebar glass-panel">
        <div className="viewer-car-name">
          <h1>{car.name}</h1>
          <p>{car.brand}</p>
        </div>

        <div>
          <div className="viewer-section-title">Showroom Camera</div>
          <div className="view-mode-selector">
            <button
              className={`view-mode-btn ${!viewerState.isInterior ? 'active' : ''}`}
              onClick={() => setInteriorView(false)}
            >
              Exterior View
            </button>
            <button
              className={`view-mode-btn ${viewerState.isInterior ? 'active' : ''}`}
              onClick={() => setInteriorView(true)}
            >
              Interior Cabin
            </button>
          </div>
        </div>

        <div>
          <div className="viewer-section-title">Color Spec</div>
          <div className="color-swatch-list">
            {car.colors.map((col, idx) => (
              <div key={idx}>
                <span
                  className={`color-swatch ${viewerState.colorHex === col.hex ? 'active' : ''}`}
                  style={{ backgroundColor: col.hex }}
                  onClick={() => changeColor(col.hex, col)}
                ></span>
                <span className="color-swatch-name">{col.name}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="viewer-section-title">Performance Spec</div>
          <div className="spec-list">
            <div className="spec-item-box">
              <div className="spec-item-val">{car.horsepower}</div>
              <div className="spec-item-lbl">Power output</div>
            </div>
            <div className="spec-item-box">
              <div className="spec-item-val">{car.acceleration}</div>
              <div className="spec-item-lbl">0-100 km/h</div>
            </div>
            <div className="spec-item-box">
              <div className="spec-item-val">{car.topSpeed}</div>
              <div className="spec-item-lbl">Top Speed</div>
            </div>
            <div className="spec-item-box">
              <div className="spec-item-val">${car.price.toLocaleString()}</div>
              <div className="spec-item-lbl">Base Price</div>
            </div>
          </div>
        </div>

        <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <button
            className="btn-primary"
            style={{ width: '100%', padding: '14px 20px' }}
            onClick={() => onNavigate('booking-page')}
          >
            Book Test Drive
          </button>
          <button
            className="btn-secondary"
            style={{ width: '100%', padding: '14px 20px' }}
            onClick={() => onNavigate('collection')}
          >
            Return to Fleet
          </button>
        </div>
      </div>

      {/* AR Modal */}
      {arOpen && (
        <div className="ar-modal-backdrop active">
          <div className="ar-modal-content glass-panel">
            <span className="ar-modal-close" onClick={() => setArOpen(false)}>&times;</span>
            <h3 style={{ fontSize: '22px', textTransform: 'uppercase' }}>AR PREVIEW ENGINE</h3>
            <p style={{ color: 'var(--color-text-muted)', marginTop: '10px', fontSize: '13px', lineHeight: '1.5' }}>
              Point your mobile camera at this encrypted QR code to load the USDZ/GLTF model overlay in real-world spatial proportions.
            </p>
            <div className="ar-qrcode-mock">
              <svg width="100%" height="100%" viewBox="0 0 100 100" style={{ shapeRendering: 'crispEdges' }}>
                <rect x="0" y="0" width="30" height="30" fill="black" /><rect x="5" y="5" width="20" height="20" fill="white" /><rect x="10" y="10" width="10" height="10" fill="black" />
                <rect x="70" y="0" width="30" height="30" fill="black" /><rect x="75" y="5" width="20" height="20" fill="white" /><rect x="80" y="10" width="10" height="10" fill="black" />
                <rect x="0" y="70" width="30" height="30" fill="black" /><rect x="5" y="75" width="20" height="20" fill="white" /><rect x="10" y="80" width="10" height="10" fill="black" />
                <rect x="40" y="5" width="10" height="10" fill="black" /><rect x="55" y="15" width="10" height="15" fill="black" />
                <rect x="45" y="45" width="15" height="10" fill="black" /><rect x="75" y="45" width="15" height="15" fill="black" />
                <rect x="85" y="75" width="10" height="15" fill="black" /><rect x="45" y="75" width="20" height="10" fill="black" />
              </svg>
            </div>
            <div style={{ color: 'var(--accent-cyan)', fontWeight: '700', fontSize: '14px', textTransform: 'uppercase', letterSpacing: '1px' }}>
              VELOCE 3D ENGINE LINK
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
