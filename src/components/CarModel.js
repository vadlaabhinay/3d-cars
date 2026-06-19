import * as THREE from 'three';

// Procedural Car Builder using Three.js Geometries and Physical Materials
export function createCarModel(carId, colorHex, colorSpec) {
  const carGroup = new THREE.Group();
  carGroup.name = "car-root";
  
  // Track body parts that change color
  const bodyMeshes = [];
  const interiorMeshes = [];
  
  // Shareable Materials
  const tireMaterial = new THREE.MeshStandardMaterial({
    color: 0x141416,
    roughness: 0.82,
    metalness: 0.05
  });
  
  const rimMaterial = new THREE.MeshStandardMaterial({
    color: 0xdde2e6,
    roughness: 0.12,
    metalness: 0.98
  });
  
  const caliperMaterial = new THREE.MeshStandardMaterial({
    color: 0xff2244,
    roughness: 0.2,
    metalness: 0.85
  });
  
  const chromeMaterial = new THREE.MeshStandardMaterial({
    color: 0xf3f5f7,
    roughness: 0.04,
    metalness: 1.0
  });
  
  const glassMaterial = new THREE.MeshPhysicalMaterial({
    color: 0x060c12,
    transparent: true,
    opacity: 0.28,
    roughness: 0.02,
    metalness: 0.15,
    transmission: 0.9,
    ior: 1.52,
    thickness: 0.1,
    side: THREE.DoubleSide
  });

  const headlightMaterial = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: 0xffffff,
    emissiveIntensity: 4.5
  });

  const taillightMaterial = new THREE.MeshStandardMaterial({
    color: 0xff1100,
    emissive: 0xff1100,
    emissiveIntensity: 3.5
  });

  const darkInteriorMaterial = new THREE.MeshStandardMaterial({
    color: 0x111215,
    roughness: 0.75,
    metalness: 0.05
  });

  const accentInteriorMaterial = new THREE.MeshStandardMaterial({
    color: colorHex,
    roughness: 0.45,
    metalness: 0.2
  });

  // Main paint physical material
  const paintMaterial = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(colorHex),
    roughness: colorSpec?.roughness ?? 0.08,
    metalness: colorSpec?.metalness ?? 0.92,
    clearcoat: colorSpec?.clearcoat ?? 1.0,
    clearcoatRoughness: colorSpec?.clearcoatRoughness ?? 0.04
  });

  // Helper to build wheels
  function createWheel(isLeft, radius = 0.4, width = 0.25) {
    const wheelGroup = new THREE.Group();
    
    // Tire
    const tireGeo = new THREE.CylinderGeometry(radius, radius, width, 24);
    tireGeo.rotateZ(Math.PI / 2); // align side-to-side
    const tire = new THREE.Mesh(tireGeo, tireMaterial);
    tire.castShadow = true;
    tire.receiveShadow = true;
    wheelGroup.add(tire);
    
    // Rim core
    const rimGeo = new THREE.CylinderGeometry(radius * 0.78, radius * 0.78, width * 1.02, 16);
    rimGeo.rotateZ(Math.PI / 2);
    const rim = new THREE.Mesh(rimGeo, rimMaterial);
    rim.castShadow = true;
    wheelGroup.add(rim);

    // Spokes
    const spokeCount = 6;
    for (let i = 0; i < spokeCount; i++) {
      const angle = (i / spokeCount) * Math.PI * 2;
      const spokeGeo = new THREE.BoxGeometry(width * 1.03, radius * 0.72, radius * 0.08);
      const spoke = new THREE.Mesh(spokeGeo, rimMaterial);
      spoke.position.y = Math.sin(angle) * (radius * 0.36);
      spoke.position.z = Math.cos(angle) * (radius * 0.36);
      spoke.rotation.x = angle;
      wheelGroup.add(spoke);
    }
    
    return { wheelGroup };
  }

  // ----------------------------------------------------
  // CAR MODEL BUILDER DECISION BRANCHES
  // ----------------------------------------------------
  
  if (carId === "veloce-gts") {
    // 1. SPORTS CAR - Low, aggressive, spoiler
    // Chassis/Base body
    const baseGeo = new THREE.BoxGeometry(1.8, 0.2, 4.4);
    const base = new THREE.Mesh(baseGeo, paintMaterial);
    base.position.y = 0.25;
    base.castShadow = true;
    base.receiveShadow = true;
    carGroup.add(base);
    bodyMeshes.push(base);

    // Hood / Front Nose (slanted)
    const noseGeo = new THREE.BoxGeometry(1.78, 0.2, 1.4);
    const nose = new THREE.Mesh(noseGeo, paintMaterial);
    nose.position.set(0, 0.35, 1.5);
    nose.rotation.x = -0.08;
    nose.castShadow = true;
    carGroup.add(nose);
    bodyMeshes.push(nose);

    // Front spoiler splitter
    const splitterGeo = new THREE.BoxGeometry(1.9, 0.06, 0.4);
    const splitter = new THREE.Mesh(splitterGeo, darkInteriorMaterial);
    splitter.position.set(0, 0.15, 2.2);
    splitter.castShadow = true;
    carGroup.add(splitter);

    // Headlights
    const leftLight = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.08, 0.15), headlightMaterial);
    leftLight.position.set(0.65, 0.42, 2.1);
    leftLight.rotation.y = -0.2;
    const rightLight = leftLight.clone();
    rightLight.position.x = -0.65;
    rightLight.rotation.y = 0.2;
    carGroup.add(leftLight, rightLight);

    // Taillights (continuous light bar)
    const tailBar = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.05, 0.05), taillightMaterial);
    tailBar.position.set(0, 0.5, -2.18);
    carGroup.add(tailBar);

    // Cabin Canopy (Glass + Pillars)
    const cabinGeo = new THREE.SphereGeometry(0.85, 16, 16);
    cabinGeo.scale(1.0, 0.6, 2.0);
    const cabin = new THREE.Mesh(cabinGeo, glassMaterial);
    cabin.position.set(0, 0.6, -0.2);
    cabin.castShadow = true;
    carGroup.add(cabin);

    // Sports Rear Spoiler
    const wingSupportL = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.35, 0.2), chromeMaterial);
    wingSupportL.position.set(0.7, 0.62, -1.9);
    wingSupportL.rotation.x = -0.2;
    const wingSupportR = wingSupportL.clone();
    wingSupportR.position.x = -0.7;
    carGroup.add(wingSupportL, wingSupportR);

    const wingGeo = new THREE.BoxGeometry(1.95, 0.04, 0.4);
    const wing = new THREE.Mesh(wingGeo, paintMaterial);
    wing.position.set(0, 0.8, -1.95);
    wing.rotation.x = 0.08;
    wing.castShadow = true;
    carGroup.add(wing);
    bodyMeshes.push(wing);

    // Side Panels / Fenders
    const fenderLGeo = new THREE.BoxGeometry(0.1, 0.5, 3.2);
    const fenderL = new THREE.Mesh(fenderLGeo, paintMaterial);
    fenderL.position.set(0.88, 0.4, 0);
    fenderL.castShadow = true;
    carGroup.add(fenderL);
    bodyMeshes.push(fenderL);

    const fenderR = fenderL.clone();
    fenderR.position.x = -0.88;
    carGroup.add(fenderR);
    bodyMeshes.push(fenderR);

    // Dual tailpipes
    const exhaustGeo = new THREE.CylinderGeometry(0.06, 0.06, 0.35, 12);
    exhaustGeo.rotateX(Math.PI / 2);
    const pipeL = new THREE.Mesh(exhaustGeo, chromeMaterial);
    pipeL.position.set(0.6, 0.16, -2.18);
    const pipeR = pipeL.clone();
    pipeR.position.x = -0.6;
    carGroup.add(pipeL, pipeR);

    // Flame Core emission glow
    const flameGeo = new THREE.CylinderGeometry(0.045, 0.045, 0.05, 8);
    flameGeo.rotateX(Math.PI / 2);
    const flameMat = new THREE.MeshBasicMaterial({ color: 0xff4500 });
    const flameL = new THREE.Mesh(flameGeo, flameMat);
    flameL.position.set(0.6, 0.16, -2.22);
    const flameR = flameL.clone();
    flameR.position.x = -0.6;
    carGroup.add(flameL, flameR);

  } else if (carId === "aether-x") {
    // 2. EV - Clean, curved canopy, lightbars, no grille
    const mainBodyGeo = new THREE.BoxGeometry(1.82, 0.65, 4.3);
    const mainBody = new THREE.Mesh(mainBodyGeo, paintMaterial);
    mainBody.position.y = 0.5;
    mainBody.castShadow = true;
    mainBody.receiveShadow = true;
    carGroup.add(mainBody);
    bodyMeshes.push(mainBody);

    // Panoramic cabin canopy extending to front
    const cabinGeo = new THREE.BoxGeometry(1.6, 0.6, 2.6);
    const cabin = new THREE.Mesh(cabinGeo, glassMaterial);
    cabin.position.set(0, 1.0, 0.1);
    cabin.castShadow = true;
    carGroup.add(cabin);

    // Illuminated Lightbars (Cyan LED strips)
    const frontLed = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.04, 0.05), new THREE.MeshStandardMaterial({
      color: 0x00f3ff,
      emissive: 0x00f3ff,
      emissiveIntensity: 4.5
    }));
    frontLed.position.set(0, 0.55, 2.16);
    carGroup.add(frontLed);

    const rearLed = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.04, 0.05), new THREE.MeshStandardMaterial({
      color: 0x00e5ff,
      emissive: 0x00e5ff,
      emissiveIntensity: 3.5
    }));
    rearLed.position.set(0, 0.65, -2.16);
    carGroup.add(rearLed);

  } else if (carId === "titan-v") {
    // 3. LUXURY SUV - Bulky, large chrome grille, high roof
    const chassisGeo = new THREE.BoxGeometry(1.95, 0.65, 4.8);
    const chassis = new THREE.Mesh(chassisGeo, paintMaterial);
    chassis.position.y = 0.65;
    chassis.castShadow = true;
    chassis.receiveShadow = true;
    carGroup.add(chassis);
    bodyMeshes.push(chassis);

    // SUV High Cabin
    const cabinGeo = new THREE.BoxGeometry(1.8, 0.75, 2.8);
    const cabin = new THREE.Mesh(cabinGeo, paintMaterial);
    cabin.position.set(0, 1.3, -0.4);
    cabin.castShadow = true;
    carGroup.add(cabin);
    bodyMeshes.push(cabin);

    // SUV Glass panels (side and rear)
    const glassSideL = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.6, 2.4), glassMaterial);
    glassSideL.position.set(0.91, 1.3, -0.4);
    const glassSideR = glassSideL.clone();
    glassSideR.position.x = -0.91;
    
    const windshield = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.6, 0.02), glassMaterial);
    windshield.position.set(0, 1.25, 0.9);
    windshield.rotation.x = 0.5;

    carGroup.add(glassSideL, glassSideR, windshield);

    // Front Massive Chrome Grille
    const grilleGeo = new THREE.BoxGeometry(1.4, 0.5, 0.15);
    const grille = new THREE.Mesh(grilleGeo, chromeMaterial);
    grille.position.set(0, 0.7, 2.38);
    carGroup.add(grille);

    // Verticals for grill struts
    for(let i=-6; i<=6; i++) {
      if(i===0) continue;
      const strut = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.44, 0.05), new THREE.MeshStandardMaterial({color: 0xffffff, metalness: 1.0, roughness:0.02}));
      strut.position.set(i * 0.1, 0.7, 2.47);
      carGroup.add(strut);
    }

    // High headlight blocks
    const leftLight = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.22, 0.15), headlightMaterial);
    leftLight.position.set(0.8, 0.8, 2.35);
    const rightLight = leftLight.clone();
    rightLight.position.x = -0.8;
    carGroup.add(leftLight, rightLight);

    // SUV Side footstep bars
    const stepL = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.05, 3.0), chromeMaterial);
    stepL.position.set(1.0, 0.28, -0.2);
    const stepR = stepL.clone();
    stepR.position.x = -1.0;
    carGroup.add(stepL, stepR);

    // Roof rails (chrome aesthetic rails)
    const railL = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.04, 2.4), chromeMaterial);
    railL.position.set(0.85, 1.7, -0.4);
    const railR = railL.clone();
    railR.position.x = -0.85;
    carGroup.add(railL, railR);

    // Dual tailpipes
    const exhaustGeo = new THREE.CylinderGeometry(0.065, 0.065, 0.35, 12);
    exhaustGeo.rotateX(Math.PI / 2);
    const pipeL = new THREE.Mesh(exhaustGeo, chromeMaterial);
    pipeL.position.set(0.7, 0.26, -2.38);
    const pipeR = pipeL.clone();
    pipeR.position.x = -0.7;
    carGroup.add(pipeL, pipeR);

  } else {
    // 4. CHRONOS GT - Classic executive sedan (3-box sedan profile)
    // Engine Bay Box
    const engineBox = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.45, 1.6), paintMaterial);
    engineBox.position.set(0, 0.48, 1.5);
    engineBox.castShadow = true;
    carGroup.add(engineBox);
    bodyMeshes.push(engineBox);

    // Cabin Box
    const cabinBox = new THREE.Mesh(new THREE.BoxGeometry(1.76, 0.68, 2.0), paintMaterial);
    cabinBox.position.set(0, 0.98, -0.2);
    cabinBox.castShadow = true;
    carGroup.add(cabinBox);
    bodyMeshes.push(cabinBox);

    // Boot/Trunk Box
    const trunkBox = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.42, 1.1), paintMaterial);
    trunkBox.position.set(0, 0.46, -1.65);
    trunkBox.castShadow = true;
    carGroup.add(trunkBox);
    bodyMeshes.push(trunkBox);

    // Front Chrome Grille Classic
    const grille = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.35, 0.1), chromeMaterial);
    grille.position.set(0, 0.45, 2.31);
    carGroup.add(grille);

    // Chrome Bumper bars
    const bumperF = new THREE.Mesh(new THREE.BoxGeometry(1.88, 0.08, 0.12), chromeMaterial);
    bumperF.position.set(0, 0.25, 2.36);
    const bumperR = bumperF.clone();
    bumperR.position.z = -2.25;
    carGroup.add(bumperF, bumperR);

    // Round classic headlights
    const lightL = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.08, 16), headlightMaterial);
    lightL.rotation.x = Math.PI / 2;
    lightL.position.set(0.7, 0.5, 2.31);
    const lightR = lightL.clone();
    lightR.position.x = -0.7;
    carGroup.add(lightL, lightR);

    // Red taillights classic dots
    const tailL = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.12, 0.05), taillightMaterial);
    tailL.position.set(0.7, 0.5, -2.21);
    const tailR = tailL.clone();
    tailR.position.x = -0.7;
    carGroup.add(tailL, tailR);

    // Dual tailpipes
    const exhaustGeo = new THREE.CylinderGeometry(0.05, 0.05, 0.35, 12);
    exhaustGeo.rotateX(Math.PI / 2);
    const pipeL = new THREE.Mesh(exhaustGeo, chromeMaterial);
    pipeL.position.set(0.55, 0.22, -2.18);
    const pipeR = pipeL.clone();
    pipeR.position.x = -0.55;
    carGroup.add(pipeL, pipeR);
  }

  // ----------------------------------------------------
  // INTERIOR CABIN (Polished design)
  // ----------------------------------------------------
  const cabinRoot = new THREE.Group();
  cabinRoot.name = "cabin-root";
  
  // Dashboard Console
  const dashGeo = new THREE.BoxGeometry(1.6, 0.25, 0.4);
  const dashboard = new THREE.Mesh(dashGeo, darkInteriorMaterial);
  dashboard.position.set(0, 0.72, 0.6);
  cabinRoot.add(dashboard);

  // Glowing center screen / Navigation HUD
  const centerScreenGeo = new THREE.BoxGeometry(0.25, 0.18, 0.02);
  const centerScreenMat = new THREE.MeshBasicMaterial({ color: 0x00d2ff }); // bright cyan visual screen
  const centerScreen = new THREE.Mesh(centerScreenGeo, centerScreenMat);
  centerScreen.position.set(0, 0.74, 0.79);
  cabinRoot.add(centerScreen);

  // Speedometer cluster behind steering wheel
  const gaugeGeo = new THREE.BoxGeometry(0.32, 0.1, 0.02);
  const gaugeMat = new THREE.MeshBasicMaterial({ color: 0x00ff88 }); // glowing electric green gauge
  const gaugeScreen = new THREE.Mesh(gaugeGeo, gaugeMat);
  gaugeScreen.position.set(0.38, 0.76, 0.78);
  cabinRoot.add(gaugeScreen);

  // Steering Wheel Assembly
  const steeringGroup = new THREE.Group();
  steeringGroup.position.set(0.38, 0.74, 0.52);
  steeringGroup.rotation.x = -0.35;
  
  const wheelRingGeo = new THREE.TorusGeometry(0.14, 0.018, 8, 24);
  const wheelRing = new THREE.Mesh(wheelRingGeo, darkInteriorMaterial);
  steeringGroup.add(wheelRing);

  // Metallic steering hub & spokes
  const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.25, 0.02), chromeMaterial);
  steeringGroup.add(spoke);
  
  const wheelHubGeo = new THREE.CylinderGeometry(0.04, 0.04, 0.04, 12);
  wheelHubGeo.rotateX(Math.PI / 2);
  const wheelHub = new THREE.Mesh(wheelHubGeo, chromeMaterial);
  steeringGroup.add(wheelHub);

  cabinRoot.add(steeringGroup);

  // Seats (Driver and Passenger)
  const createSeat = (posX) => {
    const seatGroup = new THREE.Group();
    seatGroup.position.set(posX, 0.35, -0.15);
    
    // Bottom cushion
    const cushion = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.12, 0.55), darkInteriorMaterial);
    cushion.castShadow = true;
    seatGroup.add(cushion);

    // Backrest
    const backrest = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.75, 0.12), darkInteriorMaterial);
    backrest.position.set(0, 0.38, -0.22);
    backrest.rotation.x = -0.15;
    backrest.castShadow = true;
    seatGroup.add(backrest);

    // Seat insert highlight color
    const insert = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.58, 0.04), accentInteriorMaterial);
    insert.position.set(0, 0.36, -0.15);
    insert.rotation.x = -0.15;
    seatGroup.add(insert);
    interiorMeshes.push(insert);

    // Headrest
    const headrest = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.18, 0.1), darkInteriorMaterial);
    headrest.position.set(0, 0.82, -0.28);
    headrest.castShadow = true;
    seatGroup.add(headrest);

    return seatGroup;
  };

  const driverSeat = createSeat(0.38);
  const passengerSeat = createSeat(-0.38);
  cabinRoot.add(driverSeat, passengerSeat);
  
  carGroup.add(cabinRoot);

  // ----------------------------------------------------
  // DOORS WITH HINGES (For open/close animations)
  // ----------------------------------------------------
  const leftDoorHinge = new THREE.Group();
  leftDoorHinge.name = "left-door-hinge";
  leftDoorHinge.position.set(0.9, 0.45, 0.5); // Pivot location
  
  const leftDoorBodyGeo = new THREE.BoxGeometry(0.06, 0.58, 1.25);
  const leftDoorBody = new THREE.Mesh(leftDoorBodyGeo, paintMaterial);
  leftDoorBody.position.set(0, 0, -0.6); // Center offset
  leftDoorBody.castShadow = true;
  leftDoorHinge.add(leftDoorBody);
  bodyMeshes.push(leftDoorBody);

  // Door glass
  const leftDoorGlass = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.4, 1.15), glassMaterial);
  leftDoorGlass.position.set(0, 0.46, -0.6);
  leftDoorHinge.add(leftDoorGlass);

  // Left mirror
  const leftMirror = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.08, 0.12), paintMaterial);
  leftMirror.position.set(0.12, 0.28, -0.05);
  leftMirror.rotation.y = 0.25;
  leftMirror.castShadow = true;
  leftDoorHinge.add(leftMirror);
  bodyMeshes.push(leftMirror);
  const leftMirrorGlass = new THREE.Mesh(new THREE.BoxGeometry(0.01, 0.06, 0.18), chromeMaterial);
  leftMirrorGlass.position.set(0.23, 0.28, -0.05);
  leftDoorHinge.add(leftMirrorGlass);

  carGroup.add(leftDoorHinge);

  // Right Door Hinge
  const rightDoorHinge = new THREE.Group();
  rightDoorHinge.name = "right-door-hinge";
  rightDoorHinge.position.set(-0.9, 0.45, 0.5);
  
  const rightDoorBody = new THREE.Mesh(leftDoorBodyGeo, paintMaterial);
  rightDoorBody.position.set(0, 0, -0.6);
  rightDoorBody.castShadow = true;
  rightDoorHinge.add(rightDoorBody);
  bodyMeshes.push(rightDoorBody);

  const rightDoorGlass = leftDoorGlass.clone();
  rightDoorHinge.add(rightDoorGlass);

  const rightMirror = leftMirror.clone();
  rightMirror.position.x = -0.12;
  rightMirror.rotation.y = -0.25;
  rightDoorHinge.add(rightMirror);
  bodyMeshes.push(rightMirror);
  const rightMirrorGlass = leftMirrorGlass.clone();
  rightMirrorGlass.position.x = -0.23;
  rightDoorHinge.add(rightMirrorGlass);

  carGroup.add(rightDoorHinge);

  // ----------------------------------------------------
  // HOOD & ENGINE ASSEMBLY
  // ----------------------------------------------------
  const hoodHinge = new THREE.Group();
  hoodHinge.name = "hood-hinge";
  hoodHinge.position.set(0, 0.52, 0.9); // Pivot near windshield
  
  const hoodPlateGeo = new THREE.BoxGeometry(1.68, 0.05, 1.35);
  const hoodPlate = new THREE.Mesh(hoodPlateGeo, paintMaterial);
  hoodPlate.position.set(0, 0.02, 0.65); // offset forward
  hoodPlate.castShadow = true;
  hoodHinge.add(hoodPlate);
  bodyMeshes.push(hoodPlate);
  carGroup.add(hoodHinge);

  // Engine block
  const engineRoot = new THREE.Group();
  engineRoot.name = "engine-root";
  engineRoot.position.set(0, 0.38, 1.4);
  
  const blockGeo = new THREE.BoxGeometry(0.85, 0.28, 1.0);
  const block = new THREE.Mesh(blockGeo, darkInteriorMaterial);
  engineRoot.add(block);

  const pistons = [];
  const cylinderMat = new THREE.MeshStandardMaterial({ color: 0x9098a0, metalness: 0.9, roughness: 0.1 });
  
  if (carId === "aether-x") {
    // Electric Core
    const coreGeo = new THREE.CylinderGeometry(0.24, 0.24, 0.75, 16);
    coreGeo.rotateZ(Math.PI / 2);
    const core = new THREE.Mesh(coreGeo, new THREE.MeshStandardMaterial({
      color: 0x00a8cc,
      emissive: 0x00f3ff,
      emissiveIntensity: 1.5
    }));
    core.name = "ev-core";
    engineRoot.add(core);

    const cableGeo = new THREE.TorusGeometry(0.38, 0.03, 8, 24, Math.PI);
    const cableMat = new THREE.MeshStandardMaterial({ color: 0xff5500, emissive: 0xff3300, emissiveIntensity: 1 });
    const cable = new THREE.Mesh(cableGeo, cableMat);
    cable.position.set(0, 0.15, 0);
    cable.rotation.x = Math.PI / 2;
    engineRoot.add(cable);
  } else {
    // V8 gas blocks
    const leftPistons = new THREE.Group();
    const rightPistons = new THREE.Group();
    
    for (let i = 0; i < 4; i++) {
      const zOffset = -0.35 + (i * 0.23);
      
      const leftCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.15, 12), cylinderMat);
      leftCyl.position.set(0.2, 0.15, zOffset);
      leftCyl.rotation.z = -0.4;
      leftPistons.add(leftCyl);
      pistons.push(leftCyl);

      const rightCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.15, 12), cylinderMat);
      rightCyl.position.set(-0.2, 0.15, zOffset);
      rightCyl.rotation.z = 0.4;
      rightPistons.add(rightCyl);
      pistons.push(rightCyl);
    }
    
    engineRoot.add(leftPistons, rightPistons);

    const manifoldL = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.05, 0.95), chromeMaterial);
    manifoldL.position.set(0.32, 0.22, 0);
    manifoldL.rotation.z = -0.4;
    const manifoldR = manifoldL.clone();
    manifoldR.position.x = -0.32;
    manifoldR.rotation.z = 0.4;
    engineRoot.add(manifoldL, manifoldR);
  }

  carGroup.add(engineRoot);

  // ----------------------------------------------------
  // NEON UNDERGLOW TUBE ASSEMBLIES
  // ----------------------------------------------------
  const underglowMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color(colorHex),
    transparent: true,
    opacity: 0.9
  });
  underglowMat.name = "underglow-mat";

  const glowTubeGeo = new THREE.BoxGeometry(0.04, 0.02, 2.5);
  
  // Left Underglow tube
  const underglowL = new THREE.Mesh(glowTubeGeo, underglowMat);
  underglowL.position.set(0.76, 0.08, 0);
  
  // Right Underglow tube
  const underglowR = underglowL.clone();
  underglowR.position.x = -0.76;

  carGroup.add(underglowL, underglowR);

  // ----------------------------------------------------
  // WHEELS & SUSPENSION
  // ----------------------------------------------------
  const wheelRadius = carId === "titan-v" ? 0.48 : (carId === "chronos-gt" ? 0.42 : 0.4);
  const wheelWidth = carId === "titan-v" ? 0.35 : (carId === "veloce-gts" ? 0.28 : 0.24);
  
  const trackWidth = carId === "titan-v" ? 0.95 : (carId === "veloce-gts" ? 0.88 : 0.86);
  const wheelbase = carId === "titan-v" ? 1.55 : (carId === "veloce-gts" ? 1.45 : 1.35);
  const wheelY = wheelRadius;

  const wFL = createWheel(true, wheelRadius, wheelWidth);
  wFL.wheelGroup.position.set(trackWidth, wheelY, wheelbase);
  wFL.wheelGroup.name = "wheel-fl";
  
  const wFR = createWheel(false, wheelRadius, wheelWidth);
  wFR.wheelGroup.position.set(-trackWidth, wheelY, wheelbase);
  wFR.wheelGroup.name = "wheel-fr";

  const wBL = createWheel(true, wheelRadius, wheelWidth);
  wBL.wheelGroup.position.set(trackWidth, wheelY, -wheelbase);
  wBL.wheelGroup.name = "wheel-bl";

  const wBR = createWheel(false, wheelRadius, wheelWidth);
  wBR.wheelGroup.position.set(-trackWidth, wheelY, -wheelbase);
  wBR.wheelGroup.name = "wheel-br";

  carGroup.add(wFL.wheelGroup, wFR.wheelGroup, wBL.wheelGroup, wBR.wheelGroup);

  // Calipers
  const caliperGeo = new THREE.BoxGeometry(0.08, 0.18, 0.12);
  
  const calFL = new THREE.Mesh(caliperGeo, caliperMaterial);
  calFL.position.set(trackWidth * 0.9, wheelY, wheelbase + 0.15);
  
  const calFR = new THREE.Mesh(caliperGeo, caliperMaterial);
  calFR.position.set(-trackWidth * 0.9, wheelY, wheelbase + 0.15);

  const calBL = new THREE.Mesh(caliperGeo, caliperMaterial);
  calBL.position.set(trackWidth * 0.9, wheelY, -wheelbase + 0.15);

  const calBR = new THREE.Mesh(caliperGeo, caliperMaterial);
  calBR.position.set(-trackWidth * 0.9, wheelY, -wheelbase + 0.15);
  
  carGroup.add(calFL, calFR, calBL, calBR);

  // Shadow casting setup
  carGroup.traverse((child) => {
    if (child.isMesh) {
      if (child.material !== glassMaterial && child.material !== underglowMat) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    }
  });

  // Attach variables for dynamic animation calls
  carGroup.userData = {
    bodyMeshes,
    interiorMeshes,
    pistons,
    paintMaterial,
    accentInteriorMaterial,
    underglowMaterial: underglowMat,
    wheels: [wFL.wheelGroup, wFR.wheelGroup, wBL.wheelGroup, wBR.wheelGroup],
    leftDoorHinge,
    rightDoorHinge,
    hoodHinge,
    carId
  };

  return carGroup;
}

// Runtime animation calculations in render loop
export function updateCarAnimations(carGroup, time, state) {
  if (!carGroup || !carGroup.userData) return;

  const data = carGroup.userData;

  // 1. Doors Opening lerp
  const targetLDoorRot = state.doorsOpen ? -0.85 : 0;
  data.leftDoorHinge.rotation.y += (targetLDoorRot - data.leftDoorHinge.rotation.y) * 0.12;

  const targetRDoorRot = state.doorsOpen ? 0.85 : 0;
  data.rightDoorHinge.rotation.y += (targetRDoorRot - data.rightDoorHinge.rotation.y) * 0.12;

  // 2. Hood Opening lerp
  const targetHoodRot = state.engineShowing ? -0.75 : 0;
  data.hoodHinge.rotation.x += (targetHoodRot - data.hoodHinge.rotation.x) * 0.12;

  // 3. Wheel Spin
  if (state.wheelsSpinning) {
    const spinSpeed = 0.25;
    data.wheels.forEach((wheel) => {
      wheel.children[0].rotation.x += spinSpeed; // tire
      wheel.children[1].rotation.x += spinSpeed; // rim core
      for (let i = 2; i < wheel.children.length; i++) {
        wheel.children[i].rotation.x += spinSpeed; // spokes
      }
    });
  }

  // 4. Engine pistons staggering
  if (state.engineShowing && data.pistons && data.pistons.length > 0) {
    data.pistons.forEach((piston, idx) => {
      const phase = idx * (Math.PI / 4);
      const stroke = 0.08;
      const speed = 15;
      piston.position.y = 0.15 + Math.sin(time * speed + phase) * stroke;
    });
  }

  // EV core spin
  if (state.engineShowing && data.carId === "aether-x") {
    const evCore = carGroup.getObjectByName("ev-core");
    if (evCore) {
      evCore.rotation.x += 0.08;
    }
  }
}

// Dynamic paint and underglow color updates
export function updateCarColor(carGroup, colorHex, colorSpec) {
  if (!carGroup || !carGroup.userData) return;
  const data = carGroup.userData;
  
  // Outer paint
  data.paintMaterial.color.set(colorHex);
  if (colorSpec) {
    data.paintMaterial.roughness = colorSpec.roughness ?? 0.08;
    data.paintMaterial.metalness = colorSpec.metalness ?? 0.92;
    data.paintMaterial.clearcoat = colorSpec.clearcoat ?? 1.0;
    data.paintMaterial.clearcoatRoughness = colorSpec.clearcoatRoughness ?? 0.04;
  }
  
  // Seat accents
  data.accentInteriorMaterial.color.set(colorHex);

  // Underglow neon tubes update!
  if (data.underglowMaterial) {
    data.underglowMaterial.color.set(colorHex);
  }
}
