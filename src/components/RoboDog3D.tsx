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

/** Generate a honeycomb-dotted canvas texture for the robotic dog's iconic eyes */
function createEyeGridTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#c8efe9";
    ctx.fillRect(0, 0, 128, 128);
    ctx.fillStyle = "#5c7d78";
    const step = 12;
    for (let y = 6; y < 128; y += step) {
      const offset = Math.floor(y / step) % 2 === 0 ? 0 : step / 2;
      for (let x = 4; x < 128; x += step) {
        ctx.beginPath();
        ctx.arc((x + offset) % 128, y, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Generate subtle riveted brushed steel texture for chassis & snout */
function createRivetedMetalTexture(baseHex: string): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, 128, 128);

    // Subtle brushed streaks
    ctx.strokeStyle = "rgba(255,255,255,0.06)";
    ctx.lineWidth = 1;
    for (let y = 0; y < 128; y += 3) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(128, y);
      ctx.stroke();
    }

    // Panel seam lines
    ctx.strokeStyle = "rgba(3,25,38,0.45)";
    ctx.lineWidth = 2;
    ctx.strokeRect(2, 2, 124, 60);
    ctx.strokeRect(2, 66, 124, 60);

    // Corner rivets
    ctx.fillStyle = "rgba(244,233,205,0.45)";
    const pts = [
      [10, 10],
      [118, 10],
      [10, 54],
      [118, 54],
      [10, 74],
      [118, 74],
      [10, 118],
      [118, 118],
    ];
    for (const [rx, ry] of pts) {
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

  // Periodic sudden dialogue bubble ("¡Sigue bajando!")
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

    // First sudden popup shortly after the robo-dog enters and dances
    showTimer = setTimeout(triggerBubble, 1800);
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

    const width = container.clientWidth || 180;
    const height = container.clientHeight || 168;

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
    camera.position.set(0.35, 1.35, 5.15);
    camera.lookAt(0, 0.28, 0);

    // Lighting matching studio dark navy + champagne warm key + teal rim
    const ambient = new THREE.AmbientLight(0x9dbebb, 1.05);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xf4e9cd, 2.1);
    keyLight.position.set(3.2, 4.5, 4.2);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x77aca2, 1.85);
    rimLight.position.set(-3.8, 2.2, -2.5);
    scene.add(rimLight);

    const brainGlow = new THREE.PointLight(0x7c6cff, 2.4, 4.5);
    brainGlow.position.set(0.45, 1.15, 0.4);
    scene.add(brainGlow);

    // Track geometries, materials & textures for clean disposal
    const disposables: Array<{ dispose: () => void }> = [];
    const track = <T extends { dispose: () => void }>(item: T): T => {
      disposables.push(item);
      return item;
    };

    const eyeTex = track(createEyeGridTexture());
    const steelTex = track(createRivetedMetalTexture("#8fa3aa"));
    const snoutTex = track(createRivetedMetalTexture("#7f898f"));

    const metalBodyMat = track(
      new THREE.MeshStandardMaterial({
        map: steelTex,
        metalness: 0.72,
        roughness: 0.34,
      })
    );
    const snoutMat = track(
      new THREE.MeshStandardMaterial({
        map: snoutTex,
        metalness: 0.64,
        roughness: 0.38,
      })
    );
    const brassMat = track(
      new THREE.MeshStandardMaterial({
        color: 0xc9933b,
        metalness: 0.8,
        roughness: 0.28,
      })
    );
    const noseMat = track(
      new THREE.MeshStandardMaterial({
        color: 0xb97b3a,
        metalness: 0.35,
        roughness: 0.46,
      })
    );
    const darkJointMat = track(
      new THREE.MeshStandardMaterial({
        color: 0x262845,
        metalness: 0.55,
        roughness: 0.42,
      })
    );
    const earMat = track(
      new THREE.MeshPhysicalMaterial({
        color: 0xb8b2df,
        metalness: 0.15,
        roughness: 0.2,
        transparent: true,
        opacity: 0.78,
        side: THREE.DoubleSide,
      })
    );
    const domeGlassMat = track(
      new THREE.MeshPhysicalMaterial({
        color: 0x6f7dff,
        emissive: 0x3b2ec4,
        emissiveIntensity: 0.45,
        metalness: 0.08,
        roughness: 0.12,
        transparent: true,
        opacity: 0.52,
        depthWrite: false,
      })
    );
    const plasmaCoreMat = track(
      new THREE.MeshBasicMaterial({
        color: 0x9b8cff,
        transparent: true,
        opacity: 0.55,
      })
    );
    const eyeDiscMat = track(
      new THREE.MeshStandardMaterial({
        map: eyeTex,
        emissive: 0x9dbebb,
        emissiveMap: eyeTex,
        emissiveIntensity: 0.72,
        roughness: 0.2,
      })
    );
    const darkHoleMat = track(
      new THREE.MeshBasicMaterial({ color: 0x031926 })
    );

    // Root dog group (angled 3/4 playfully toward the viewer)
    const dogRoot = new THREE.Group();
    dogRoot.rotation.y = -0.38;
    scene.add(dogRoot);

    // Subtle hovering shadow disc
    const shadowGeo = track(new THREE.CircleGeometry(0.95, 28));
    const shadowMat = track(
      new THREE.MeshBasicMaterial({
        color: 0x010c13,
        transparent: true,
        opacity: 0.48,
      })
    );
    const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
    shadowMesh.rotation.x = -Math.PI / 2;
    shadowMesh.position.set(0, -0.78, 0);
    scene.add(shadowMesh);

    // --- BODY GROUP ---
    const bodyGroup = new THREE.Group();
    dogRoot.add(bodyGroup);

    // Boxy riveted chassis torso
    const torsoGeo = track(new THREE.BoxGeometry(1.06, 0.76, 1.24));
    const torso = new THREE.Mesh(torsoGeo, metalBodyMat);
    torso.position.set(0, 0.02, -0.18);
    bodyGroup.add(torso);

    // Brass collar neck ring
    const collarGeo = track(new THREE.CylinderGeometry(0.28, 0.3, 0.16, 18));
    const collar = new THREE.Mesh(collarGeo, brassMat);
    collar.position.set(0, 0.25, 0.42);
    collar.rotation.x = Math.PI / 2.6;
    bodyGroup.add(collar);

    // Playful wagging tail
    const tailPivot = new THREE.Group();
    tailPivot.position.set(0, 0.26, -0.8);
    bodyGroup.add(tailPivot);

    const tailStemGeo = track(new THREE.CylinderGeometry(0.03, 0.04, 0.42, 10));
    const tailStem = new THREE.Mesh(tailStemGeo, brassMat);
    tailStem.position.set(0, 0.18, -0.06);
    tailStem.rotation.x = -0.52;
    tailPivot.add(tailStem);

    const tailTipGeo = track(new THREE.SphereGeometry(0.065, 12, 12));
    const tailTip = new THREE.Mesh(
      tailTipGeo,
      track(
        new THREE.MeshStandardMaterial({
          color: 0x77aca2,
          emissive: 0x77aca2,
          emissiveIntensity: 0.75,
        })
      )
    );
    tailTip.position.set(0, 0.36, -0.17);
    tailPivot.add(tailTip);

    // 4 Stubby Articulated Legs with Brass Claw Feet
    const legOffsets: Array<[number, number, string]> = [
      [-0.32, 0.24, "fl"],
      [0.32, 0.24, "fr"],
      [-0.32, -0.54, "bl"],
      [0.32, -0.54, "br"],
    ];
    const legPivots: THREE.Group[] = [];
    const cylLegGeo = track(new THREE.CylinderGeometry(0.13, 0.14, 0.3, 14));
    const legBandGeo = track(new THREE.CylinderGeometry(0.145, 0.145, 0.06, 14));
    const pawGeo = track(new THREE.CylinderGeometry(0.14, 0.18, 0.14, 14));
    const clawGeo = track(new THREE.ConeGeometry(0.028, 0.09, 6));

    for (const [lx, lz] of legOffsets) {
      const legPivot = new THREE.Group();
      legPivot.position.set(lx, -0.32, lz);

      const upper = new THREE.Mesh(cylLegGeo, darkJointMat);
      upper.position.y = -0.15;
      legPivot.add(upper);

      const band = new THREE.Mesh(legBandGeo, brassMat);
      band.position.y = -0.04;
      legPivot.add(band);

      const paw = new THREE.Mesh(pawGeo, metalBodyMat);
      paw.position.y = -0.34;
      legPivot.add(paw);

      const pawRim = new THREE.Mesh(legBandGeo, brassMat);
      pawRim.scale.set(1.22, 0.7, 1.22);
      pawRim.position.y = -0.39;
      legPivot.add(pawRim);

      // 3 front claws
      for (const cx of [-0.07, 0, 0.07]) {
        const claw = new THREE.Mesh(clawGeo, noseMat);
        claw.position.set(cx, -0.4, 0.17);
        claw.rotation.x = Math.PI / 2.2;
        legPivot.add(claw);
      }

      bodyGroup.add(legPivot);
      legPivots.push(legPivot);
    }

    // --- HEAD GROUP ---
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 0.44, 0.56);
    bodyGroup.add(headGroup);

    // Main cylindrical/egg-shaped metallic skull base
    const snoutGeo = track(new THREE.SphereGeometry(0.56, 24, 18));
    snoutGeo.scale(1.02, 0.86, 1.25);
    const snoutMesh = new THREE.Mesh(snoutGeo, snoutMat);
    snoutMesh.position.set(0, 0.12, 0.18);
    headGroup.add(snoutMesh);

    // Rounded warm-copper/brass snout tip with two dark nostrils
    const noseCapGeo = track(new THREE.SphereGeometry(0.37, 20, 16));
    noseCapGeo.scale(1.06, 0.78, 0.86);
    const noseCap = new THREE.Mesh(noseCapGeo, noseMat);
    noseCap.position.set(0, 0.04, 0.67);
    headGroup.add(noseCap);

    const nostrilGeo = track(new THREE.SphereGeometry(0.055, 10, 10));
    for (const nx of [-0.11, 0.11]) {
      const nostril = new THREE.Mesh(nostrilGeo, darkHoleMat);
      nostril.scale.set(1, 0.8, 0.6);
      nostril.position.set(nx, 0.11, 0.96);
      headGroup.add(nostril);
    }

    // Playful hinged lower jaw with metallic serrated edge
    const jawGroup = new THREE.Group();
    jawGroup.position.set(0, -0.05, 0.12);
    headGroup.add(jawGroup);

    const jawGeo = track(new THREE.SphereGeometry(0.45, 18, 12, 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.5));
    jawGeo.scale(1.0, 0.72, 1.32);
    const jawMesh = new THREE.Mesh(jawGeo, metalBodyMat);
    jawMesh.position.set(0, 0.02, 0.14);
    jawGroup.add(jawMesh);

    // Iconic serrated metallic teeth accents along snout edge
    const toothGeo = track(new THREE.ConeGeometry(0.042, 0.09, 4));
    for (let i = -2; i <= 2; i++) {
      for (const sideX of [-1, 1]) {
        const tooth = new THREE.Mesh(toothGeo, noseMat);
        tooth.position.set(sideX * (0.43 - Math.abs(i) * 0.03), -0.08, 0.28 + i * 0.14);
        tooth.rotation.x = Math.PI;
        jawGroup.add(tooth);
      }
    }

    // Translucent violet-blue Brain Dome + Inner Plasma + Moving Lightning Rays!
    const domeGeo = track(new THREE.SphereGeometry(0.45, 24, 18, 0, Math.PI * 2, 0, Math.PI * 0.58));
    const dome = new THREE.Mesh(domeGeo, domeGlassMat);
    dome.position.set(0, 0.42, 0.04);
    headGroup.add(dome);

    const plasmaGeo = track(new THREE.SphereGeometry(0.28, 16, 12));
    const plasmaCore = new THREE.Mesh(plasmaGeo, plasmaCoreMat);
    plasmaCore.position.set(0, 0.52, 0.04);
    headGroup.add(plasmaCore);

    // Brass center crest over brain dome + Antenna with 2 crossbars
    const crestGeo = track(new THREE.TorusGeometry(0.455, 0.032, 10, 28, Math.PI));
    const crest = new THREE.Mesh(crestGeo, brassMat);
    crest.rotation.y = Math.PI / 2;
    crest.position.set(0, 0.42, 0.04);
    headGroup.add(crest);

    const antennaGroup = new THREE.Group();
    antennaGroup.position.set(0, 0.87, 0.04);
    headGroup.add(antennaGroup);

    const mastGeo = track(new THREE.CylinderGeometry(0.014, 0.022, 0.34, 8));
    const mast = new THREE.Mesh(mastGeo, brassMat);
    mast.position.y = 0.17;
    antennaGroup.add(mast);

    const crossGeo = track(new THREE.CylinderGeometry(0.01, 0.01, 0.18, 6));
    const cross1 = new THREE.Mesh(crossGeo, brassMat);
    cross1.rotation.z = Math.PI / 2;
    cross1.position.y = 0.22;
    antennaGroup.add(cross1);

    const cross2 = new THREE.Mesh(crossGeo, brassMat);
    cross2.scale.set(1, 0.72, 1);
    cross2.rotation.z = Math.PI / 2;
    cross2.position.y = 0.14;
    antennaGroup.add(cross2);

    const antTipGeo = track(new THREE.SphereGeometry(0.036, 10, 10));
    const antTipMat = track(
      new THREE.MeshStandardMaterial({
        color: 0xf4e9cd,
        emissive: 0x77aca2,
        emissiveIntensity: 1.3,
      })
    );
    const antTip = new THREE.Mesh(antTipGeo, antTipMat);
    antTip.position.y = 0.35;
    antennaGroup.add(antTip);

    // Electric Lightning Bolts crackling inside the head dome!
    const boltsGroup = new THREE.Group();
    boltsGroup.position.set(0, 0.55, 0.04);
    headGroup.add(boltsGroup);

    const SEGMENTS = 7;
    const boltSpecs: BoltSpec[] = [];
    const boltMats = [
      track(new THREE.LineBasicMaterial({ color: 0xe6f8ff, transparent: true, opacity: 0.95 })),
      track(new THREE.LineBasicMaterial({ color: 0x77aca2, transparent: true, opacity: 0.9 })),
      track(new THREE.LineBasicMaterial({ color: 0xf4e9cd, transparent: true, opacity: 0.85 })),
      track(new THREE.LineBasicMaterial({ color: 0xa78bfa, transparent: true, opacity: 0.9 })),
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
        angle: (b * Math.PI) / 2 + 0.4,
        elev: 0.2 + (b % 2) * 0.35,
      });
    }

    const updateLightning = (time: number, excitement: number) => {
      for (let b = 0; b < boltSpecs.length; b++) {
        const spec = boltSpecs[b];
        const a1 = spec.angle + time * (1.8 + b * 0.45);
        const a2 = a1 + Math.PI * 0.82 + Math.sin(time * 5 + b) * 0.45;
        const r = 0.36;

        for (let i = 0; i < SEGMENTS; i++) {
          const t = i / (SEGMENTS - 1);
          const ang = a1 + (a2 - a1) * t;
          const arcY = Math.sin(t * Math.PI) * (0.24 + spec.elev * 0.22) - 0.05;
          const jitter =
            i === 0 || i === SEGMENTS - 1
              ? 0
              : (0.045 + excitement * 0.03) *
                Math.sin(time * 38 + i * 7.3 + b * 3.1);
          const j2 =
            i === 0 || i === SEGMENTS - 1
              ? 0
              : (0.04 + excitement * 0.025) *
                Math.cos(time * 31 + i * 5.7 + b * 2.4);

          spec.positions[i * 3] = Math.cos(ang) * r * (0.55 + 0.45 * Math.sin(t * Math.PI)) + jitter;
          spec.positions[i * 3 + 1] = arcY + j2;
          spec.positions[i * 3 + 2] = Math.sin(ang) * r * (0.55 + 0.45 * Math.sin(t * Math.PI)) + jitter * 0.7;
        }
        spec.line.geometry.attributes.position.needsUpdate = true;
      }
      brainGlow.intensity = 2.0 + Math.sin(time * 24) * 0.55 + excitement * 1.1;
      plasmaCoreMat.opacity = 0.45 + Math.sin(time * 16) * 0.14 + excitement * 0.2;
    };

    // Big Iconic Honeycomb Round Eyes + Brass Rims
    const eyeRimGeo = track(new THREE.CylinderGeometry(0.175, 0.185, 0.14, 20));
    const eyeDiscGeo = track(new THREE.CircleGeometry(0.15, 20));
    const eyeGroups: THREE.Group[] = [];

    for (const ex of [-0.24, 0.24]) {
      const eyeGroup = new THREE.Group();
      eyeGroup.position.set(ex, 0.44, 0.44);
      eyeGroup.rotation.y = ex < 0 ? -0.14 : 0.14;

      const rim = new THREE.Mesh(eyeRimGeo, brassMat);
      rim.rotation.x = Math.PI / 2;
      eyeGroup.add(rim);

      const disc = new THREE.Mesh(eyeDiscGeo, eyeDiscMat);
      disc.position.z = 0.072;
      eyeGroup.add(disc);

      headGroup.add(eyeGroup);
      eyeGroups.push(eyeGroup);
    }

    // Translucent Upward Flared Robotic Ears
    const earShape = new THREE.Shape();
    earShape.moveTo(-0.08, 0);
    earShape.lineTo(0.08, 0);
    earShape.lineTo(0.17, 0.48);
    earShape.lineTo(-0.15, 0.45);
    earShape.closePath();

    const earGeo = track(
      new THREE.ExtrudeGeometry(earShape, {
        depth: 0.035,
        bevelEnabled: true,
        bevelThickness: 0.01,
        bevelSize: 0.01,
        bevelSegments: 2,
      })
    );

    const earLeft = new THREE.Group();
    earLeft.position.set(-0.42, 0.54, -0.04);
    earLeft.rotation.z = 0.34;
    earLeft.rotation.y = 0.2;
    const earLeftMesh = new THREE.Mesh(earGeo, earMat);
    earLeft.add(earLeftMesh);
    headGroup.add(earLeft);

    const earRight = new THREE.Group();
    earRight.position.set(0.42, 0.54, -0.04);
    earRight.rotation.z = -0.34;
    earRight.rotation.y = -0.2;
    const earRightMesh = new THREE.Mesh(earGeo, earMat);
    earRight.add(earRightMesh);
    headGroup.add(earRight);

    // Animation loop: playful hops, head tilts, ear wiggles, tail wag, bark chomp & crackling lightning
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

      // Entrance pop-in spring over first 0.7s
      const entrance = Math.min(1, t / 0.7);
      const spring = 1 - Math.pow(1 - entrance, 3);
      dogRoot.scale.setScalar(0.35 + 0.65 * spring);

      // 7-second playful comedic cycle:
      // 0..2.2s playful trot, 2.2..4.0s curious head-tilt, 4.0..5.4s happy hop + "arf arf!" chomp, 5.4..7.0s cheeky wiggle
      const cycle = t % 7.0;
      const inHop = cycle >= 4.0 && cycle < 5.3;
      const hopPhase = inHop ? (cycle - 4.0) / 1.3 : 0;
      const hopY = inHop ? Math.abs(Math.sin(hopPhase * Math.PI * 2)) * 0.24 : 0;
      const trotBob = Math.abs(Math.sin(t * 4.2)) * 0.045;
      const excitement = inHop ? 1 : isHoveredRef.current ? 0.65 : 0.15;

      bodyGroup.position.y = hopY + trotBob;
      shadowMesh.scale.setScalar(1 - hopY * 0.9);
      shadowMat.opacity = 0.48 - hopY * 0.7;

      // Cheeky body sway & playful spin wiggle around 5.4..6.6s
      const inWiggle = cycle >= 5.4 && cycle < 6.7;
      const wiggleOsc = inWiggle
        ? Math.sin(((cycle - 5.4) / 1.3) * Math.PI * 4) * 0.26
        : 0;
      dogRoot.rotation.y =
        -0.38 +
        wiggleOsc +
        pointerTarget.current.x * 0.28 +
        Math.sin(t * 1.1) * 0.08;
      bodyGroup.rotation.z = Math.sin(t * 3.1) * 0.045 + wiggleOsc * 0.25;

      // Curious puppy head tilt + interactive pointer follow
      const inTilt = cycle >= 2.1 && cycle < 3.9;
      const tiltAngle = inTilt
        ? Math.sin(((cycle - 2.1) / 1.8) * Math.PI) * 0.34
        : Math.sin(t * 1.8) * 0.08;
      headGroup.rotation.z = tiltAngle;
      headGroup.rotation.y = pointerTarget.current.x * 0.32 + Math.sin(t * 1.4) * 0.08;
      headGroup.rotation.x =
        pointerTarget.current.y * 0.16 - (inHop ? Math.sin(hopPhase * Math.PI * 2) * 0.14 : 0);

      // Happy jaw chomp ("arf arf!") during hop
      const barkOpen = inHop
        ? Math.max(0, Math.sin(hopPhase * Math.PI * 4)) * 0.42
        : 0.05 + Math.max(0, Math.sin(t * 2.5)) * 0.07;
      jawGroup.rotation.x = barkOpen;

      // Flapping asymmetric ears
      earLeft.rotation.z = 0.34 + Math.sin(t * 7.2) * 0.14 + (inHop ? 0.18 : 0);
      earRight.rotation.z = -0.34 - Math.cos(t * 7.2) * 0.14 - (inHop ? 0.18 : 0);

      // Fast happy tail wag
      const wagSpeed = isHoveredRef.current || inHop ? 16 : 10;
      tailPivot.rotation.z = Math.sin(t * wagSpeed) * 0.45;
      tailPivot.rotation.x = Math.cos(t * wagSpeed * 0.5) * 0.15;

      // Antenna twitch
      antennaGroup.rotation.z = Math.sin(t * 11) * 0.08 + tiltAngle * 0.25;

      // Stepping little legs
      for (let i = 0; i < legPivots.length; i++) {
        const phase = i === 0 || i === 3 ? t * 4.2 : t * 4.2 + Math.PI;
        legPivots[i].rotation.x = inHop
          ? -0.35 * Math.sin(hopPhase * Math.PI * 2)
          : Math.sin(phase) * 0.14;
      }

      // Playful blink / eye flash every ~3.4s
      const blinkWave = t % 3.6;
      const blinkScale = blinkWave > 3.45 ? 0.16 : 1;
      for (const eye of eyeGroups) {
        eye.scale.y = blinkScale;
      }

      // Update crackling lightning inside glass dome (~30Hz crisp electric feel)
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
      const w = container.clientWidth || 180;
      const h = container.clientHeight || 168;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(rafId);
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
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        pointerTarget.current = {
          x: ((e.clientX - rect.left) / rect.width) * 2 - 1,
          y: ((e.clientY - rect.top) / rect.height) * 2 - 1,
        };
      }}
      onMouseLeave={() => {
        isHoveredRef.current = false;
        pointerTarget.current = { x: 0, y: 0 };
      }}
    >
      {/* Sudden pop-up comic dialogue bubble */}
      <a
        href="#sobre-mi"
        aria-live="polite"
        aria-label="Sigue bajando para explorar más del portafolio"
        className={`absolute left-[82%] top-2 z-40 flex items-center gap-1.5 whitespace-nowrap rounded-2xl border border-[#77ACA2] bg-[#F4E9CD] px-3.5 py-2 font-mono text-xs font-extrabold tracking-tight text-[#031926] shadow-[0_10px_28px_rgba(3,25,38,0.65)] transition-all duration-300 ease-expo lg:left-auto lg:right-[78%] ${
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
        {/* Bubble speech pointer */}
        <span
          aria-hidden="true"
          className="absolute -left-1.5 top-1/2 h-3 w-3 -translate-y-1/2 rotate-45 border-b border-l border-[#77ACA2] bg-[#F4E9CD] lg:left-auto lg:-right-1.5 lg:border-b-0 lg:border-l-0 lg:border-r lg:border-t"
        />
      </a>

      {/* Interactive 3D Robo-Dog Canvas + Scroll Pill */}
      <a
        href="#sobre-mi"
        aria-label="Bajar para explorar más del portafolio"
        className="group flex flex-col items-center focus:outline-none"
      >
        <div className="relative h-28 w-36 transition-transform duration-300 ease-expo group-hover:scale-105 lg:h-36 lg:w-44 xl:h-40 xl:w-48">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-4 rounded-full bg-[radial-gradient(circle,rgba(119,172,162,0.22),rgba(70,129,137,0.08)_55%,transparent_75%)] blur-md"
          />
          {webglReady ? (
            <div ref={mountRef} className="relative h-full w-full" />
          ) : (
            <div className="flex h-full w-full items-center justify-center font-mono text-xs text-[#77ACA2]">
              3D
            </div>
          )}
        </div>

        <span className="-mt-2 inline-flex items-center gap-2 rounded-full border border-[#77ACA2]/45 bg-[#031926]/85 px-3.5 py-1.5 font-mono text-[11px] font-semibold tracking-wider text-[#F4E9CD] shadow-[0_0_24px_rgba(119,172,162,0.2)] backdrop-blur-md transition-all duration-300 ease-expo group-hover:border-[#F4E9CD] group-hover:text-[#9DBEBB]">
          <span>Baja para ver más</span>
          <span className="flex flex-col -space-y-2 text-[#77ACA2]">
            <ChevronDown
              className="scroll-chevron-1 h-3.5 w-3.5"
              aria-hidden="true"
            />
            <ChevronDown
              className="scroll-chevron-2 h-3.5 w-3.5"
              aria-hidden="true"
            />
          </span>
        </span>
      </a>
    </div>
  );
}
