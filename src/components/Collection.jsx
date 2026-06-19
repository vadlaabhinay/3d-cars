import React, { useState, useRef, useEffect } from 'react';

// Drawing a beautiful vector wireframe blueprint on hover
function CarCardCanvas({ carId, colorHex, isHovered }) {
  const canvasRef = useRef(null);
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext("2d");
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

    function draw() {
      const width = canvas.width / (window.devicePixelRatio || 1);
      const height = canvas.height / (window.devicePixelRatio || 1);
      ctx.clearRect(0, 0, width, height);

      // Grid blueprint backdrop
      ctx.strokeStyle = "rgba(0, 243, 255, 0.03)";
      ctx.lineWidth = 1;
      for (let i = 0; i < width; i += 20) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, height);
        ctx.stroke();
      }
      for (let j = 0; j < height; j += 20) {
        ctx.beginPath();
        ctx.moveTo(0, j);
        ctx.lineTo(width, j);
        ctx.stroke();
      }

      ctx.save();
      ctx.translate(width / 2, height / 2 + 10);
      
      const scale = isHovered ? 45 : 40;
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);

      let vertices = [];
      let lines = [];

      if (carId === "veloce-gts") {
        vertices = [
          { x: -1, y: 0, z: -2 },
          { x: 1, y: 0, z: -2 },
          { x: 1, y: 0, z: 2 },
          { x: -1, y: 0, z: 2 },
          { x: -0.9, y: -0.4, z: -1.8 },
          { x: 0.9, y: -0.4, z: -1.8 },
          { x: 0.8, y: -0.5, z: 0.2 },
          { x: -0.8, y: -0.5, z: 0.2 },
          { x: -0.95, y: -0.15, z: 1.9 },
          { x: 0.95, y: -0.15, z: 1.9 }
        ];

        lines = [
          [0, 1], [1, 2], [2, 3], [3, 0],
          [4, 5], [5, 6], [6, 7], [7, 4],
          [8, 9], [2, 9], [3, 8],
          [7, 8], [6, 9], [0, 4], [1, 5],
          { draw: () => {
            ctx.beginPath();
            ctx.moveTo(project(vertices[4]).x, project(vertices[4]).y - 12);
            ctx.lineTo(project(vertices[5]).x, project(vertices[5]).y - 12);
            ctx.stroke();
          }}
        ];
      } else if (carId === "titan-v") {
        vertices = [
          { x: -1, y: 0, z: -2.2 },
          { x: 1, y: 0, z: -2.2 },
          { x: 1, y: 0, z: 2.2 },
          { x: -1, y: 0, z: 2.2 },
          { x: -0.9, y: -0.9, z: -2.0 },
          { x: 0.9, y: -0.9, z: -2.0 },
          { x: 0.9, y: -0.9, z: 0.6 },
          { x: -0.9, y: -0.9, z: 0.6 },
          { x: -0.95, y: -0.4, z: 2.2 },
          { x: 0.95, y: -0.4, z: 2.2 }
        ];

        lines = [
          [0, 1], [1, 2], [2, 3], [3, 0],
          [4, 5], [5, 6], [6, 7], [7, 4],
          [8, 9], [2, 9], [3, 8],
          [7, 8], [6, 9], [0, 4], [1, 5]
        ];
      } else if (carId === "aether-x") {
        vertices = [
          { x: -0.9, y: 0, z: -2.1 },
          { x: 0.9, y: 0, z: -2.1 },
          { x: 0.9, y: 0, z: 2.1 },
          { x: -0.9, y: 0, z: 2.1 },
          { x: -0.8, y: -0.6, z: -1.0 },
          { x: 0.8, y: -0.6, z: -1.0 },
          { x: 0.7, y: -0.6, z: 0.5 },
          { x: -0.7, y: -0.6, z: 0.5 },
          { x: 0, y: -0.1, z: 2.2 }
        ];

        lines = [
          [0, 1], [1, 2], [2, 3], [3, 0],
          [4, 5], [5, 6], [6, 7], [7, 4],
          [2, 8], [3, 8], [6, 8], [7, 8],
          [0, 4], [1, 5]
        ];
      } else {
        vertices = [
          { x: -0.9, y: 0, z: -2.2 },
          { x: 0.9, y: 0, z: -2.2 },
          { x: 0.9, y: 0, z: 2.2 },
          { x: -0.9, y: 0, z: 2.2 },
          { x: -0.85, y: -0.55, z: -0.9 },
          { x: 0.85, y: -0.55, z: -0.9 },
          { x: 0.8, y: -0.55, z: 0.8 },
          { x: -0.8, y: -0.55, z: 0.8 },
          { x: -0.9, y: -0.3, z: 2.2 },
          { x: 0.9, y: -0.3, z: 2.2 }
        ];

        lines = [
          [0, 1], [1, 2], [2, 3], [3, 0],
          [4, 5], [5, 6], [6, 7], [7, 4],
          [8, 9], [6, 9], [7, 8], [2, 9], [3, 8],
          [0, 4], [1, 5]
        ];
      }

      function project(vertex) {
        const rx = vertex.x * cos - vertex.z * sin;
        const rz = vertex.x * sin + vertex.z * cos;
        const ry = vertex.y;
        const px = rx * scale;
        const py = (ry + rz * 0.28) * scale;
        return { x: px, y: py };
      }

      ctx.strokeStyle = colorHex;
      ctx.lineWidth = 1.75;
      ctx.shadowColor = colorHex;
      ctx.shadowBlur = 8;
      
      lines.forEach((line) => {
        if (line.draw) {
          line.draw();
          return;
        }
        const p1 = project(vertices[line[0]]);
        const p2 = project(vertices[line[1]]);
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
      });

      ctx.shadowBlur = 4;
      ctx.fillStyle = "#fff";
      const wheelsX = carId === "titan-v" ? 1.05 : 0.95;
      const wheelsZ = carId === "titan-v" ? 1.4 : 1.3;
      const wheelsRadius = carId === "titan-v" ? 7 : 6;
      
      const wheelPositions = [
        { x: wheelsX, y: 0.1, z: wheelsZ },
        { x: -wheelsX, y: 0.1, z: wheelsZ },
        { x: wheelsX, y: 0.1, z: -wheelsZ },
        { x: -wheelsX, y: 0.1, z: -wheelsZ }
      ];

      wheelPositions.forEach((pos) => {
        const p = project(pos);
        ctx.beginPath();
        ctx.arc(p.x, p.y + 4, wheelsRadius, 0, Math.PI * 2);
        ctx.strokeStyle = "#fff";
        ctx.stroke();
      });

      ctx.restore();

      angle += isHovered ? 0.025 : 0.0075;
      animId = requestAnimationFrame(draw);
    }

    animId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [carId, colorHex, isHovered]);

  return <canvas ref={canvasRef} className="car-card-canvas"></canvas>;
}

function CarCard({ car, isCompared, onSelect, onToggleCompare, onBook }) {
  const [isHovered, setIsHovered] = useState(false);
  const primaryColor = car.colors[0].hex;

  return (
    <div
      className="car-card glass-panel"
      id={`card-${car.id}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="car-card-img-wrapper">
        <img className="car-card-img" src={car.image || '/images/car1.jpg'} alt={car.name} loading="lazy" />
        <CarCardCanvas carId={car.id} colorHex={primaryColor} isHovered={isHovered} />
        <span className="car-card-badge">{car.category}</span>
      </div>
      <div className="car-card-content">
        <h3 className="car-card-title">{car.name}</h3>
        <div className="car-card-category">{car.brand} &bull; {car.year}</div>
        
        <div className="car-card-specs">
          <div className="car-card-spec-item">
            <div className="car-card-spec-val">{car.horsepower}</div>
            <div className="car-card-spec-lbl">Power</div>
          </div>
          <div className="car-card-spec-item">
            <div className="car-card-spec-val">{car.acceleration}</div>
            <div className="car-card-spec-lbl">0-100 km/h</div>
          </div>
          <div className="car-card-spec-item">
            <div className="car-card-spec-val">{car.topSpeed}</div>
            <div className="car-card-spec-lbl">Top Speed</div>
          </div>
        </div>
        
        <div className="car-card-footer">
          <div className="car-card-price">${car.price.toLocaleString()}</div>
          <div className="car-card-actions">
            <button
              className={`btn-circle btn-compare ${isCompared ? 'active' : ''}`}
              title="Add to Comparison"
              onClick={() => onToggleCompare(car.id)}
            >
              {isCompared ? '✓' : '⇄'}
            </button>
            <button
              className="btn-circle btn-view"
              title="Explore in 3D"
              onClick={() => onSelect(car.id)}
            >
              👁
            </button>
            <button
              className="btn-primary btn-book"
              style={{ padding: '10px 16px', fontSize: '11px' }}
              onClick={() => onBook(car.id)}
            >
              Book
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Collection({
  cars,
  activeCategory,
  setActiveCategory,
  searchQuery,
  setSearchQuery,
  onSelect,
  onToggleCompare,
  comparedCarIds,
  onBook
}) {
  const categories = ["All", "Sports", "SUV", "EV", "Sedan"];

  const filteredCars = cars.filter((car) => {
    const matchesCategory = activeCategory === "All" || car.category.toUpperCase() === activeCategory.toUpperCase();
    const query = searchQuery.toLowerCase().trim();
    return matchesCategory && (
      query === "" || 
      car.name.toLowerCase().includes(query) || 
      car.brand.toLowerCase().includes(query) ||
      car.category.toLowerCase().includes(query) ||
      car.engineType.toLowerCase().includes(query)
    );
  });

  return (
    <>
      <div className="section-header">
        <div className="section-title">
          <h2>Luxury Collection</h2>
          <p>Explore our premium range of precision-engineered automobiles</p>
        </div>

        <div className="search-box">
          <input
            type="text"
            placeholder="Search model, brand or engine..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            id="car-search-input"
          />
        </div>

        <div className="filter-bar">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`filter-pill ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="collection-grid">
        {filteredCars.length === 0 ? (
          <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '80px 20px', color: 'var(--color-text-muted)' }}>
            <h3 style={{ fontSize: '20px', marginBottom: '10px', color: '#fff' }}>NO VEHICLES FOUND</h3>
            <p>Try resetting filters or typing a different search query</p>
          </div>
        ) : (
          filteredCars.map((car) => (
            <CarCard
              key={car.id}
              car={car}
              isCompared={comparedCarIds.includes(car.id)}
              onSelect={onSelect}
              onToggleCompare={onToggleCompare}
              onBook={onBook}
            />
          ))
        )}
      </div>
    </>
  );
}
