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
  const pointerTarget = useRef({ x: 0, y: 0 });
  const isHoveredRef = useRef(false);
  const [showBubble, setShowBubble] = useState(false);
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
    // Straight front-facing camera with slight top angle to keep torso & tail visible behind head
    camera.position.set(0, 0.95, 5.1);
    camera.lookAt(0, 0.08, 0.25);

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

    // Back skull + Long Tapered Upper Snout (-X direction)
    const skullGeo = track(new THREE.SphereGeometry(0.36, 20, 16));
    skullGeo.scale(1.18, 0.88, 0.96);
    const skullMesh = new THREE.Mesh(skullGeo, steelMat);
    skullMesh.position.set(-0.26, 0.18, 0);
    headGroup.add(skullMesh);

    // Upper snout barrel tapering toward nose tip (-X), dome facing +Y
    const upperSnoutGeo = track(
      new THREE.CylinderGeometry(0.2, 0.32, 0.92, 20, 1, false, 0, Math.PI)
    );
    upperSnoutGeo.rotateZ(Math.PI / 2);
    const upperSnout = new THREE.Mesh(upperSnoutGeo, steelMat);
    upperSnout.scale.set(1, 0.9, 1.02);
    upperSnout.position.set(-0.78, 0.1, 0);
    headGroup.add(upperSnout);

    // Dark mouth ceiling plate inside upper snout
    const roofGeo = track(new THREE.PlaneGeometry(0.95, 0.56));
    const mouthRoof = new THREE.Mesh(roofGeo, darkInteriorMat);
    mouthRoof.rotation.x = Math.PI / 2;
    mouthRoof.position.set(-0.78, 0.095, 0);
    headGroup.add(mouthRoof);

    // Mustard-Yellow / Golden Textured Front Nose Tip Cap + Two Dark Oval Nostrils
    const noseCapGeo = track(
      new THREE.SphereGeometry(0.215, 20, 16, 0, Math.PI * 2, 0, Math.PI * 0.52)
    );
    noseCapGeo.rotateZ(Math.PI / 2);
    noseCapGeo.scale(1.15, 0.88, 0.98);
    const noseCap = new THREE.Mesh(noseCapGeo, noseGoldMat);
    noseCap.position.set(-1.22, 0.13, 0);
    headGroup.add(noseCap);

    const nostrilGeo = track(new THREE.SphereGeometry(0.035, 10, 10));
    for (const nz of [-0.072, 0.072]) {
      const nostril = new THREE.Mesh(nostrilGeo, holeMat);
      nostril.scale.set(0.75, 0.85, 0.9);
      nostril.position.set(-1.43, 0.18, nz);
      headGroup.add(nostril);
    }

    // Serrated Triangular Sawtooth Teeth along Upper Snout Bottom Edges (both sides + front yellow)
    const upperToothGeo = track(new THREE.ConeGeometry(0.046, 0.09, 3));
    for (let i = 0; i < 6; i++) {
      const tx = -0.44 - i * 0.165;
      const tz = 0.27 - i * 0.018;
      const isFrontTip = i >= 5;
      for (const sideZ of [-1, 1]) {
        const tooth = new THREE.Mesh(upperToothGeo, isFrontTip ? noseGoldMat : steelMat);
        tooth.position.set(tx, 0.068, sideZ * tz);
        tooth.rotation.z = Math.PI;
        tooth.rotation.y = sideZ > 0 ? Math.PI / 2 : -Math.PI / 2;
        headGroup.add(tooth);
      }
    }
    const frontCenterTooth = new THREE.Mesh(upperToothGeo, noseGoldMat);
    frontCenterTooth.position.set(-1.42, 0.068, 0);
    frontCenterTooth.rotation.z = Math.PI;
    headGroup.add(frontCenterTooth);

    // Hinged Lower Jaw (mostly closed neatly, opens occasionally to bark/pant)
    const jawPivot = new THREE.Group();
    jawPivot.position.set(-0.22, 0.08, 0);
    jawPivot.rotation.z = 0.02;
    headGroup.add(jawPivot);

    // Lower jaw half-cylinder dome facing -Y (radiusTop=front -X, radiusBottom=back +X)
    const lowerJawGeo = track(
      new THREE.CylinderGeometry(0.17, 0.28, 0.96, 20, 1, false, Math.PI, Math.PI)
    );
    lowerJawGeo.rotateZ(Math.PI / 2);
    const lowerJaw = new THREE.Mesh(lowerJawGeo, steelMat);
    lowerJaw.scale.set(1, 0.86, 0.96);
    lowerJaw.position.set(-0.56, 0, 0);
    jawPivot.add(lowerJaw);

    const jawFloorGeo = track(new THREE.PlaneGeometry(0.92, 0.48));
    const jawFloor = new THREE.Mesh(jawFloorGeo, darkInteriorMat);
    jawFloor.rotation.x = -Math.PI / 2;
    jawFloor.position.set(-0.56, -0.005, 0);
    jawPivot.add(jawFloor);

    // Lower jaw upward triangular sawteeth (offset between upper teeth to interlock neatly when closed)
    const lowerToothGeo = track(new THREE.ConeGeometry(0.044, 0.085, 3));
    for (let i = 0; i < 6; i++) {
      const tx = -0.36 - i * 0.16;
      const tz = 0.255 - i * 0.017;
      for (const sideZ of [-1, 1]) {
        const tooth = new THREE.Mesh(lowerToothGeo, steelMat);
        tooth.position.set(tx, 0.028, sideZ * tz);
        tooth.rotation.y = sideZ > 0 ? Math.PI / 2 : -Math.PI / 2;
        jawPivot.add(tooth);
      }
    }

    // Flat curved Coral-Red Mechanical Tongue (tucked inside while jaw is closed, extends when open)
    const tongueShape = new THREE.Shape();
    tongueShape.moveTo(0, 0);
    tongueShape.quadraticCurveTo(-0.32, 0.045, -0.52, -0.045);
    tongueShape.quadraticCurveTo(-0.56, -0.08, -0.47, -0.08);
    tongueShape.quadraticCurveTo(-0.24, 0.0, 0, -0.03);
    tongueShape.closePath();

    const tongueGeo = track(
      new THREE.ExtrudeGeometry(tongueShape, {
        depth: 0.18,
        bevelEnabled: true,
        bevelThickness: 0.01,
        bevelSize: 0.01,
        bevelSegments: 2,
      })
    );
    tongueGeo.translate(0, 0, -0.09);
    const tongueGroup = new THREE.Group();
    tongueGroup.position.set(-0.56, 0.01, 0);
    tongueGroup.scale.set(0.01, 0.01, 0.9);
    const tongueMesh = new THREE.Mesh(tongueGeo, tongueMat);
    tongueGroup.add(tongueMesh);
    jawPivot.add(tongueGroup);

    // 6. Forward-Tilted Honeycomb Cylinder Eyes with Red Front Bezels & Brass Cups
    const eyeBarrelGeo = track(new THREE.CylinderGeometry(0.115, 0.115, 0.16, 18));
    const eyeFrontBezelGeo = track(new THREE.TorusGeometry(0.105, 0.022, 10, 20));
    const eyeLensGeo = track(new THREE.CircleGeometry(0.096, 18));
    const eyeBackCupGeo = track(new THREE.SphereGeometry(0.115, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.5));
    const eyeGroups: THREE.Group[] = [];

    for (const ez of [-0.135, 0.135]) {
      const eyeGroup = new THREE.Group();
      eyeGroup.position.set(-0.68, 0.35, ez);
      eyeGroup.rotation.z = 0.12;
      eyeGroup.rotation.y = ez < 0 ? 0.12 : -0.12;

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
    const domeCenterX = -0.34;
    const domeCenterY = 0.35;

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
    const handleGlobalPointerMove = (e: PointerEvent) => {
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const cx = rect.left + rect.width * 0.5;
      const cy = rect.top + rect.height * 0.42;
      const nx = Math.max(-1, Math.min(1, (e.clientX - cx) / 360));
      const ny = Math.max(-1, Math.min(1, (e.clientY - cy) / 280));
      pointerTarget.current = { x: nx, y: ny };
    };
    window.addEventListener("pointermove", handleGlobalPointerMove, {
      passive: true,
    });

    // Playful animation choreography: mostly closed mouth (opens briefly to bark/pant), global gaze tracking, lightning dome
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    let rafId = 0;
    let lastLightningTick = -1;
    const startTime = performance.now();

    const animate = (now: number) => {
      const t = (now - startTime) / 1000;

      if (prefersReduced) {
        updateLightning(0.4, 0.1);
        renderer.render(scene, camera);
        return;
      }

      const entrance = Math.min(1, t / 0.7);
      const spring = 1 - Math.pow(1 - entrance, 3);
      dogRoot.scale.setScalar(0.35 + 0.65 * spring);

      // Smooth damped gaze tracking toward mouse anywhere in viewport
      smoothPointer.x += (pointerTarget.current.x - smoothPointer.x) * 0.1;
      smoothPointer.y += (pointerTarget.current.y - smoothPointer.y) * 0.1;

      const cycle = t % 7.5;
      const inHop = cycle >= 4.4 && cycle < 5.9;
      const hopPhase = inHop ? (cycle - 4.4) / 1.5 : 0;
      const hopY = inHop ? Math.abs(Math.sin(hopPhase * Math.PI * 2)) * 0.2 : 0;
      const trotBob = Math.abs(Math.sin(t * 4.0)) * 0.035;
      const excitement = inHop ? 1 : isHoveredRef.current ? 0.7 : 0.18;

      bodyGroup.position.y = hopY + trotBob;
      shadowMesh.scale.setScalar(1 - hopY * 0.85);
      shadowMat.opacity = 0.46 - hopY * 0.65;

      // Cheeky body sway while always facing front + subtle turn toward cursor
      const inWiggle = cycle >= 6.0 && cycle < 7.2;
      const wiggleOsc = inWiggle
        ? Math.sin(((cycle - 6.0) / 1.2) * Math.PI * 4) * 0.1
        : 0;
      dogRoot.rotation.y =
        FRONT_YAW +
        wiggleOsc +
        smoothPointer.x * 0.24 +
        Math.sin(t * 1.1) * 0.03;
      bodyGroup.rotation.x = Math.sin(t * 3.1) * 0.04 + wiggleOsc * 0.18;

      // Curious puppy head tilt + strong gaze tracking (yaw & pitch) toward mouse cursor
      const inTilt = cycle >= 2.2 && cycle < 3.8;
      const tiltRoll = inTilt
        ? Math.sin(((cycle - 2.2) / 1.6) * Math.PI) * 0.24
        : Math.sin(t * 1.7) * 0.04;
      headGroup.rotation.x = tiltRoll;
      headGroup.rotation.y = smoothPointer.x * 0.36;
      headGroup.rotation.z =
        -smoothPointer.y * 0.28 +
        (inHop ? Math.sin(hopPhase * Math.PI * 2) * 0.1 : 0);

      // Eyes subtly track the cursor too inside their red bezels
      for (const eye of eyeGroups) {
        const baseY = eye.position.z < 0 ? 0.12 : -0.12;
        eye.rotation.y = baseY + smoothPointer.x * 0.16;
        eye.rotation.z = 0.12 - smoothPointer.y * 0.16;
      }

      // Mouth stays neatly CLOSED most of the time (~80%), opening only occasionally during happy hop/bark
      const jawOpen = inHop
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

      // Flapping curved steel ears
      earSockets[0].rotation.z = Math.sin(t * 6.8) * 0.15 + (inHop ? 0.2 : 0);
      earSockets[1].rotation.z = Math.cos(t * 6.8) * 0.15 + (inHop ? -0.16 : 0);

      // Shark-fin tail wagging side-to-side
      const wagSpeed = isHoveredRef.current || inHop ? 15 : 9;
      tailPivot.rotation.x = Math.sin(t * wagSpeed) * 0.38;

      // Antenna bobbing slightly
      antennaGroup.rotation.z = Math.sin(t * 10) * 0.055;

      // Stepping purple accordion legs
      for (let i = 0; i < legPivots.length; i++) {
        const phase = i === 0 || i === 3 ? t * 4.0 : t * 4.0 + Math.PI;
        legPivots[i].rotation.z = inHop
          ? 0.3 * Math.sin(hopPhase * Math.PI * 2)
          : Math.sin(phase) * 0.13;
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
      window.removeEventListener("resize", handleResize);
      for (const item of disposables) item.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      className="relative flex flex-col items-start lg:items-end"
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
        className={`absolute left-[84%] top-2 z-40 flex items-center gap-1.5 whitespace-nowrap rounded-2xl border border-[#77ACA2] bg-[#F4E9CD] px-3.5 py-2 font-mono text-xs font-extrabold tracking-tight text-[#031926] shadow-[0_10px_28px_rgba(3,25,38,0.65)] transition-all duration-300 ease-expo lg:left-auto lg:right-[84%] ${
          showBubble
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
          className="absolute -left-1.5 top-1/2 h-3 w-3 -translate-y-1/2 rotate-45 border-b border-l border-[#77ACA2] bg-[#F4E9CD] lg:left-auto lg:-right-1.5 lg:border-b-0 lg:border-l-0 lg:border-r lg:border-t"
        />
      </a>

      {/* Interactive 3D Goddard Robo-Dog Canvas (no bottom scroll pill) */}
      <a
        href="#sobre-mi"
        aria-label="Goddard 3D - Haz clic para bajar a explorar más del portafolio"
        className="group flex flex-col items-center focus:outline-none"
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
      </a>
    </div>
  );
}
