import React from 'react';

export default function Details({ comparedCars, onRemove, onBook, onClose }) {
  if (comparedCars.length === 0) return null;

  // Determine better specs for highlighting if there are 2 cars
  let betterSpec = {};
  if (comparedCars.length === 2) {
    const car1 = comparedCars[0];
    const car2 = comparedCars[1];

    // Price (Lower is better)
    betterSpec.price = car1.price < car2.price ? car1.id : car2.id;
    if (car1.price === car2.price) betterSpec.price = null;

    // Horsepower (Higher is better)
    const hp1 = parseInt(car1.horsepower) || 0;
    const hp2 = parseInt(car2.horsepower) || 0;
    betterSpec.horsepower = hp1 > hp2 ? car1.id : car2.id;
    if (hp1 === hp2) betterSpec.horsepower = null;

    // Acceleration (Lower is better)
    const acc1 = parseFloat(car1.acceleration) || 999;
    const acc2 = parseFloat(car2.acceleration) || 999;
    betterSpec.acceleration = acc1 < acc2 ? car1.id : car2.id;
    if (acc1 === acc2) betterSpec.acceleration = null;

    // Top Speed (Higher is better)
    const speed1 = parseInt(car1.topSpeed) || 0;
    const speed2 = parseInt(car2.topSpeed) || 0;
    betterSpec.topSpeed = speed1 > speed2 ? car1.id : car2.id;
    if (speed1 === speed2) betterSpec.topSpeed = null;

    // Range (Higher is better)
    const rng1 = parseInt(car1.specs.range) || 0;
    const rng2 = parseInt(car2.specs.range) || 0;
    betterSpec.range = rng1 > rng2 ? car1.id : car2.id;
    if (rng1 === rng2) betterSpec.range = null;
  }

  return (
    <div id="comparison-drawer" className="comparison-drawer active">
      <div className="comparison-header">
        <h3>Vehicle Comparison Engine</h3>
        <button className="comparison-close-btn" title="Close comparison" onClick={onClose}>
          &times;
        </button>
      </div>

      <div className="comparison-body">
        <div className="comparison-label-column">
          <div className="comparison-label-item">Price</div>
          <div className="comparison-label-item">Category</div>
          <div className="comparison-label-item">Power</div>
          <div className="comparison-label-item">0-100 km/h</div>
          <div className="comparison-label-item">Top Speed</div>
          <div className="comparison-label-item">Engine/Motor</div>
          <div className="comparison-label-item">Drivetrain</div>
          <div className="comparison-label-item">Transmission</div>
          <div className="comparison-label-item">Weight</div>
          <div className="comparison-label-item">Range</div>
          <div className="comparison-label-item">Cargo Space</div>
        </div>

        {[0, 1].map((index) => {
          const car = comparedCars[index];
          if (car) {
            const isPriceBetter = betterSpec.price === car.id;
            const isHpBetter = betterSpec.horsepower === car.id;
            const isAccBetter = betterSpec.acceleration === car.id;
            const isSpeedBetter = betterSpec.topSpeed === car.id;
            const isRangeBetter = betterSpec.range === car.id;

            return (
              <div className="comparison-card" key={car.id}>
                <button className="comparison-card-remove" title="Remove" onClick={() => onRemove(car.id)}>
                  &times;
                </button>
                <div className="comparison-card-info">
                  <img src={car.image || '/images/car1.jpg'} alt={car.name} />
                  <div style={{ flexGrow: 1 }}>
                    <h4>{car.name}</h4>
                    <span>{car.brand}</span>
                  </div>
                  <button className="btn-primary btn-compare-book" onClick={() => onBook(car.id)} style={{ padding: '6px 12px', fontSize: '10px' }}>
                    Book
                  </button>
                </div>
                
                <div className="comparison-val-list">
                  <div className={`comparison-val-item ${isPriceBetter ? 'highlight-gold' : ''}`}>
                    ${car.price.toLocaleString()} {isPriceBetter && '★'}
                  </div>
                  <div className="comparison-val-item">{car.category}</div>
                  <div className={`comparison-val-item ${isHpBetter ? 'highlight-gold' : ''}`}>
                    {car.horsepower} {isHpBetter && '★'}
                  </div>
                  <div className={`comparison-val-item ${isAccBetter ? 'highlight-gold' : ''}`}>
                    {car.acceleration} {isAccBetter && '★'}
                  </div>
                  <div className={`comparison-val-item ${isSpeedBetter ? 'highlight-gold' : ''}`}>
                    {car.topSpeed} {isSpeedBetter && '★'}
                  </div>
                  <div className="comparison-val-item" style={{ fontSize: '12px' }}>{car.engineType}</div>
                  <div className="comparison-val-item" style={{ fontSize: '12px' }}>{car.specs.drivetrain}</div>
                  <div className="comparison-val-item" style={{ fontSize: '12px' }}>{car.specs.transmission}</div>
                  <div className="comparison-val-item">{car.specs.weight}</div>
                  <div className={`comparison-val-item ${isRangeBetter ? 'highlight-gold' : ''}`}>
                    {car.specs.range} {isRangeBetter && '★'}
                  </div>
                  <div className="comparison-val-item">{car.specs.cargoCapacity}</div>
                </div>
              </div>
            );
          } else {
            return (
              <div className="comparison-placeholder" key={index} onClick={onClose}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="12" y1="5" x2="12" y2="19"></line>
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                </svg>
                <span>Add slot to compare</span>
              </div>
            );
          }
        })}
      </div>
    </div>
  );
}
