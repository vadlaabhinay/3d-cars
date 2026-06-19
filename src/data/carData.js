export const initialCars = [
  {
    id: "veloce-gts",
    name: "Veloce GTS",
    brand: "VELOCE",
    category: "Sports",
    price: 189000,
    year: 2026,
    image: "/images/car1.jpg",
    engineType: "4.0L Twin-Turbo V8",
    acceleration: "2.7s",
    topSpeed: "330 km/h",
    horsepower: "720 HP",
    colors: [
      { name: "Monza Red", hex: "#c30f16", roughness: 0.05, metalness: 0.9, clearcoat: 1.0, clearcoatRoughness: 0.05 },
      { name: "Stealth Black", hex: "#121213", roughness: 0.15, metalness: 0.8, clearcoat: 0.9, clearcoatRoughness: 0.1 },
      { name: "Apex Yellow", hex: "#ffd700", roughness: 0.08, metalness: 0.9, clearcoat: 1.0, clearcoatRoughness: 0.05 },
      { name: "Carbon Blue", hex: "#0c2340", roughness: 0.1, metalness: 0.95, clearcoat: 1.0, clearcoatRoughness: 0.08 }
    ],
    description: "The Veloce GTS is an uncompromising hypercar engineered for pure performance. With an active carbon-fiber wing, race-tuned suspension, and a heart-pounding 720 horsepower twin-turbo V8, it redefines the limits of speed and dynamic agility.",
    features: [
      "Active Aerodynamic Wing",
      "Carbon-Ceramic Brake System",
      "Dynamic Launch Control",
      "Track telemetry integration",
      "Variable Drift Control"
    ],
    specs: {
      drivetrain: "Rear-Wheel Drive (RWD)",
      weight: "1,420 kg",
      transmission: "7-Speed Dual-Clutch (DCT)",
      dimensions: "4,560 x 1,980 x 1,220 mm",
      range: "580 km (Est. Hwy)",
      cargoCapacity: "110 L"
    }
  },
  {
    id: "aether-x",
    name: "Aether X",
    brand: "AETHER",
    category: "EV",
    price: 98000,
    year: 2026,
    image: "/images/car2.jpg",
    engineType: "Dual Electric Motors (AWD)",
    acceleration: "3.1s",
    topSpeed: "250 km/h",
    horsepower: "650 HP",
    colors: [
      { name: "Polaris White", hex: "#f8f9fa", roughness: 0.1, metalness: 0.5, clearcoat: 0.8, clearcoatRoughness: 0.1 },
      { name: "Cyber Cyan", hex: "#00e5ff", roughness: 0.05, metalness: 0.9, clearcoat: 1.0, clearcoatRoughness: 0.05 },
      { name: "Aurora Green", hex: "#008f7a", roughness: 0.12, metalness: 0.85, clearcoat: 1.0, clearcoatRoughness: 0.05 },
      { name: "Cosmo Violet", hex: "#4b0082", roughness: 0.08, metalness: 0.95, clearcoat: 1.0, clearcoatRoughness: 0.08 }
    ],
    description: "The Aether X represents the peak of electric intelligence. Blending a sleek aerodynamic silhouette with a dual-motor setup that delivers instant torque, it features an interactive panoramic glass cockpit and Level 3 autonomous autopilot.",
    features: [
      "Level 3 Autopilot Capability",
      "Interactive Smart HUD Glass",
      "Biometric keyless ignition",
      "Dynamic Air suspension",
      "350 kW Ultra-fast Charging"
    ],
    specs: {
      drivetrain: "All-Wheel Drive (AWD)",
      weight: "2,180 kg",
      transmission: "Single-Speed Direct Drive",
      dimensions: "4,780 x 1,940 x 1,480 mm",
      range: "610 km (WLTP Combined)",
      cargoCapacity: "450 L"
    }
  },
  {
    id: "titan-v",
    name: "Titan V-Spec",
    brand: "TITAN",
    category: "SUV",
    price: 135000,
    year: 2026,
    image: "/images/car3.jpg",
    engineType: "5.0L Supercharged V8",
    acceleration: "4.3s",
    topSpeed: "280 km/h",
    horsepower: "575 HP",
    colors: [
      { name: "Desert Bronze", hex: "#7a6248", roughness: 0.2, metalness: 0.8, clearcoat: 0.9, clearcoatRoughness: 0.1 },
      { name: "Forest Green", hex: "#1f3322", roughness: 0.1, metalness: 0.9, clearcoat: 1.0, clearcoatRoughness: 0.05 },
      { name: "Liquid Platinum", hex: "#b0c4de", roughness: 0.05, metalness: 0.95, clearcoat: 1.0, clearcoatRoughness: 0.05 },
      { name: "Obsidian Black", hex: "#0b0c10", roughness: 0.08, metalness: 0.9, clearcoat: 1.0, clearcoatRoughness: 0.08 }
    ],
    description: "Titan V-Spec dominates both paved highways and rugged terrains. Built with a heavy-duty reinforced chassis, active differential, and premium acoustic glass, its roaring 5.0L supercharged engine delivers majestic power without sacrificing unmatched passenger luxury.",
    features: [
      "Reinforced Underbody Armor",
      "Dynamic Terrain Management",
      "30-speaker Spatial Audio",
      "Heated/Cooled Massage Seats",
      "Thermal Night Vision Camera"
    ],
    specs: {
      drivetrain: "All-Wheel Drive (4x4)",
      weight: "2,450 kg",
      transmission: "8-Speed Torque Converter",
      dimensions: "5,050 x 2,020 x 1,820 mm",
      range: "510 km (Est. Hwy)",
      cargoCapacity: "980 L"
    }
  },
  {
    id: "chronos-gt",
    name: "Chronos GT",
    brand: "CHRONOS",
    category: "Sedan",
    price: 245000,
    year: 2026,
    image: "/images/car4.jpg",
    engineType: "3.0L Turbo Inline-6 Hybrid",
    acceleration: "3.6s",
    topSpeed: "295 km/h",
    horsepower: "450 HP",
    colors: [
      { name: "Gold Leaf", hex: "#cfb53b", roughness: 0.1, metalness: 0.95, clearcoat: 1.0, clearcoatRoughness: 0.05 },
      { name: "British Green", hex: "#004225", roughness: 0.08, metalness: 0.9, clearcoat: 1.0, clearcoatRoughness: 0.05 },
      { name: "Royal Blue", hex: "#002060", roughness: 0.1, metalness: 0.9, clearcoat: 1.0, clearcoatRoughness: 0.08 },
      { name: "Burgundy Satin", hex: "#800020", roughness: 0.3, metalness: 0.7, clearcoat: 0.5, clearcoatRoughness: 0.2 }
    ],
    description: "The Chronos GT combines timeless styling with contemporary hybrid power. Featuring classic wire wheel design overlays, handcrafted walnut and leather interior finishes, and an ultra-quiet inline-6, it stands as the ultimate expression of executive elegance.",
    features: [
      "Handcrafted Walnut Trim",
      "Executive Rear Lounge Suite",
      "Active Road Noise Cancellation",
      "E-Active Body Control System",
      "Custom Fragrance Dispenser"
    ],
    specs: {
      drivetrain: "Rear-Wheel Drive (RWD)",
      weight: "1,980 kg",
      transmission: "9-Speed Executive Auto",
      dimensions: "5,220 x 1,900 x 1,450 mm",
      range: "750 km (Combined Hybrid)",
      cargoCapacity: "410 L"
    }
  }
];
