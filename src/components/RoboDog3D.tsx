"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { ChevronDown } from "lucide-react";

interface BoltSpec {
  line: THREE.Line;
  positions: Float32Array;
  angle: number;
  elev: number;
}

/** White hexagonal honeycomb eye grid texture */
function createEyeGridTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#f4f7f8";
    ctx.fillRect(0, 0, 128, 128);
    ctx.fillStyle = "#62737c";
    const step = 12;
    for (let y = 6; y < 128; y += step) {
      const offset = Math.floor(y / step) % 2 === 0 ? 0 : step / 2;
      for (let x = 4; x < 128; x += step) {
        ctx.beginPath();
        ctx.arc((x + offset) % 128, y, 2.7, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Riveted brushed steel-grey or golden-brass plate texture matching Goddard */
function createRivetedPlateTexture(
  baseHex: string,
  seamAlpha = 0.42
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, 128, 128);

    // Subtle brushed streaks
    ctx.strokeStyle = "rgba(255,255,255,0.08)";
    ctx.lineWidth = 1;
    for (let y = 0; y < 128; y += 3) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(128, y);
      ctx.stroke();
    }

    // Panel grid seams
    ctx.strokeStyle = `rgba(18, 28, 36, ${seamAlpha})`;
    ctx.lineWidth = 2;
    ctx.strokeRect(2, 2, 124, 60);
    ctx.strokeRect(2, 66, 124, 60);
    ctx.beginPath();
    ctx.moveTo(64, 2);
    ctx.lineTo(64, 126);
    ctx.stroke();

    // Raised panel rivets
    ctx.fillStyle = "rgba(244, 238, 224, 0.55)";
    const rivetPts = [
      [10, 10],
      [56, 10],
      [72, 10],
      [118, 10],
      [10, 54],
      [56, 54],
      [72, 54],
      [118, 54],
      [10, 74],
      [56, 74],
      [72, 74],
      [118, 74],
      [10, 118],
      [56, 118],
      [72, 118],
      [118, 118],
    ];
    for (const [rx, ry] of rivetPts) {
      ctx.beginPath();
      ctx.arc(rx, ry, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function RoboDog3D() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const flyContainerRef = useRef<HTMLDivElement | null>(null);
  const pointerTarget = useRef({ x: 0, y: 0 });
  const isHoveredRef = useRef(false);
  const flightStartRef = useRef<number | null>(null);
  const [showBubble, setShowBubble] = useState(false);
  const [isFlying, setIsFlying] = useState(false);
  const [webglReady, setWebglReady] = useState(true);

  // Periodic sudden pop-up comic dialogue bubble ("¡Sigue bajando!")
  useEffect(() => {
    let showTimer: ReturnType<typeof setTimeout> | null = null;
    let cycleTimer: ReturnType<typeof setInterval> | null = null;
    let hideTimer: ReturnType<typeof setTimeout> | null = null;

    const triggerBubble = () => {
      setShowBubble(true);
      if (hideTimer) clearTimeout(hideTimer);
      hideTimer = setTimeout(() => {
        if (!isHoveredRef.current) {
          setShowBubble(false);
        }
      }, 3600);
    };

    showTimer = setTimeout(triggerBubble, 1600);
    cycleTimer = setInterval(triggerBubble, 7200);

    return () => {
      if (showTimer) clearTimeout(showTimer);
      if (hideTimer) clearTimeout(hideTimer);
      if (cycleTimer) clearInterval(cycleTimer);
    };
  }, []);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 224;
    const height = container.clientHeight || 160;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      const frame = requestAnimationFrame(() => setWebglReady(false));
      return () => cancelAnimationFrame(frame);
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 40);
    // Straight front-facing camera with slight top angle so torso & dome stay visible
    camera.position.set(0, 0.78, 4.55);
    camera.lookAt(0, 0.06, 0.12);

    const ambient = new THREE.AmbientLight(0xb8ccd2, 1.2);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xf4e9cd, 2.2);
    keyLight.position.set(1.6, 4.4, 4.8);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x77aca2, 1.65);
    rimLight.position.set(-2.5, 2.4, -2.5);
    scene.add(rimLight);

    const brainGlow = new THREE.PointLight(0x9b7cff, 2.2, 4.0);
    brainGlow.position.set(0, 0.95, 0.95);
    scene.add(brainGlow);

    const jetGlow = new THREE.PointLight(0x2b95ff, 0, 5.2);
    jetGlow.position.set(0.45, -0.55, 0);
    scene.add(jetGlow);

    const disposables: Array<{ dispose: () => void }> = [];
    const track = <T extends { dispose: () => void }>(item: T): T => {
      disposables.push(item);
      return item;
    };

    const eyeTex = track(createEyeGridTexture());
    const steelTex = track(createRivetedPlateTexture("#8899a6", 0.44));
    const mustardNoseTex = track(createRivetedPlateTexture("#c89f3c", 0.25));

    const steelMat = track(
      new THREE.MeshStandardMaterial({
        map: steelTex,
        metalness: 0.62,
        roughness: 0.36,
      })
    );
    const noseGoldMat = track(
      new THREE.MeshStandardMaterial({
        map: mustardNoseTex,
        metalness: 0.5,
        roughness: 0.42,
      })
    );
    const brassMat = track(
      new THREE.MeshStandardMaterial({
        color: 0xd09a36,
        metalness: 0.78,
        roughness: 0.28,
      })
    );
    const redBezelMat = track(
      new THREE.MeshStandardMaterial({
        color: 0xb92b27,
        metalness: 0.35,
        roughness: 0.42,
      })
    );
    const accordionPurpleMat = track(
      new THREE.MeshStandardMaterial({
        color: 0x3f2d68,
        metalness: 0.28,
        roughness: 0.48,
      })
    );
    const darkInteriorMat = track(
      new THREE.MeshStandardMaterial({
        color: 0x161b22,
        metalness: 0.2,
        roughness: 0.85,
      })
    );
    const tongueMat = track(
      new THREE.MeshStandardMaterial({
        color: 0xd9615b,
        metalness: 0.08,
        roughness: 0.45,
        side: THREE.DoubleSide,
      })
    );
    const domeGlassMat = track(
      new THREE.MeshPhysicalMaterial({
        color: 0x7a8ca0,
        metalness: 0.08,
        roughness: 0.14,
        transparent: true,
        opacity: 0.42,
        depthWrite: false,
      })
    );
    const brainBulbMat = track(
      new THREE.MeshStandardMaterial({
        color: 0x7b6fe6,
        emissive: 0x5c4ce0,
        emissiveIntensity: 0.65,
        roughness: 0.3,
      })
    );
    const eyeDiscMat = track(
      new THREE.MeshStandardMaterial({
        map: eyeTex,
        emissive: 0xffffff,
        emissiveMap: eyeTex,
        emissiveIntensity: 0.45,
        roughness: 0.2,
      })
    );
    const holeMat = track(new THREE.MeshBasicMaterial({ color: 0x050b10 }));

    // Goddard always facing straight forward toward viewer (-X rotated +90deg -> +Z)
    const FRONT_YAW = Math.PI / 2;
    const dogRoot = new THREE.Group();
    dogRoot.rotation.y = FRONT_YAW;
    scene.add(dogRoot);

    // Ground shadow aligned along forward +Z axis
    const shadowGeo = track(new THREE.CircleGeometry(1.05, 28));
    shadowGeo.scale(0.88, 1.45, 1);
    const shadowMat = track(
      new THREE.MeshBasicMaterial({
        color: 0x010a10,
        transparent: true,
        opacity: 0.46,
      })
    );
    const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
    shadowMesh.rotation.x = -Math.PI / 2;
    shadowMesh.position.set(0, -0.82, 0.15);
    scene.add(shadowMesh);

    const bodyGroup = new THREE.Group();
    dogRoot.add(bodyGroup);

    // 1. Rectangular Steel Box Torso (centered behind neck)
    const torsoGeo = track(new THREE.BoxGeometry(1.36, 0.72, 0.86));
    const torsoMesh = new THREE.Mesh(torsoGeo, steelMat);
    torsoMesh.position.set(0.55, 0.04, 0);
    bodyGroup.add(torsoMesh);

    // Side seam rivets trim frame on torso
    const collarGeo = track(new THREE.CylinderGeometry(0.22, 0.22, 0.08, 20));
    const torsoCollar = new THREE.Mesh(collarGeo, brassMat);
    torsoCollar.rotation.z = Math.PI / 2;
    torsoCollar.position.set(-0.14, 0.08, 0);
    bodyGroup.add(torsoCollar);

    // 2. Curved Shark-Fin Tail on top-back of torso
    const tailPivot = new THREE.Group();
    tailPivot.position.set(1.06, 0.4, 0);
    bodyGroup.add(tailPivot);

    const tailCollarGeo = track(new THREE.CylinderGeometry(0.11, 0.13, 0.07, 16));
    const tailCollar = new THREE.Mesh(tailCollarGeo, brassMat);
    tailPivot.add(tailCollar);

    const tailShape = new THREE.Shape();
    tailShape.moveTo(-0.07, 0);
    tailShape.quadraticCurveTo(0.06, 0.22, 0.02, 0.46);
    tailShape.quadraticCurveTo(0.15, 0.26, 0.09, 0);
    tailShape.closePath();
    const tailFinGeo = track(
      new THREE.ExtrudeGeometry(tailShape, {
        depth: 0.04,
        bevelEnabled: true,
        bevelThickness: 0.01,
        bevelSize: 0.01,
      })
    );
    tailFinGeo.translate(0, 0, -0.02);
    const tailFin = new THREE.Mesh(tailFinGeo, steelMat);
    tailFin.position.y = 0.02;
    tailPivot.add(tailFin);

    // 3. Horizontal Ribbed Purple Accordion Neck
    const neckGroup = new THREE.Group();
    neckGroup.position.set(-0.34, 0.08, 0);
    bodyGroup.add(neckGroup);

    const neckCoreGeo = track(new THREE.CylinderGeometry(0.11, 0.11, 0.44, 14));
    const neckCore = new THREE.Mesh(neckCoreGeo, accordionPurpleMat);
    neckCore.rotation.z = Math.PI / 2;
    neckGroup.add(neckCore);

    const neckRibGeo = track(new THREE.TorusGeometry(0.135, 0.04, 10, 18));
    for (const nx of [-0.11, 0, 0.11]) {
      const rib = new THREE.Mesh(neckRibGeo, accordionPurpleMat);
      rib.rotation.y = Math.PI / 2;
      rib.position.x = nx;
      neckGroup.add(rib);
    }

    // 4. Four Stout Ribbed Purple Accordion Legs + Brass-Trimmed Claw Feet
    const legOffsets: Array<[number, number]> = [
      [0.08, 0.27],
      [0.08, -0.27],
      [1.02, 0.27],
      [1.02, -0.27],
    ];
    const legPivots: THREE.Group[] = [];
    const legShaftGeo = track(new THREE.CylinderGeometry(0.09, 0.09, 0.42, 12));
    const legRibGeo = track(new THREE.TorusGeometry(0.115, 0.036, 10, 18));
    const footConeGeo = track(new THREE.CylinderGeometry(0.11, 0.18, 0.14, 16));
    const footRingTopGeo = track(new THREE.CylinderGeometry(0.12, 0.125, 0.04, 16));
    const footRingBotGeo = track(new THREE.CylinderGeometry(0.175, 0.185, 0.038, 16));
    const clawGeo = track(new THREE.ConeGeometry(0.03, 0.1, 6));

    for (const [lx, lz] of legOffsets) {
      const legPivot = new THREE.Group();
      legPivot.position.set(lx, -0.3, lz);

      const shaft = new THREE.Mesh(legShaftGeo, accordionPurpleMat);
      shaft.position.y = -0.21;
      legPivot.add(shaft);

      for (const ry of [-0.07, -0.17, -0.27, -0.37]) {
        const rib = new THREE.Mesh(legRibGeo, accordionPurpleMat);
        rib.rotation.x = Math.PI / 2;
        rib.position.y = ry;
        legPivot.add(rib);
      }

      const footCone = new THREE.Mesh(footConeGeo, steelMat);
      footCone.position.y = -0.45;
      legPivot.add(footCone);

      const topBrass = new THREE.Mesh(footRingTopGeo, brassMat);
      topBrass.position.y = -0.4;
      legPivot.add(topBrass);

      const botBrass = new THREE.Mesh(footRingBotGeo, brassMat);
      botBrass.position.y = -0.51;
      legPivot.add(botBrass);

      // 3 front claws pointing -X (forward)
      for (const cz of [-0.08, 0, 0.08]) {
        const claw = new THREE.Mesh(clawGeo, steelMat);
        claw.position.set(-0.18, -0.51, cz);
        claw.rotation.z = Math.PI / 2.2;
        legPivot.add(claw);
      }

      bodyGroup.add(legPivot);
      legPivots.push(legPivot);
    }

    // 4b. Deployable Twin-Side Blue & Red Jet Thrusters + Blue/Red Rocket Flames
    interface ThrusterSpec {
      group: THREE.Group;
      baseX: number;
      sideSign: number;
      flameOuter: THREE.Mesh;
      flameInner: THREE.Mesh;
    }
    const thrusters: ThrusterSpec[] = [];
    const podBarrelGeo = track(new THREE.CylinderGeometry(0.105, 0.125, 0.24, 16));
    const podNozzleGeo = track(new THREE.CylinderGeometry(0.085, 0.135, 0.14, 16));
    const flameOuterGeo = track(new THREE.ConeGeometry(0.115, 0.62, 14));
    flameOuterGeo.rotateX(Math.PI);
    flameOuterGeo.translate(0, -0.31, 0);
    const flameInnerGeo = track(new THREE.ConeGeometry(0.065, 0.42, 12));
    flameInnerGeo.rotateX(Math.PI);
    flameInnerGeo.translate(0, -0.21, 0);

    const thrusterBlueMat = track(
      new THREE.MeshStandardMaterial({
        color: 0x1d70ff,
        metalness: 0.68,
        roughness: 0.24,
        emissive: 0x0b3599,
        emissiveIntensity: 0.35,
      })
    );
    const thrusterRedMat = track(
      new THREE.MeshStandardMaterial({
        color: 0xef233c,
        metalness: 0.55,
        roughness: 0.28,
        emissive: 0x6f0b19,
        emissiveIntensity: 0.35,
      })
    );

    const flameOuterMat = track(
      new THREE.MeshBasicMaterial({
        color: 0xff2244,
        transparent: true,
        opacity: 0,
        depthWrite: false,
      })
    );
    const flameInnerMat = track(
      new THREE.MeshBasicMaterial({
        color: 0x1de2ff,
        transparent: true,
        opacity: 0,
        depthWrite: false,
      })
    );

    const thrusterCoords: Array<[number, number]> = [
      [0.16, 1],
      [0.16, -1],
      [0.9, 1],
      [0.9, -1],
    ];
    for (const [tx, sideSign] of thrusterCoords) {
      const tGroup = new THREE.Group();
      tGroup.position.set(tx, -0.2, sideSign * 0.34);
      // Positive Z rotation swings -Y flame tips toward +X (behind Goddard's tail)
      tGroup.rotation.z = 0.92;
      tGroup.rotation.x = sideSign * 0.12;
      tGroup.scale.setScalar(0.001);

      const podBarrel = new THREE.Mesh(podBarrelGeo, thrusterBlueMat);
      tGroup.add(podBarrel);

      const podCollar = new THREE.Mesh(
        track(new THREE.CylinderGeometry(0.118, 0.118, 0.045, 16)),
        thrusterRedMat
      );
      podCollar.position.y = 0.04;
      tGroup.add(podCollar);

      const nozzle = new THREE.Mesh(podNozzleGeo, thrusterRedMat);
      nozzle.position.y = -0.15;
      tGroup.add(nozzle);

      const flameOuter = new THREE.Mesh(flameOuterGeo, flameOuterMat);
      flameOuter.position.y = -0.2;
      tGroup.add(flameOuter);

      const flameInner = new THREE.Mesh(flameInnerGeo, flameInnerMat);
      flameInner.position.y = -0.19;
      tGroup.add(flameInner);

      bodyGroup.add(tGroup);
      thrusters.push({
        group: tGroup,
        baseX: tx,
        sideSign,
        flameOuter,
        flameInner,
      });
    }

    // 5. OVERSIZED GODDARD HEAD GROUP (facing -X)
    const headGroup = new THREE.Group();
    headGroup.position.set(-0.56, 0.1, 0);
    bodyGroup.add(headGroup);

    const headCollar = new THREE.Mesh(collarGeo, brassMat);
    headCollar.scale.set(0.9, 0.9, 0.9);
    headCollar.rotation.z = Math.PI / 2;
    headCollar.position.set(0.03, 0.0, 0);
    headGroup.add(headCollar);

    // Side hexagonal brass jaw-hinge bolts
    const boltWasherGeo = track(new THREE.CylinderGeometry(0.09, 0.09, 0.025, 16));
    const hexBoltGeo = track(new THREE.CylinderGeometry(0.06, 0.06, 0.045, 6));
    for (const sz of [-0.36, 0.36]) {
      const washer = new THREE.Mesh(boltWasherGeo, steelMat);
      washer.rotation.x = Math.PI / 2;
      washer.position.set(-0.18, 0.02, sz);
      headGroup.add(washer);

      const hex = new THREE.Mesh(hexBoltGeo, brassMat);
      hex.rotation.x = Math.PI / 2;
      hex.position.set(-0.18, 0.02, sz + Math.sign(sz) * 0.02);
      headGroup.add(hex);
    }

    // Back skull + Short, Broad, Blunt-Fronted Beveled Muzzle (-X forward)
    const skullGeo = track(new THREE.BoxGeometry(0.46, 0.42, 0.68));
    const skullMesh = new THREE.Mesh(skullGeo, steelMat);
    skullMesh.position.set(-0.22, 0.18, 0);
    headGroup.add(skullMesh);

    // Helper: broad U-shaped beveled chassis plate extruded vertically for boxy-dog snout (not a round tube)
    const makeBroadJawGeo = (
      startX: number,
      flatEndX: number,
      tipEndX: number,
      backHalfZ: number,
      frontHalfZ: number,
      depthY: number,
      bevel = 0.045
    ) => {
      const shape = new THREE.Shape();
      shape.moveTo(startX, -backHalfZ);
      shape.lineTo(flatEndX, -frontHalfZ);
      shape.quadraticCurveTo(tipEndX, 0, flatEndX, frontHalfZ);
      shape.lineTo(startX, backHalfZ);
      shape.closePath();

      const geo = new THREE.ExtrudeGeometry(shape, {
        depth: depthY,
        bevelEnabled: true,
        bevelThickness: bevel,
        bevelSize: bevel * 0.78,
        bevelSegments: 2,
      });
      // Rotate from XY plane onto XZ plane (+Z extrusion -> -Y/+Y height)
      geo.rotateX(Math.PI / 2);
      return geo;
    };

    // Upper snout plate: broad, relatively short, flattened sides & arched beveled top
    const upperSnoutGeo = track(makeBroadJawGeo(-0.22, -0.78, -0.92, 0.33, 0.26, 0.2, 0.05));
    const upperSnout = new THREE.Mesh(upperSnoutGeo, steelMat);
    upperSnout.position.set(0, 0.33, 0);
    headGroup.add(upperSnout);

    // Dark mouth ceiling plate inside upper snout
    const roofGeo = track(new THREE.PlaneGeometry(0.68, 0.5));
    const mouthRoof = new THREE.Mesh(roofGeo, darkInteriorMat);
    mouthRoof.rotation.x = Math.PI / 2;
    mouthRoof.position.set(-0.56, 0.082, 0);
    headGroup.add(mouthRoof);

    // Mustard-Yellow / Golden Textured Broad Blunt Nose Cap + Two Dark Oval Nostrils
    const nosePlateGeo = track(makeBroadJawGeo(-0.71, -0.82, -0.96, 0.275, 0.245, 0.19, 0.052));
    const noseCap = new THREE.Mesh(nosePlateGeo, noseGoldMat);
    noseCap.position.set(0, 0.325, 0);
    headGroup.add(noseCap);

    const nostrilGeo = track(new THREE.SphereGeometry(0.036, 10, 10));
    for (const nz of [-0.09, 0.09]) {
      const nostril = new THREE.Mesh(nostrilGeo, holeMat);
      nostril.scale.set(0.6, 0.85, 1.0);
      nostril.position.set(-0.925, 0.22, nz);
      headGroup.add(nostril);
    }

    // Serrated Triangular Sawtooth Teeth along Upper Snout Broad Sides & Front
    const upperToothGeo = track(new THREE.ConeGeometry(0.044, 0.082, 3));
    for (let i = 0; i < 4; i++) {
      const tx = -0.34 - i * 0.155;
      const tz = 0.31 - i * 0.018;
      const isFrontTip = i >= 3;
      for (const sideZ of [-1, 1]) {
        const tooth = new THREE.Mesh(upperToothGeo, isFrontTip ? noseGoldMat : steelMat);
        tooth.position.set(tx, 0.06, sideZ * tz);
        tooth.rotation.z = Math.PI;
        tooth.rotation.y = sideZ > 0 ? Math.PI / 2 : -Math.PI / 2;
        headGroup.add(tooth);
      }
    }
    for (const fz of [-0.12, 0, 0.12]) {
      const frontTooth = new THREE.Mesh(upperToothGeo, noseGoldMat);
      frontTooth.position.set(fz === 0 ? -0.925 : -0.9, 0.06, fz);
      frontTooth.rotation.z = Math.PI;
      headGroup.add(frontTooth);
    }

    // Hinged Lower Jaw (same broad U-profile, stays closed ~80% of the time)
    const jawPivot = new THREE.Group();
    jawPivot.position.set(-0.2, 0.075, 0);
    jawPivot.rotation.z = 0.015;
    headGroup.add(jawPivot);

    const lowerJawGeo = track(makeBroadJawGeo(0, -0.56, -0.68, 0.3, 0.23, 0.13, 0.04));
    const lowerJaw = new THREE.Mesh(lowerJawGeo, steelMat);
    lowerJaw.position.set(0, -0.02, 0);
    jawPivot.add(lowerJaw);

    const jawFloorGeo = track(new THREE.PlaneGeometry(0.62, 0.44));
    const jawFloor = new THREE.Mesh(jawFloorGeo, darkInteriorMat);
    jawFloor.rotation.x = -Math.PI / 2;
    jawFloor.position.set(-0.34, 0.02, 0);
    jawPivot.add(jawFloor);

    // Lower jaw upward triangular sawteeth (offset between upper teeth)
    const lowerToothGeo = track(new THREE.ConeGeometry(0.042, 0.078, 3));
    for (let i = 0; i < 4; i++) {
      const tx = -0.22 - i * 0.15;
      const tz = 0.285 - i * 0.016;
      for (const sideZ of [-1, 1]) {
        const tooth = new THREE.Mesh(lowerToothGeo, steelMat);
        tooth.position.set(tx, 0.032, sideZ * tz);
        tooth.rotation.y = sideZ > 0 ? Math.PI / 2 : -Math.PI / 2;
        jawPivot.add(tooth);
      }
    }

    // Flat curved Coral-Red Mechanical Tongue (tucked inside while jaw is closed, extends briefly when open)
    const tongueShape = new THREE.Shape();
    tongueShape.moveTo(0, 0);
    tongueShape.quadraticCurveTo(-0.24, 0.04, -0.4, -0.04);
    tongueShape.quadraticCurveTo(-0.44, -0.075, -0.36, -0.075);
    tongueShape.quadraticCurveTo(-0.18, 0.0, 0, -0.028);
    tongueShape.closePath();

    const tongueGeo = track(
      new THREE.ExtrudeGeometry(tongueShape, {
        depth: 0.2,
        bevelEnabled: true,
        bevelThickness: 0.01,
        bevelSize: 0.01,
        bevelSegments: 2,
      })
    );
    tongueGeo.translate(0, 0, -0.1);
    const tongueGroup = new THREE.Group();
    tongueGroup.position.set(-0.36, 0.02, 0);
    tongueGroup.scale.set(0.01, 0.01, 0.95);
    const tongueMesh = new THREE.Mesh(tongueGeo, tongueMat);
    tongueGroup.add(tongueMesh);
    jawPivot.add(tongueGroup);

    // 6. Forward-Tilted Honeycomb Cylinder Eyes with Red Front Bezels & Brass Cups (set closer over mid-bridge)
    const eyeBarrelGeo = track(new THREE.CylinderGeometry(0.115, 0.115, 0.16, 18));
    const eyeFrontBezelGeo = track(new THREE.TorusGeometry(0.105, 0.022, 10, 20));
    const eyeLensGeo = track(new THREE.CircleGeometry(0.096, 18));
    const eyeBackCupGeo = track(new THREE.SphereGeometry(0.115, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.5));
    const eyeGroups: THREE.Group[] = [];

    for (const ez of [-0.155, 0.155]) {
      const eyeGroup = new THREE.Group();
      eyeGroup.position.set(-0.54, 0.42, ez);
      eyeGroup.rotation.z = 0.08;
      eyeGroup.rotation.y = ez < 0 ? 0.08 : -0.08;

      const barrel = new THREE.Mesh(eyeBarrelGeo, brassMat);
      barrel.rotation.z = Math.PI / 2;
      eyeGroup.add(barrel);

      const bezel = new THREE.Mesh(eyeFrontBezelGeo, redBezelMat);
      bezel.rotation.y = Math.PI / 2;
      bezel.position.x = -0.082;
      eyeGroup.add(bezel);

      const lens = new THREE.Mesh(eyeLensGeo, eyeDiscMat);
      lens.rotation.y = -Math.PI / 2;
      lens.position.x = -0.084;
      eyeGroup.add(lens);

      const backCup = new THREE.Mesh(eyeBackCupGeo, brassMat);
      backCup.rotation.z = -Math.PI / 2;
      backCup.position.x = 0.075;
      eyeGroup.add(backCup);

      headGroup.add(eyeGroup);
      eyeGroups.push(eyeGroup);
    }

    // 7. 4-Quadrant Brass-Strapped Glass Brain Dome + Purple Core + Animated Electric Rays!
    const domeCenterX = -0.24;
    const domeCenterY = 0.39;

    const domeRingGeo = track(new THREE.TorusGeometry(0.285, 0.028, 10, 28));
    const domeRing = new THREE.Mesh(domeRingGeo, brassMat);
    domeRing.rotation.x = Math.PI / 2;
    domeRing.position.set(domeCenterX, domeCenterY, 0);
    headGroup.add(domeRing);

    const strapGeo = track(new THREE.TorusGeometry(0.288, 0.02, 8, 24, Math.PI));
    const strapLR = new THREE.Mesh(strapGeo, brassMat);
    strapLR.position.set(domeCenterX, domeCenterY, 0);
    headGroup.add(strapLR);

    const strapFB = new THREE.Mesh(strapGeo, brassMat);
    strapFB.rotation.y = Math.PI / 2;
    strapFB.position.set(domeCenterX, domeCenterY, 0);
    headGroup.add(strapFB);

    const domeGlassGeo = track(
      new THREE.SphereGeometry(0.282, 22, 16, 0, Math.PI * 2, 0, Math.PI * 0.5)
    );
    const domeGlass = new THREE.Mesh(domeGlassGeo, domeGlassMat);
    domeGlass.position.set(domeCenterX, domeCenterY, 0);
    headGroup.add(domeGlass);

    // Muted purple brain bulb inside dome
    const brainGeo = track(new THREE.SphereGeometry(0.11, 14, 12));
    const brainBulb = new THREE.Mesh(brainGeo, brainBulbMat);
    brainBulb.position.set(domeCenterX, domeCenterY + 0.09, 0);
    headGroup.add(brainBulb);

    // Animated Electric Lightning Bolts inside Brain Dome (Jimmy Neutron energy arcs!)
    const boltsGroup = new THREE.Group();
    boltsGroup.position.set(domeCenterX, domeCenterY + 0.1, 0);
    headGroup.add(boltsGroup);

    const SEGMENTS = 7;
    const boltSpecs: BoltSpec[] = [];
    const boltMats = [
      track(new THREE.LineBasicMaterial({ color: 0xf4e9cd, transparent: true, opacity: 0.95 })),
      track(new THREE.LineBasicMaterial({ color: 0xa78bfa, transparent: true, opacity: 0.95 })),
      track(new THREE.LineBasicMaterial({ color: 0x77aca2, transparent: true, opacity: 0.92 })),
      track(new THREE.LineBasicMaterial({ color: 0xf472b6, transparent: true, opacity: 0.9 })),
    ];

    for (let b = 0; b < 4; b++) {
      const positions = new Float32Array(SEGMENTS * 3);
      const lineGeo = track(new THREE.BufferGeometry());
      lineGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      const line = new THREE.Line(lineGeo, boltMats[b]);
      boltsGroup.add(line);
      boltSpecs.push({
        line,
        positions,
        angle: (b * Math.PI) / 2,
        elev: 0.15 + (b % 2) * 0.25,
      });
    }

    const updateLightning = (time: number, excitement: number) => {
      for (let b = 0; b < boltSpecs.length; b++) {
        const spec = boltSpecs[b];
        const a1 = spec.angle + time * (2.2 + b * 0.55);
        const a2 = a1 + Math.PI * 0.85 + Math.sin(time * 6 + b) * 0.4;
        const r = 0.23;

        for (let i = 0; i < SEGMENTS; i++) {
          const t = i / (SEGMENTS - 1);
          const ang = a1 + (a2 - a1) * t;
          const arcY = Math.sin(t * Math.PI) * (0.14 + spec.elev * 0.12) - 0.02;
          const jit =
            i === 0 || i === SEGMENTS - 1
              ? 0
              : (0.036 + excitement * 0.025) *
                Math.sin(time * 40 + i * 7.1 + b * 2.9);
          const jitY =
            i === 0 || i === SEGMENTS - 1
              ? 0
              : (0.032 + excitement * 0.022) *
                Math.cos(time * 34 + i * 6.2 + b * 2.1);

          spec.positions[i * 3] =
            Math.cos(ang) * r * (0.5 + 0.5 * Math.sin(t * Math.PI)) + jit;
          spec.positions[i * 3 + 1] = arcY + jitY;
          spec.positions[i * 3 + 2] =
            Math.sin(ang) * r * (0.5 + 0.5 * Math.sin(t * Math.PI)) + jit * 0.7;
        }
        spec.line.geometry.attributes.position.needsUpdate = true;
      }
      brainGlow.intensity = 1.9 + Math.sin(time * 24) * 0.65 + excitement * 1.1;
    };

    // Double-Disc Brass Antenna on Crown
    const antennaGroup = new THREE.Group();
    antennaGroup.position.set(domeCenterX, domeCenterY + 0.285, 0);
    headGroup.add(antennaGroup);

    const mastGeo = track(new THREE.CylinderGeometry(0.015, 0.022, 0.34, 10));
    const mast = new THREE.Mesh(mastGeo, brassMat);
    mast.position.y = 0.17;
    antennaGroup.add(mast);

    const discLowGeo = track(new THREE.CylinderGeometry(0.08, 0.08, 0.018, 16));
    const discLow = new THREE.Mesh(discLowGeo, brassMat);
    discLow.position.y = 0.15;
    antennaGroup.add(discLow);

    const discHighGeo = track(new THREE.CylinderGeometry(0.055, 0.055, 0.016, 16));
    const discHigh = new THREE.Mesh(discHighGeo, brassMat);
    discHigh.position.y = 0.24;
    antennaGroup.add(discHigh);

    const ballGeo = track(new THREE.SphereGeometry(0.034, 10, 10));
    const antBall = new THREE.Mesh(ballGeo, brassMat);
    antBall.position.y = 0.345;
    antennaGroup.add(antBall);

    // 8. Curved Steel-Strip Ears behind dome
    const earCurveShape = new THREE.Shape();
    earCurveShape.moveTo(-0.04, 0);
    earCurveShape.quadraticCurveTo(0.08, 0.26, -0.14, 0.44);
    earCurveShape.lineTo(-0.18, 0.39);
    earCurveShape.quadraticCurveTo(0.0, 0.23, -0.09, 0);
    earCurveShape.closePath();

    const earGeo = track(
      new THREE.ExtrudeGeometry(earCurveShape, {
        depth: 0.08,
        bevelEnabled: true,
        bevelThickness: 0.008,
        bevelSize: 0.008,
        bevelSegments: 2,
      })
    );
    earGeo.translate(0, 0, -0.04);

    const earSockets: THREE.Group[] = [];
    for (const ez of [-0.26, 0.26]) {
      const earPivot = new THREE.Group();
      earPivot.position.set(-0.08, 0.32, ez);
      earPivot.rotation.x = ez < 0 ? -0.16 : 0.16;

      const socket = new THREE.Mesh(
        track(new THREE.CylinderGeometry(0.055, 0.055, 0.06, 12)),
        brassMat
      );
      socket.rotation.x = Math.PI / 2;
      earPivot.add(socket);

      const earStrip = new THREE.Mesh(earGeo, steelMat);
      earStrip.position.y = 0.02;
      earPivot.add(earStrip);

      headGroup.add(earPivot);
      earSockets.push(earPivot);
    }

    // Track mouse anywhere on the page relative to Goddard's canvas position so his gaze follows cursor
    const smoothPointer = { x: 0, y: 0 };
    const updatePointerFromClient = (clientX: number, clientY: number) => {
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const cx = rect.left + rect.width * 0.5;
      const cy = rect.top + rect.height * 0.42;
      const nx = Math.max(-1, Math.min(1, (clientX - cx) / 300));
      const ny = Math.max(-1, Math.min(1, (clientY - cy) / 220));
      pointerTarget.current = { x: nx, y: ny };
    };
    const handleGlobalPointerMove = (e: PointerEvent) =>
      updatePointerFromClient(e.clientX, e.clientY);
    const handleGlobalMouseMove = (e: MouseEvent) =>
      updatePointerFromClient(e.clientX, e.clientY);

    window.addEventListener("pointermove", handleGlobalPointerMove, {
      passive: true,
    });
    window.addEventListener("mousemove", handleGlobalMouseMove, {
      passive: true,
    });

    // Playful animation choreography: mostly closed mouth (opens briefly to bark/pant), global gaze tracking, lightning dome
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    let rafId = 0;
    let lastLightningTick = -1;
    const startTime = performance.now();

    const FLIGHT_DURATION = 6.3;
    const smoothstep = (edge0: number, edge1: number, x: number) => {
      const clamped = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
      return clamped * clamped * (3 - 2 * clamped);
    };
    const lerp = (a: number, b: number, p: number) => a + (b - a) * p;

    const animate = (now: number) => {
      const t = (now - startTime) / 1000;

      if (prefersReduced) {
        updateLightning(0.4, 0.1);
        renderer.render(scene, camera);
        return;
      }

      // 5-stage rocket flight:
      // 0.00-0.55: Tuck legs, turn left, swivel thrusters backward (+Z rot)
      // 0.55-1.80: Blast off left & fade out (thrusters angled behind tail)
      // 1.80-3.55: Hidden away pause (~1.75s)
      // 3.55-5.25: Fly back high from left -> stylish nose-up retro-brake hover over landing pad
      // 5.25-6.30: Thrusters point straight down, descend vertically, drop legs & bounce land
      let flightElapsed = -1;
      if (flightStartRef.current !== null) {
        flightElapsed = (now - flightStartRef.current) / 1000;
        if (flightElapsed >= FLIGHT_DURATION) {
          flightStartRef.current = null;
          flightElapsed = -1;
          setIsFlying(false);
          if (flyContainerRef.current) {
            flyContainerRef.current.style.transform = "";
            flyContainerRef.current.style.opacity = "";
            flyContainerRef.current.style.pointerEvents = "";
          }
        }
      }

      const flyingNow = flightElapsed >= 0;
      const retract = flyingNow
        ? flightElapsed < 0.55
          ? smoothstep(0.0, 0.45, flightElapsed)
          : flightElapsed < 5.55
            ? 1
            : 1 - smoothstep(5.55, 6.02, flightElapsed)
        : 0;

      const thrusterDeploy = flyingNow
        ? flightElapsed < 0.6
          ? smoothstep(0.14, 0.5, flightElapsed)
          : flightElapsed < 5.75
            ? 1
            : 1 - smoothstep(5.75, 6.15, flightElapsed)
        : 0;

      let flameBurn = 0;
      if (flyingNow) {
        if (flightElapsed < 0.55) {
          flameBurn = smoothstep(0.3, 0.55, flightElapsed) * 0.78;
        } else if (flightElapsed < 1.8) {
          flameBurn = 1;
        } else if (flightElapsed < 3.55) {
          flameBurn = 0;
        } else if (flightElapsed < 5.25) {
          // Retro-brake flare boosts flame slightly around 4.6-5.1s
          const brakeBoost =
            flightElapsed >= 4.55 && flightElapsed <= 5.15
              ? Math.sin(((flightElapsed - 4.55) / 0.6) * Math.PI) * 0.25
              : 0;
          flameBurn = 0.95 + brakeBoost;
        } else {
          flameBurn = Math.max(0, 1 - smoothstep(5.55, 5.95, flightElapsed)) * 0.82;
        }
      }

      const inDeparture = flyingNow && flightElapsed >= 0.55 && flightElapsed < 1.8;
      const inWait = flyingNow && flightElapsed >= 1.8 && flightElapsed < 3.55;
      const inReturn = flyingNow && flightElapsed >= 3.55 && flightElapsed < 5.25;
      const inDescent = flyingNow && flightElapsed >= 5.25;
      const isAirborne = inDeparture || inWait || inReturn || (inDescent && flightElapsed < 5.85);

      let flyOpacity = 1;
      if (inDeparture) {
        flyOpacity = 1 - smoothstep(1.32, 1.76, flightElapsed);
      } else if (inWait) {
        flyOpacity = 0;
      } else if (inReturn) {
        flyOpacity = smoothstep(3.55, 4.0, flightElapsed);
      }

      let flightYawTarget = FRONT_YAW;
      let flightPitchTarget = 0;
      let thrusterTilt = 0.92; // +0.92 aims flames behind tail (+X)

      if (flyingNow) {
        if (flightElapsed < 0.55) {
          // Turn left + tilt thrusters cleanly behind tail (+0.95)
          const turnP = smoothstep(0.1, 0.52, flightElapsed);
          flightYawTarget = lerp(FRONT_YAW, 0.08, turnP);
          flightPitchTarget = 0.14 * turnP;
          thrusterTilt = 0.95;
        } else if (inDeparture) {
          flightYawTarget = 0.06;
          flightPitchTarget = 0.18; // Nose pitched forward-left as rear thrusters push
          thrusterTilt = 0.98;
        } else if (inWait) {
          flightYawTarget = Math.PI - 0.06;
          flightPitchTarget = 0.14;
          thrusterTilt = 0.95;
        } else if (inReturn) {
          if (flightElapsed < 4.55) {
            // Cruise back high from left facing right with thrusters behind tail
            flightYawTarget = Math.PI - 0.06;
            flightPitchTarget = 0.15;
            thrusterTilt = 0.92;
          } else {
            // Stylish airborne retro-brake: flare nose UP (-pitch), swivel thrusters forward-down, turn forward
            const brakeP = smoothstep(4.55, 5.15, flightElapsed);
            const settleP = smoothstep(4.95, 5.25, flightElapsed);
            flightYawTarget = lerp(Math.PI - 0.06, FRONT_YAW, brakeP);
            flightPitchTarget = lerp(-0.34, -0.08, settleP) * Math.sin(brakeP * Math.PI * 0.85 + 0.25);
            thrusterTilt = lerp(0.92, -0.52, smoothstep(4.55, 4.9, flightElapsed));
            thrusterTilt = lerp(thrusterTilt, 0.0, settleP);
          }
        } else if (inDescent) {
          // Vertical jet-hover descent: thrusters straight down (0.0) while lowering & deploying legs
          const levelP = smoothstep(5.25, 5.75, flightElapsed);
          flightYawTarget = FRONT_YAW;
          flightPitchTarget = lerp(-0.08, 0, levelP);
          thrusterTilt = 0.0;
        }
      }

      if (flyContainerRef.current && flyingNow) {
        const isWide = window.innerWidth >= 1024;
        const leftExitDist = isWide ? -860 : -360;
        const cruiseHighY = isWide ? -128 : -88;

        let fx = 0;
        let fy = 0;
        let fScale = 1;

        if (flightElapsed < 0.55) {
          fy = smoothstep(0, 0.42, flightElapsed) * 8;
        } else if (inDeparture) {
          const p = (flightElapsed - 0.55) / 1.25;
          const accel = p * p;
          fx = leftExitDist * accel;
          fy = cruiseHighY * smoothstep(0, 1, p);
          fScale = 1 - accel * 0.14;
        } else if (inWait) {
          fx = leftExitDist;
          fy = cruiseHighY;
          fScale = 0.86;
        } else if (inReturn) {
          // Return horizontally & brake smoothly right ABOVE original spot at cruiseHighY
          const u = (flightElapsed - 3.55) / 1.65;
          const decel = 1 - Math.pow(1 - Math.min(1, u), 3);
          fx = leftExitDist * (1 - decel);
          fy = cruiseHighY;
          fScale = 0.86 + decel * 0.14;
        } else if (inDescent) {
          // Descend vertically from cruiseHighY down to 0
          const d = smoothstep(5.25, 5.9, flightElapsed);
          fx = 0;
          fy = cruiseHighY * (1 - d);
          fScale = 1;
        }

        flyContainerRef.current.style.transform = `translate3d(${fx.toFixed(1)}px, ${fy.toFixed(1)}px, 0) scale(${fScale.toFixed(3)})`;
        flyContainerRef.current.style.opacity = flyOpacity.toFixed(3);
        flyContainerRef.current.style.pointerEvents = flyOpacity < 0.1 ? "none" : "";
      }

      // Slightly pull camera back during thruster burn so full flames stay framed cleanly
      camera.position.z = 4.55 + thrusterDeploy * 0.72;
      camera.updateProjectionMatrix();

      const entrance = Math.min(1, t / 0.7);
      const spring = 1 - Math.pow(1 - entrance, 3);
      dogRoot.scale.setScalar(0.35 + 0.65 * spring);

      // Responsive damped gaze tracking toward mouse anywhere in viewport
      smoothPointer.x += (pointerTarget.current.x - smoothPointer.x) * 0.18;
      smoothPointer.y += (pointerTarget.current.y - smoothPointer.y) * 0.18;

      const cycle = t % 7.5;
      const inHop = !flyingNow && cycle >= 4.4 && cycle < 5.9;
      const hopPhase = inHop ? (cycle - 4.4) / 1.5 : 0;
      const hopY = inHop ? Math.abs(Math.sin(hopPhase * Math.PI * 2)) * 0.2 : 0;
      const landingBounce =
        flyingNow && flightElapsed > 5.85
          ? Math.sin(((flightElapsed - 5.85) / 0.45) * Math.PI) * 0.14
          : 0;
      const trotBob = flyingNow
        ? Math.sin(t * 24) * 0.03 * flameBurn
        : Math.abs(Math.sin(t * 4.0)) * 0.035;
      const excitement = flyingNow ? 1 : inHop ? 1 : isHoveredRef.current ? 0.7 : 0.18;

      bodyGroup.position.y = hopY + trotBob + landingBounce + (isAirborne ? 0.14 : 0);
      const shadowVisibility = isAirborne ? 0.05 : Math.max(0.08, 1 - hopY * 0.85);
      shadowMesh.scale.setScalar(shadowVisibility);
      shadowMat.opacity = isAirborne ? 0.03 : Math.max(0.04, 0.46 - hopY * 0.65);

      // Cheeky body sway at rest, clean directional yaw + pitch during flight
      const inWiggle = !flyingNow && cycle >= 6.0 && cycle < 7.2;
      const wiggleOsc = inWiggle
        ? Math.sin(((cycle - 6.0) / 1.2) * Math.PI * 4) * 0.09
        : 0;

      dogRoot.rotation.y = flyingNow
        ? flightYawTarget
        : FRONT_YAW + wiggleOsc + smoothPointer.x * 0.22 + Math.sin(t * 1.1) * 0.025;
      bodyGroup.rotation.x = flyingNow
        ? Math.sin(t * 9) * 0.05 * flameBurn
        : Math.sin(t * 3.1) * 0.04 + wiggleOsc * 0.16;
      bodyGroup.rotation.z = flightPitchTarget;

      // Curious puppy head tilt + accurate 2D gaze tracking (+rot.y = right, +rot.z = pitch down)
      const inTilt = !flyingNow && cycle >= 2.2 && cycle < 3.8;
      const tiltRoll = inTilt
        ? Math.sin(((cycle - 2.2) / 1.6) * Math.PI) * 0.2
        : Math.sin(t * 1.7) * 0.035;
      headGroup.rotation.x = tiltRoll;
      headGroup.rotation.y = flyingNow ? 0 : smoothPointer.x * 0.44;
      headGroup.rotation.z =
        (flyingNow ? -0.14 * thrusterDeploy : smoothPointer.y * 0.34) +
        (inHop ? Math.sin(hopPhase * Math.PI * 2) * 0.09 : 0);

      // Eyes track cursor smoothly inside their red bezels
      for (const eye of eyeGroups) {
        const baseY = eye.position.z < 0 ? 0.08 : -0.08;
        eye.rotation.y = baseY + smoothPointer.x * 0.2;
        eye.rotation.z = 0.08 + smoothPointer.y * 0.18;
      }

      // Mouth stays neatly CLOSED most of the time (~80%), opens excitedly on bark/blast-off
      const jawOpen = flyingNow
        ? 0.24 + Math.abs(Math.sin(t * 14)) * 0.16 * (isAirborne ? 1 : 0.4)
        : inHop
          ? Math.abs(Math.sin(hopPhase * Math.PI * 3)) * 0.38
          : 0.015;
      jawPivot.rotation.z = jawOpen;

      // Tongue extends briefly only when mouth opens clearly, otherwise tucked safely inside
      const tongueOut = Math.max(0, (jawOpen - 0.1) / 0.28);
      tongueGroup.scale.set(
        Math.max(0.01, tongueOut),
        Math.max(0.01, tongueOut),
        0.95
      );
      tongueGroup.rotation.z = tongueOut > 0.1 ? Math.sin(t * 9) * 0.08 : 0;

      // Flapping curved steel ears (stream back during rocket flight!)
      earSockets[0].rotation.z = flyingNow
        ? 0.38 + Math.sin(t * 22) * 0.14
        : Math.sin(t * 6.8) * 0.15 + (inHop ? 0.2 : 0);
      earSockets[1].rotation.z = flyingNow
        ? 0.38 + Math.cos(t * 22) * 0.14
        : Math.cos(t * 6.8) * 0.15 + (inHop ? -0.16 : 0);

      // Shark-fin tail wagging fast like a rudder/propeller in flight
      const wagSpeed = flyingNow ? 26 : isHoveredRef.current || inHop ? 15 : 9;
      tailPivot.rotation.x = Math.sin(t * wagSpeed) * 0.38;

      // Antenna bobbing slightly
      antennaGroup.rotation.z = Math.sin(t * (flyingNow ? 20 : 10)) * 0.055;

      // Retracting / telescoping purple accordion legs ("mete sus patitas")
      for (let i = 0; i < legPivots.length; i++) {
        const phase = i === 0 || i === 3 ? t * 4.0 : t * 4.0 + Math.PI;
        const walkSwing = inHop
          ? 0.3 * Math.sin(hopPhase * Math.PI * 2)
          : Math.sin(phase) * 0.13;
        const tuckSwing = i < 2 ? -0.62 : 0.62;
        legPivots[i].position.y = -0.3 + retract * 0.24;
        legPivots[i].scale.y = 1 - retract * 0.84;
        legPivots[i].rotation.z = walkSwing * (1 - retract) + tuckSwing * retract;
      }

      // Deploy thrusters & roar animated blue-and-red rocket flames
      const flicker = 0.82 + Math.sin(t * 58) * 0.18;
      flameOuterMat.opacity = flameBurn * (0.76 + Math.sin(t * 42) * 0.18);
      flameInnerMat.opacity = flameBurn * (0.88 + Math.cos(t * 52) * 0.12);
      jetGlow.color.setHex(Math.sin(t * 34) > 0 ? 0x1e90ff : 0xff2846);
      jetGlow.intensity = flameBurn * (3.8 + flicker * 1.6);

      for (const thr of thrusters) {
        const s = 0.001 + thrusterDeploy * 0.999;
        thr.group.scale.setScalar(s);
        thr.group.position.z = thr.sideSign * (0.32 + thrusterDeploy * 0.2);
        thr.group.rotation.z = thrusterTilt;
        thr.flameOuter.scale.set(
          0.9 + flicker * 0.15,
          Math.max(0.01, flameBurn * (0.95 + flicker * 0.45)),
          0.9 + flicker * 0.15
        );
        thr.flameInner.scale.set(
          0.9 + flicker * 0.12,
          Math.max(0.01, flameBurn * (0.9 + flicker * 0.4)),
          0.9 + flicker * 0.12
        );
      }

      // Playful blink
      const blinkWave = t % 3.6;
      const blinkScale = blinkWave > 3.46 ? 0.18 : 1;
      for (const eye of eyeGroups) {
        eye.scale.y = blinkScale;
      }

      if (now - lastLightningTick > 32) {
        lastLightningTick = now;
        updateLightning(t, excitement);
      }

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 224;
      const h = container.clientHeight || 160;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handleGlobalPointerMove);
      window.removeEventListener("mousemove", handleGlobalMouseMove);
      window.removeEventListener("resize", handleResize);
      for (const item of disposables) item.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const triggerRocketFlight = () => {
    if (flightStartRef.current !== null) return;
    flightStartRef.current = performance.now();
    setIsFlying(true);
    setShowBubble(false);
  };

  return (
    <div
      className="relative flex w-fit flex-col items-center lg:items-end"
      onMouseEnter={() => {
        isHoveredRef.current = true;
        setShowBubble(true);
      }}
      onMouseLeave={() => {
        isHoveredRef.current = false;
      }}
    >
      {/* Sudden pop-up comic dialogue bubble */}
      <a
        href="#sobre-mi"
        aria-live="polite"
        aria-label="Sigue bajando para explorar más del portafolio"
        className={`absolute left-1/2 -top-7 z-40 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-2xl border border-[#77ACA2] bg-[#F4E9CD] px-3 py-1.5 font-mono text-[11px] font-extrabold tracking-tight text-[#031926] shadow-[0_10px_28px_rgba(3,25,38,0.65)] transition-all duration-300 ease-expo sm:px-3.5 sm:py-2 sm:text-xs lg:left-auto lg:right-[82%] lg:top-2 lg:translate-x-0 ${
          showBubble && !isFlying
            ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
            : "pointer-events-none translate-y-2 scale-75 opacity-0"
        }`}
      >
        <span>¡Sigue bajando!</span>
        <ChevronDown
          className="scroll-chevron-1 h-3.5 w-3.5 text-[#468189]"
          aria-hidden="true"
        />
        <span
          aria-hidden="true"
          className="absolute -bottom-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 border-b border-r border-[#77ACA2] bg-[#F4E9CD] lg:bottom-auto lg:left-auto lg:-right-1.5 lg:top-1/2 lg:-translate-x-0 lg:-translate-y-1/2 lg:border-b-0 lg:border-t"
        />
      </a>

      {/* Interactive 3D Goddard Robo-Dog (Double-click triggers jetpack flight!) */}
      <div
        ref={flyContainerRef}
        className={`relative will-change-transform ${isFlying ? "z-50" : "z-10"}`}
      >
        <button
          type="button"
          onClick={() => setShowBubble(true)}
          onDoubleClick={triggerRocketFlight}
          data-goddard-trigger="true"
          data-flying={isFlying ? "true" : "false"}
          title="Doble clic para despegar con propulsores"
          aria-label="Goddard 3D: doble clic para activar propulsores y volar"
          className="group flex cursor-pointer flex-col items-center focus:outline-none"
        >
          <div className="relative h-32 w-40 transition-transform duration-300 ease-expo group-hover:scale-105 lg:h-40 lg:w-48 xl:h-44 xl:w-52">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-4 rounded-full bg-[radial-gradient(circle,rgba(119,172,162,0.2),rgba(70,129,137,0.08)_55%,transparent_75%)] blur-md"
            />
            {webglReady ? (
              <div ref={mountRef} className="relative h-full w-full" />
            ) : (
              <div className="flex h-full w-full items-center justify-center font-mono text-xs text-[#77ACA2]">
                3D
              </div>
            )}
          </div>
        </button>
      </div>
    </div>
  );
}
