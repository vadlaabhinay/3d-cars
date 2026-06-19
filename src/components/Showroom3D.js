import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { Reflector } from 'three/examples/jsm/objects/Reflector.js';
import { createCarModel, updateCarAnimations, updateCarColor } from './CarModel.js';

export class Showroom3D {
  constructor() {
    this.container = null;
    this.canvas = null;
    this.renderer = null;
    this.scene = null;
    this.camera = null;
    this.controls = null;
    this.activeCar = null;
    this.particles = null;
    this.floorReflector = null;
    this.envMapTexture = null;
    
    // Animation/State track
    this.animationFrameId = null;
    this.clock = new THREE.Clock();
    
    // State machine
    this.pageMode = 'home'; // 'home', 'collection', 'viewer', 'booking', 'admin'
    this.isTransitioning = false;
    this.cameraIsOrbiting = true;
    
    this.state = {
      doorsOpen: false,
      engineShowing: false,
      wheelsSpinning: false,
      isInterior: false,
      carColor: "#c30f16",
      colorSpec: null
    };

    // Camera targets for sweeps
    this.targetCameraPos = new THREE.Vector3(4.8, 1.8, 5.5);
    this.targetLookAt = new THREE.Vector3(0, 0.35, 0);
    this.currentLookAt = new THREE.Vector3(0, 0.35, 0);

    // Dynamic Hotspots
    this.hotspots = [];
    this.onHotspotClick = null;
  }

  // Set up the persistent WebGL showroom once at boot
  init(containerElement, onHotspotClickCallback) {
    this.container = containerElement;
    this.onHotspotClick = onHotspotClickCallback;
    
    this.container.innerHTML = "";
    
    // Create canvas
    this.canvas = document.createElement('canvas');
    this.canvas.id = "viewer-canvas";
    this.container.appendChild(this.canvas);

    // WebGL Renderer
    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      alpha: false,
      powerPreference: "high-performance"
    });
    this.renderer.setSize(this.container.clientWidth, this.container.clientHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;

    // Scene setup
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x060709);
    this.scene.fog = new THREE.FogExp2(0x060709, 0.035);

    // Camera setup
    this.camera = new THREE.PerspectiveCamera(
      45,
      this.container.clientWidth / this.container.clientHeight,
      0.1,
      100
    );
    this.camera.position.copy(this.targetCameraPos);

    // Orbit Controls
    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.05;
    this.controls.minDistance = 3.0;
    this.controls.maxDistance = 15.0;
    this.controls.maxPolarAngle = Math.PI / 2 - 0.02; // prevent going under floor
    this.controls.target.copy(this.targetLookAt);

    // Procedural reflection environment map
    this.envMapTexture = this.createProceduralEnvMap();
    this.scene.environment = this.envMapTexture;

    // Setup Lighting Environment
    this.setupLighting();

    // Setup Showroom Floor & Stage
    this.setupStage();

    // Setup Atmosphere Particles
    this.setupParticles();

    // Resize event binding
    window.addEventListener('resize', this.onResize.bind(this));

    // Start tick rendering loop
    this.tick();
  }

  // Generates a gradient map texture with bright neon highlights to simulate studio light reflections
  createProceduralEnvMap() {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');
    
    // Background gradient
    const grad = ctx.createLinearGradient(0, 0, 0, 128);
    grad.addColorStop(0.0, '#00a8ff');  // Neon blue light source top
    grad.addColorStop(0.3, '#101422');  
    grad.addColorStop(0.5, '#060709');  // Deep black horizon
    grad.addColorStop(0.7, '#121728');  
    grad.addColorStop(1.0, '#d4af37');  // Gold reflection bottom
    
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 128);
    
    // Draw neon studio light tubes onto the map to make reflections lines pop on metallic body parts
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(30, 15, 12, 35);
    ctx.fillRect(100, 25, 25, 15);
    ctx.fillRect(180, 20, 15, 30);
    
    const texture = new THREE.CanvasTexture(canvas);
    texture.mapping = THREE.EquirectangularReflectionMapping;
    return texture;
  }

  setupLighting() {
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.15);
    this.scene.add(ambientLight);

    // Main Softbox studio light
    const overheadLight = new THREE.DirectionalLight(0xffffff, 1.5);
    overheadLight.position.set(0, 8, 0);
    overheadLight.castShadow = true;
    overheadLight.shadow.mapSize.width = 2048;
    overheadLight.shadow.mapSize.height = 2048;
    overheadLight.shadow.camera.near = 0.5;
    overheadLight.shadow.camera.far = 12;
    const d = 4.5;
    overheadLight.shadow.camera.left = -d;
    overheadLight.shadow.camera.right = d;
    overheadLight.shadow.camera.top = d;
    overheadLight.shadow.camera.bottom = -d;
    overheadLight.shadow.bias = -0.0006;
    this.scene.add(overheadLight);

    // Softbox white visual panel
    const boxGeo = new THREE.BoxGeometry(5, 0.05, 3);
    const boxMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const boxMesh = new THREE.Mesh(boxGeo, boxMat);
    boxMesh.position.set(0, 7.95, 0);
    this.scene.add(boxMesh);

    // Colored Neon Spotlights
    const spotCyan = new THREE.SpotLight(0x00f3ff, 6.0, 14, Math.PI / 4, 0.5, 1);
    spotCyan.position.set(4, 3, 4);
    spotCyan.castShadow = true;
    spotCyan.shadow.mapSize.width = 1024;
    spotCyan.shadow.mapSize.height = 1024;
    spotCyan.shadow.bias = -0.0005;
    this.scene.add(spotCyan);

    const spotGold = new THREE.SpotLight(0xd4af37, 4.5, 14, Math.PI / 4, 0.5, 1);
    spotGold.position.set(-4, 3, -4);
    spotGold.castShadow = true;
    this.scene.add(spotGold);
  }

  setupStage() {
    const width = this.container.clientWidth;
    const height = this.container.clientHeight;

    // Real-time glossy floor Reflector
    try {
      this.floorReflector = new Reflector(new THREE.PlaneGeometry(30, 30), {
        clipBias: 0.003,
        textureWidth: 512,
        textureHeight: 512,
        color: 0x07080b,
        recursion: 0
      });
      this.floorReflector.position.y = 0.002;
      this.floorReflector.rotateX(-Math.PI / 2);
      this.scene.add(this.floorReflector);
    } catch (e) {
      console.warn("Reflector not supported, skipping", e);
    }

    // Grid details
    const gridHelper = new THREE.GridHelper(26, 26, 0x00f3ff, 0x121722);
    gridHelper.position.y = 0.004;
    gridHelper.material.opacity = 0.12;
    gridHelper.material.transparent = true;
    this.scene.add(gridHelper);

    // Center circular stage platform
    const podiumGeo = new THREE.CylinderGeometry(2.6, 2.6, 0.08, 64);
    const podiumMat = new THREE.MeshStandardMaterial({
      color: 0x111217,
      roughness: 0.35,
      metalness: 0.85
    });
    const podium = new THREE.Mesh(podiumGeo, podiumMat);
    podium.position.y = 0.04;
    podium.receiveShadow = true;
    podium.castShadow = true;
    this.scene.add(podium);

    // Glowing cyan neon ring around podium
    const ringGeo = new THREE.TorusGeometry(2.605, 0.015, 8, 64);
    ringGeo.rotateX(Math.PI / 2);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0x00f3ff });
    const glowRing = new THREE.Mesh(ringGeo, ringMat);
    glowRing.position.y = 0.07;
    this.scene.add(glowRing);
  }

  setupParticles() {
    const particleCount = 100;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const speeds = [];

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 1] = Math.random() * 5;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
      
      speeds.push({
        y: 0.004 + Math.random() * 0.006,
        x: (Math.random() - 0.5) * 0.003,
        z: (Math.random() - 0.5) * 0.003
      });
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const material = new THREE.PointsMaterial({
      color: 0x00f3ff,
      size: 0.035,
      transparent: true,
      opacity: 0.3,
      blending: THREE.AdditiveBlending
    });

    this.particles = new THREE.Points(geometry, material);
    this.particles.userData = { speeds };
    this.scene.add(this.particles);
  }

  // Handles camera target changes, car swapping and animation triggers when page modes transition
  setPageMode(mode, carData, colorHex = '', colorSpec = null) {
    this.pageMode = mode;
    this.isTransitioning = true;
    this.cameraIsOrbiting = false;

    // Default setup parameters
    const activeColor = colorHex || (carData ? carData.colors[0].hex : "#c30f16");
    const activeSpec = colorSpec || (carData ? carData.colors[0] : null);

    // Swap vehicle model in the scene
    if (carData) {
      this.loadCar(carData.id, activeColor, activeSpec);
    }

    // Set configuration parameters based on navigation layout targets
    if (mode === 'home') {
      this.cameraIsOrbiting = true;
      this.state.doorsOpen = false;
      this.state.engineShowing = false;
      this.state.wheelsSpinning = true;
      this.state.isInterior = false;

      // Initial coordinates
      this.targetLookAt.set(0, 0.35, 0);

      // Disable OrbitControls interactions
      this.controls.enabled = false;
    } 
    else if (mode === 'collection') {
      this.state.doorsOpen = false;
      this.state.engineShowing = false;
      this.state.wheelsSpinning = false;
      this.state.isInterior = false;

      this.targetCameraPos.set(4.5, 3.2, 7.2);
      this.targetLookAt.set(0, 0.4, 0);
      
      this.controls.enabled = false;
    } 
    else if (mode === 'viewer') {
      this.state.doorsOpen = false;
      this.state.engineShowing = false;
      this.state.wheelsSpinning = false;
      this.state.isInterior = false;

      this.targetCameraPos.set(4.8, 2.2, 5.8);
      this.targetLookAt.set(0, 0.4, 0);

      // Re-enable and reset controls constraints
      this.controls.enabled = true;
      this.controls.enableRotate = true;
      this.controls.enablePan = true;
      this.controls.enableZoom = true;
      this.controls.minDistance = 3.0;
      this.controls.maxDistance = 15.0;
      this.controls.minAzimuthAngle = -Infinity;
      this.controls.maxAzimuthAngle = Infinity;
      this.controls.minPolarAngle = 0;
      this.controls.maxPolarAngle = Math.PI / 2 - 0.02;
    } 
    else if (mode === 'booking-page') {
      this.state.doorsOpen = true; // Open door for interior entry
      this.state.engineShowing = false;
      this.state.wheelsSpinning = false;
      this.state.isInterior = true;

      // Position driver POV inside cabin (offset relative to center)
      // Driver seat is located at x=0.38, y=0.72, z=-0.05
      this.targetCameraPos.set(0.38, 0.73, -0.05);
      this.targetLookAt.set(0.38, 0.71, 1.2); // look towards steering wheel and HUD

      // Enable looking around within restricted angles inside cockpit
      this.controls.enabled = true;
      this.controls.enableRotate = true;
      this.controls.enablePan = false;
      this.controls.enableZoom = true;
      
      // Limit zoom distance inside cabin
      this.controls.minDistance = 0.01;
      this.controls.maxDistance = 1.2;

      // Limit look rotation angles
      this.controls.minAzimuthAngle = -Math.PI / 2.5; // ~72 deg left
      this.controls.maxAzimuthAngle = Math.PI / 2.5;  // ~72 deg right
      this.controls.minPolarAngle = Math.PI / 4.5;    // look up
      this.controls.maxPolarAngle = Math.PI / 1.7;    // look down
    } 
    else if (mode === 'admin-page') {
      this.state.doorsOpen = false;
      this.state.engineShowing = false;
      this.state.wheelsSpinning = false;
      this.state.isInterior = false;

      // Diagnostics Grid Top-down position
      this.targetCameraPos.set(0.1, 7.5, 0.1);
      this.targetLookAt.set(0, 0.2, 0);

      this.controls.enabled = false;
    }
  }

  // Load a car model into showroom, clean up old models
  loadCar(carId, colorHex, colorSpec) {
    if (this.activeCar && this.activeCar.userData.carId === carId) {
      // Car is already loaded! Just update color base paint.
      this.setPaintColor(colorHex, colorSpec);
      return;
    }

    // Clean old car model
    if (this.activeCar) {
      this.disposeObject(this.activeCar);
      this.scene.remove(this.activeCar);
      this.activeCar = null;
    }
    
    this.clearHotspots();

    this.state.carColor = colorHex;
    this.state.colorSpec = colorSpec;

    // Load fresh mesh setup
    this.activeCar = createCarModel(carId, colorHex, colorSpec);
    
    // Connect environment reflections
    this.activeCar.traverse((child) => {
      if (child.isMesh && child.material) {
        if (Array.isArray(child.material)) {
          child.material.forEach(mat => {
            mat.envMap = this.envMapTexture;
            mat.needsUpdate = true;
          });
        } else {
          child.material.envMap = this.envMapTexture;
          child.material.needsUpdate = true;
        }
      }
    });

    this.scene.add(this.activeCar);

    // Setup interactive annotations
    this.setupCarHotspots(carId);
  }

  // Dispose helper to prevent VRAM GPU memory leaks
  disposeObject(obj) {
    if (!obj) return;
    obj.traverse((child) => {
      if (child.isMesh) {
        if (child.geometry) child.geometry.dispose();
        if (child.material) {
          if (Array.isArray(child.material)) {
            child.material.forEach((mat) => mat.dispose());
          } else {
            child.material.dispose();
          }
        }
      }
    });
  }

  setupCarHotspots(carId) {
    const spots = [];
    if (carId === "veloce-gts") {
      spots.push(
        { id: "left-door", label: "Open Left Door", pos: new THREE.Vector3(0.9, 0.5, 0) },
        { id: "right-door", label: "Open Right Door", pos: new THREE.Vector3(-0.9, 0.5, 0) },
        { id: "engine", label: "V8 Twin-Turbo Engine", pos: new THREE.Vector3(0, 0.55, 1.4) }
      );
    } else if (carId === "aether-x") {
      spots.push(
        { id: "left-door", label: "Open Autopilot Cabin", pos: new THREE.Vector3(0.9, 0.7, 0) },
        { id: "right-door", label: "Open Passenger Cabin", pos: new THREE.Vector3(-0.9, 0.7, 0) },
        { id: "engine", label: "350kW Electric Core", pos: new THREE.Vector3(0, 0.65, 1.4) }
      );
    } else if (carId === "titan-v") {
      spots.push(
        { id: "left-door", label: "Open Cabin", pos: new THREE.Vector3(0.95, 0.8, -0.2) },
        { id: "right-door", label: "Open Cabin", pos: new THREE.Vector3(-0.95, 0.8, -0.2) },
        { id: "engine", label: "Supercharged V8 Block", pos: new THREE.Vector3(0, 0.8, 1.5) }
      );
    } else {
      spots.push(
        { id: "left-door", label: "Open Coach Doors", pos: new THREE.Vector3(0.9, 0.6, -0.1) },
        { id: "right-door", label: "Open Coach Doors", pos: new THREE.Vector3(-0.9, 0.6, -0.1) },
        { id: "engine", label: "Inline-6 Hybrid Assembly", pos: new THREE.Vector3(0, 0.6, 1.5) }
      );
    }

    spots.forEach((spot) => {
      // Anchor mesh in 3D
      const anchorMesh = new THREE.Object3D();
      anchorMesh.position.copy(spot.pos);
      this.activeCar.add(anchorMesh);

      // HTML label overlay
      const btn = document.createElement('div');
      btn.className = "viewer-hotspot";
      btn.innerHTML = "+";
      
      const label = document.createElement('span');
      label.className = "viewer-hotspot-label";
      label.innerText = spot.label;
      btn.appendChild(label);

      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (this.onHotspotClick) {
          this.onHotspotClick(spot.id);
        }
      });

      this.container.appendChild(btn);
      this.hotspots.push({
        id: spot.id,
        anchor: anchorMesh,
        element: btn
      });
    });
  }

  clearHotspots() {
    this.hotspots.forEach((h) => {
      if (h.element && h.element.parentNode) {
        h.element.parentNode.removeChild(h.element);
      }
    });
    this.hotspots = [];
  }

  setPaintColor(colorHex, colorSpec) {
    this.state.carColor = colorHex;
    this.state.colorSpec = colorSpec;
    if (this.activeCar) {
      updateCarColor(this.activeCar, colorHex, colorSpec);
    }
  }

  setViewState(doorsOpen, engineShowing, wheelsSpinning, isInterior) {
    this.state.doorsOpen = doorsOpen;
    this.state.engineShowing = engineShowing;
    this.state.wheelsSpinning = wheelsSpinning;
    this.state.isInterior = isInterior;
  }

  // Primary requestAnimationFrame animation loop
  tick() {
    this.animationFrameId = requestAnimationFrame(this.tick.bind(this));

    const time = this.clock.getElapsedTime();
    const delta = this.clock.getDelta();

    // 1. Animate particle float
    if (this.particles) {
      const positions = this.particles.geometry.attributes.position.array;
      const speeds = this.particles.userData.speeds;
      const count = positions.length / 3;

      for (let i = 0; i < count; i++) {
        positions[i * 3 + 1] += speeds[i].y;
        positions[i * 3] += speeds[i].x;
        positions[i * 3 + 2] += speeds[i].z;

        if (positions[i * 3 + 1] > 5) {
          positions[i * 3 + 1] = 0;
          positions[i * 3] = (Math.random() - 0.5) * 10;
          positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
        }
      }
      this.particles.geometry.attributes.position.needsUpdate = true;
    }

    // 2. Animate Car parts (hinges, wheels, pistons)
    if (this.activeCar) {
      updateCarAnimations(this.activeCar, time, this.state);
    }

    // 3. Cinematic Drifting camera orbit on Home page
    if (this.pageMode === 'home' && this.cameraIsOrbiting) {
      const radius = 6.2;
      const orbitSpeed = 0.08;
      this.targetCameraPos.set(
        Math.cos(time * orbitSpeed) * radius,
        1.6 + Math.sin(time * 0.2) * 0.25,
        Math.sin(time * orbitSpeed) * radius
      );
      this.targetLookAt.set(0, 0.4, 0);
    }

    // 4. Camera transition lerp interpolations
    if (this.isTransitioning) {
      // Lerp camera coordinates
      this.camera.position.lerp(this.targetCameraPos, 0.06);
      this.currentLookAt.lerp(this.targetLookAt, 0.06);
      this.controls.target.copy(this.currentLookAt);

      // Check threshold distance
      const dist = this.camera.position.distanceTo(this.targetCameraPos);
      if (dist < 0.03) {
        this.isTransitioning = false;
        // lock exactly
        this.camera.position.copy(this.targetCameraPos);
        this.controls.target.copy(this.targetLookAt);
      }
    } else {
      // Sync active OrbitControls target coordinate
      this.currentLookAt.copy(this.controls.target);
    }

    // Orbit controls damping updates (only run if controls enabled)
    if (this.controls.enabled) {
      this.controls.update();
    }

    // 5. Update hotspots coordinates on screen overlays
    this.updateHotspotPositions();

    // 6. Render
    this.renderer.render(this.scene, this.camera);
  }

  updateHotspotPositions() {
    // Hotspots only show in 'viewer' configuration screen
    if (this.hotspots.length === 0 || this.pageMode !== 'viewer') {
      this.hotspots.forEach(h => h.element.style.display = "none");
      return;
    }

    const width = this.container.clientWidth;
    const height = this.container.clientHeight;

    this.hotspots.forEach((h) => {
      h.anchor.updateMatrixWorld(true);
      const vec = new THREE.Vector3();
      vec.setFromMatrixPosition(h.anchor.matrixWorld);

      const checkDist = this.camera.position.distanceTo(vec);
      
      // Project directly using camera projection matrix (no clone, no GC allocs)
      vec.project(this.camera);
      
      // Filter out points behind camera frustum or too far away
      if (vec.z > 1 || checkDist > 14) {
        h.element.style.display = "none";
        return;
      }

      h.element.style.display = "flex";

      // 2D Projection scale mappings
      const screenX = (vec.x * 0.5 + 0.5) * width;
      const screenY = (-(vec.y) * 0.5 + 0.5) * height;

      h.element.style.left = `${screenX}px`;
      h.element.style.top = `${screenY}px`;
    });
  }

  onResize() {
    if (!this.container || !this.renderer) return;

    const width = this.container.clientWidth;
    const height = this.container.clientHeight;

    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();

    this.renderer.setSize(width, height);
    
    if (this.floorReflector) {
      this.floorReflector.getRenderTarget().setSize(512, 512);
    }
  }

  destroy() {
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
    }
    window.removeEventListener('resize', this.onResize);
    this.clearHotspots();
    if (this.activeCar) {
      this.disposeObject(this.activeCar);
      this.scene.remove(this.activeCar);
      this.activeCar = null;
    }
    
    this.scene.traverse((object) => {
      if (object.isMesh) {
        object.geometry.dispose();
        if (Array.isArray(object.material)) {
          object.material.forEach((mat) => mat.dispose());
        } else {
          object.material.dispose();
        }
      }
    });

    if (this.floorReflector) {
      this.scene.remove(this.floorReflector);
    }
    if (this.renderer) {
      this.renderer.dispose();
    }
    if (this.canvas && this.canvas.parentNode) {
      this.canvas.parentNode.removeChild(this.canvas);
    }
  }
}
