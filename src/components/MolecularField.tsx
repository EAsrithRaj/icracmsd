"use client";

import { useEffect, useRef, type CSSProperties, type RefObject } from "react";
import * as THREE from "three";

export interface MolecularFieldProps {
  className?: string;
  style?: CSSProperties;
  containerRef?: RefObject<HTMLElement | null>;
  interactive?: boolean;
}

type MoleculeLayer = "foreground" | "midground" | "background";

interface MoleculeData {
  group: THREE.Group;
  layer: MoleculeLayer;
  baseX: number;
  baseY: number;
  baseZ: number;
  driftAmpX: number;
  driftAmpY: number;
  driftAmpZ: number;
  driftFreqX: number;
  driftFreqY: number;
  driftFreqZ: number;
  driftPhaseX: number;
  driftPhaseY: number;
  driftPhaseZ: number;
  rotSpeedX: number;
  rotSpeedY: number;
  rotSpeedZ: number;
  repelOffset: THREE.Vector3;
  targetRepel: THREE.Vector3;
  burstOffset: THREE.Vector3;
  burstVelocity: THREE.Vector3;
  parallaxFactor: number;
}

interface BurstWave {
  x: number;
  y: number;
  startTime: number;
  duration: number;
  maxRadius: number;
  speed: number;
  strength: number;
}

// H2O exact physical parameters:
// Bond angle H-O-H = 104.5 degrees (1.823869 rad).
// Half angle alpha = 52.25 degrees (0.911935 rad).
// Bond length = 2.55 units (proportioned to clearly expose connecting struts).
const HALF_ANGLE = (104.5 * Math.PI) / 360; // 0.911935 rad
const BOND_LENGTH = 2.55;
const H_DIST_X = BOND_LENGTH * Math.sin(HALF_ANGLE); // ~2.016
const H_DIST_Y = BOND_LENGTH * Math.cos(HALF_ANGLE); // ~1.561
// Center of mass adjustment: Oxygen mass 16, Hydrogen mass 1
const Y_CM = (2 * H_DIST_Y) / 18; // ~0.1734

export default function MolecularField({
  className = "",
  style,
  containerRef,
  interactive = true,
}: MolecularFieldProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const mountEl = mountRef.current;
    if (!canvas || !mountEl) return undefined;

    const eventContainer = (containerRef?.current || mountEl) as HTMLElement;

    const isMobile =
      typeof window !== "undefined" &&
      (window.innerWidth < 768 || window.matchMedia("(max-width: 768px)").matches);
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Preserved overall counts: 73 on desktop, 39 on mobile
    const fgCount = isMobile ? 4 : 7;
    const midCount = isMobile ? 15 : 28;
    const bgCount = isMobile ? 20 : 38;

    // Scene setup
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0xf5f8fc, 0.005);

    const width = mountEl.clientWidth || window.innerWidth;
    const height = mountEl.clientHeight || window.innerHeight;

    const camera = new THREE.PerspectiveCamera(45, width / Math.max(height, 1), 0.1, 1000);
    camera.position.set(0, 0, 72);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: !isMobile,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
    renderer.setSize(width, height, false);

    // Lighting setup
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.95);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.25);
    keyLight.position.set(25, 35, 45);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xd5e6f8, 0.65);
    fillLight.position.set(-35, -25, 25);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xffffff, 0.4);
    rimLight.position.set(0, -30, -25);
    scene.add(rimLight);

    // Shared low-poly faceted ball-and-stick geometries (Icosahedron detail 0 = 20 bold triangular facets per atom)
    const oxygenGeo = new THREE.IcosahedronGeometry(1.02, 0);
    const hydrogenGeo = new THREE.IcosahedronGeometry(0.6, 0);
    const bondGeo = new THREE.CylinderGeometry(0.22, 0.22, BOND_LENGTH, 6);

    // Balanced depth materials:
    // 1. Foreground materials: subtle, refined presence without dominating (strictly peripheral framing)
    const fgOxygenMat = new THREE.MeshStandardMaterial({
      color: 0xbf1020,
      roughness: 0.3,
      metalness: 0.12,
      flatShading: true,
      transparent: true,
      opacity: 0.82,
    });
    const fgHydrogenMat = new THREE.MeshStandardMaterial({
      color: 0x2859a5,
      roughness: 0.3,
      metalness: 0.12,
      flatShading: true,
      transparent: true,
      opacity: 0.82,
    });
    const fgBondMat = new THREE.MeshStandardMaterial({
      color: 0x8498b5,
      roughness: 0.35,
      metalness: 0.15,
      flatShading: true,
      transparent: true,
      opacity: 0.78,
    });

    // 2. Midground materials (open/peripheral zones): clear visibility and balanced presence
    const midOxygenMat = new THREE.MeshStandardMaterial({
      color: 0xbf1020,
      roughness: 0.32,
      metalness: 0.1,
      flatShading: true,
      transparent: true,
      opacity: 0.68,
    });
    const midHydrogenMat = new THREE.MeshStandardMaterial({
      color: 0x2859a5,
      roughness: 0.32,
      metalness: 0.1,
      flatShading: true,
      transparent: true,
      opacity: 0.68,
    });
    const midBondMat = new THREE.MeshStandardMaterial({
      color: 0x8498b5,
      roughness: 0.38,
      metalness: 0.12,
      flatShading: true,
      transparent: true,
      opacity: 0.62,
    });

    // 2b. Midground materials (text & info zones): reduced visibility behind headings/countdown/summary strip
    const textMidOxygenMat = new THREE.MeshStandardMaterial({
      color: 0xbf1020,
      roughness: 0.38,
      metalness: 0.08,
      flatShading: true,
      transparent: true,
      opacity: 0.34,
    });
    const textMidHydrogenMat = new THREE.MeshStandardMaterial({
      color: 0x2859a5,
      roughness: 0.38,
      metalness: 0.08,
      flatShading: true,
      transparent: true,
      opacity: 0.34,
    });
    const textMidBondMat = new THREE.MeshStandardMaterial({
      color: 0x8498b5,
      roughness: 0.42,
      metalness: 0.1,
      flatShading: true,
      transparent: true,
      opacity: 0.3,
    });

    // 3. Background materials (open/peripheral zones): slightly increased opacity so faintest molecules remain visible
    const bgOxygenMat = new THREE.MeshStandardMaterial({
      color: 0xbf1020,
      roughness: 0.38,
      metalness: 0.08,
      flatShading: true,
      transparent: true,
      opacity: 0.56,
    });
    const bgHydrogenMat = new THREE.MeshStandardMaterial({
      color: 0x2859a5,
      roughness: 0.38,
      metalness: 0.08,
      flatShading: true,
      transparent: true,
      opacity: 0.56,
    });
    const bgBondMat = new THREE.MeshStandardMaterial({
      color: 0x8498b5,
      roughness: 0.4,
      metalness: 0.1,
      flatShading: true,
      transparent: true,
      opacity: 0.5,
    });

    // 3b. Background materials (text & info zones): soft atmospheric presence behind text
    const textBgOxygenMat = new THREE.MeshStandardMaterial({
      color: 0xbf1020,
      roughness: 0.42,
      metalness: 0.06,
      flatShading: true,
      transparent: true,
      opacity: 0.36,
    });
    const textBgHydrogenMat = new THREE.MeshStandardMaterial({
      color: 0x2859a5,
      roughness: 0.42,
      metalness: 0.06,
      flatShading: true,
      transparent: true,
      opacity: 0.36,
    });
    const textBgBondMat = new THREE.MeshStandardMaterial({
      color: 0x8498b5,
      roughness: 0.44,
      metalness: 0.08,
      flatShading: true,
      transparent: true,
      opacity: 0.32,
    });

    const molecules: MoleculeData[] = [];

    // Helper to identify regions covering heading, subtitle, countdown, and bottom information row
    const isNearImportantText = (x: number, y: number): boolean => {
      // 1. Heading, subtitle & department:
      if (Math.abs(x) < 28 && y > 3 && y < 23) return true;

      // 2. Countdown timer panel & Action buttons:
      if (Math.abs(x) < 26 && y >= -11 && y <= 3) return true;

      // 3. Bottom Information Row / Summary Strip (Dates, Venue, Publications, Mode):
      if (Math.abs(x) < 38 && y >= -29 && y <= -11) return true;

      return false;
    };

    // Helper to generate an H2O molecule group configured for its depth layer
    const createH2OMolecule = (
      scale: number,
      layer: MoleculeLayer,
      inTextZone = false,
    ): THREE.Group => {
      const group = new THREE.Group();

      let oMat = inTextZone ? textMidOxygenMat : midOxygenMat;
      let hMat = inTextZone ? textMidHydrogenMat : midHydrogenMat;
      let bMat = inTextZone ? textMidBondMat : midBondMat;

      if (layer === "foreground") {
        oMat = fgOxygenMat;
        hMat = fgHydrogenMat;
        bMat = fgBondMat;
      } else if (layer === "background") {
        oMat = inTextZone ? textBgOxygenMat : bgOxygenMat;
        hMat = inTextZone ? textBgHydrogenMat : bgHydrogenMat;
        bMat = inTextZone ? textBgBondMat : bgBondMat;
      }

      // Oxygen at center (adjusted for center of mass)
      const oxygen = new THREE.Mesh(oxygenGeo, oMat);
      oxygen.position.set(0, -Y_CM, 0);
      group.add(oxygen);

      // Hydrogen 1
      const h1 = new THREE.Mesh(hydrogenGeo, hMat);
      h1.position.set(H_DIST_X, H_DIST_Y - Y_CM, 0);
      group.add(h1);

      // Hydrogen 2
      const h2 = new THREE.Mesh(hydrogenGeo, hMat);
      h2.position.set(-H_DIST_X, H_DIST_Y - Y_CM, 0);
      group.add(h2);

      // Bond 1
      const bond1 = new THREE.Mesh(bondGeo, bMat);
      bond1.position.set(H_DIST_X / 2, (H_DIST_Y - 2 * Y_CM) / 2, 0);
      bond1.rotation.z = -HALF_ANGLE;
      group.add(bond1);

      // Bond 2
      const bond2 = new THREE.Mesh(bondGeo, bMat);
      bond2.position.set(-H_DIST_X / 2, (H_DIST_Y - 2 * Y_CM) / 2, 0);
      bond2.rotation.z = HALF_ANGLE;
      group.add(bond2);

      group.scale.setScalar(scale);
      return group;
    };

    const placedPositions: { x: number; y: number; z: number }[] = [];

    // 2D distance checker to prevent screen clustering and guarantee balanced distribution
    const isTooClose2D = (x: number, y: number, minDist: number) => {
      for (let p = 0; p < placedPositions.length; p++) {
        const pos = placedPositions[p]!;
        const dx = x - pos.x;
        const dy = y - pos.y;
        if (dx * dx + dy * dy < minDist * minDist) {
          return true;
        }
      }
      return false;
    };

    // Helper to add a molecule to the scene and list
    const registerMolecule = (
      x: number,
      y: number,
      z: number,
      scale: number,
      layer: MoleculeLayer,
      inTextZone = false,
    ) => {
      placedPositions.push({ x, y, z });
      const group = createH2OMolecule(scale, layer, inTextZone);

      group.rotation.set(
        Math.random() * Math.PI * 2,
        Math.random() * Math.PI * 2,
        Math.random() * Math.PI * 2,
      );

      group.position.set(x, y, z);
      scene.add(group);

      const isFg = layer === "foreground";
      const isBg = layer === "background";

      molecules.push({
        group,
        layer,
        baseX: x,
        baseY: y,
        baseZ: z,
        driftAmpX: isFg
          ? 0.7 + Math.random() * 0.5
          : isBg
            ? 0.5 + Math.random() * 0.4
            : 0.6 + Math.random() * 0.5,
        driftAmpY: isFg
          ? 0.7 + Math.random() * 0.5
          : isBg
            ? 0.5 + Math.random() * 0.4
            : 0.6 + Math.random() * 0.5,
        driftAmpZ: isFg ? 0.5 + Math.random() * 0.4 : 0.35 + Math.random() * 0.35,
        driftFreqX: isFg
          ? 0.08 + Math.random() * 0.06
          : isBg
            ? 0.06 + Math.random() * 0.05
            : 0.07 + Math.random() * 0.06,
        driftFreqY: isFg
          ? 0.08 + Math.random() * 0.06
          : isBg
            ? 0.06 + Math.random() * 0.05
            : 0.07 + Math.random() * 0.06,
        driftFreqZ: 0.06 + Math.random() * 0.05,
        driftPhaseX: Math.random() * Math.PI * 2,
        driftPhaseY: Math.random() * Math.PI * 2,
        driftPhaseZ: Math.random() * Math.PI * 2,
        rotSpeedX: (Math.random() - 0.5) * (isFg ? 0.0014 : isBg ? 0.001 : 0.0018),
        rotSpeedY: (Math.random() - 0.5) * (isFg ? 0.0018 : isBg ? 0.0013 : 0.002),
        rotSpeedZ: (Math.random() - 0.5) * (isFg ? 0.0014 : isBg ? 0.001 : 0.0018),
        repelOffset: new THREE.Vector3(0, 0, 0),
        targetRepel: new THREE.Vector3(0, 0, 0),
        burstOffset: new THREE.Vector3(0, 0, 0),
        burstVelocity: new THREE.Vector3(0, 0, 0),
        parallaxFactor: isFg ? 1.2 : isBg ? 0.4 : 0.8,
      });
    };

    // ─────────────────────────────────────────────────────────────
    // 1. FOREGROUND LAYER (7 desktop / 4 mobile):
    // Modest size (scale: 0.42 - 0.48), strictly framing peripheral margins.
    // Kept clear of heading, subtitle, countdown, and bottom summary row.
    // ─────────────────────────────────────────────────────────────
    const fgSectors = [
      { minX: 32, maxX: 48, minY: 15, maxY: 26, minZ: 7, maxZ: 13 }, // top-right
      { minX: 36, maxX: 52, minY: 2, maxY: 14, minZ: 6, maxZ: 12 }, // right upper flank
      { minX: 36, maxX: 52, minY: -16, maxY: -4, minZ: 7, maxZ: 13 }, // right lower flank
      { minX: -48, maxX: -32, minY: 15, maxY: 26, minZ: 7, maxZ: 13 }, // top-left
      { minX: -52, maxX: -36, minY: 2, maxY: 14, minZ: 6, maxZ: 12 }, // left upper flank
      { minX: -52, maxX: -36, minY: -16, maxY: -4, minZ: 7, maxZ: 13 }, // left lower flank
      { minX: -14, maxX: 14, minY: 24, maxY: 28, minZ: 6, maxZ: 12 }, // top margin (high above heading)
    ];

    for (let i = 0; i < fgCount; i++) {
      const sector = fgSectors[i % fgSectors.length]!;
      const x = sector.minX + Math.random() * (sector.maxX - sector.minX);
      const y = sector.minY + Math.random() * (sector.maxY - sector.minY);
      const z = sector.minZ + Math.random() * (sector.maxZ - sector.minZ);
      const scale = 0.42 + Math.random() * 0.06; // ~0.42 - 0.48 (subtle, non-dominating)
      registerMolecule(x, y, z, scale, "foreground", false);
    }

    // ─────────────────────────────────────────────────────────────
    // 2. MIDGROUND LAYER (28 desktop / 15 mobile):
    // Evenly distributed across the field. In text & info zones (heading,
    // countdown, bottom summary strip), molecules are placed deeper in Z
    // with softened opacity (0.34) and modest scale, keeping information crystal clear.
    // ─────────────────────────────────────────────────────────────
    for (let i = 0; i < midCount; i++) {
      let x = 0;
      let y = 0;
      let z = 0;
      let valid = false;
      let attempts = 0;

      while (!valid && attempts < 60) {
        attempts++;
        x = (Math.random() - 0.5) * 106; // [-53, 53]
        y = (Math.random() - 0.5) * 56; // [-28, 28]

        const inTextZone = isNearImportantText(x, y);
        if (inTextZone) {
          z = -18 + Math.random() * 6; // deeper midground [-18, -12] behind text
        } else {
          z = -12 + Math.random() * 16; // [-12, 4]
        }

        const minDist = attempts > 40 ? 4.8 : 6.0;
        if (!isTooClose2D(x, y, minDist)) {
          valid = true;
        }
      }

      const inTextZone = isNearImportantText(x, y);
      const scale = inTextZone
        ? 0.28 + Math.random() * 0.04 // ~0.28 - 0.32 in text zone
        : 0.32 + Math.random() * 0.05; // ~0.32 - 0.37 outside

      registerMolecule(x, y, z, scale, "midground", inTextZone);
    }

    // ─────────────────────────────────────────────────────────────
    // 3. BACKGROUND LAYER (38 desktop / 20 mobile):
    // Atmospheric depth with increased opacity (0.56/0.50) so faintest molecules
    // remain visible and clearly structured as H2O.
    // ─────────────────────────────────────────────────────────────
    for (let i = 0; i < bgCount; i++) {
      let x = 0;
      let y = 0;
      let z = 0;
      let valid = false;
      let attempts = 0;

      while (!valid && attempts < 60) {
        attempts++;
        x = (Math.random() - 0.5) * 114; // [-57, 57]
        y = (Math.random() - 0.5) * 62; // [-31, 31]

        const inTextZone = isNearImportantText(x, y);
        if (inTextZone) {
          z = -36 + Math.random() * 14; // [-36, -22]
        } else {
          z = -34 + Math.random() * 18; // [-34, -16]
        }

        const minDist = attempts > 40 ? 3.6 : 4.4;
        if (!isTooClose2D(x, y, minDist)) {
          valid = true;
        }
      }

      const inTextZone = isNearImportantText(x, y);
      const scale = inTextZone
        ? 0.23 + Math.random() * 0.04 // ~0.23 - 0.27 in text zone
        : 0.26 + Math.random() * 0.05; // ~0.26 - 0.31 outside

      registerMolecule(x, y, z, scale, "background", inTextZone);
    }

    // Cursor interaction state
    let targetMouseX = 0;
    let targetMouseY = 0;
    let smoothMouseX = 0;
    let smoothMouseY = 0;
    let isHovering = false;
    const bursts: BurstWave[] = [];

    const handlePointerMove = (e: PointerEvent) => {
      if (!interactive) return;
      const rect = eventContainer.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      targetMouseX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      targetMouseY = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      isHovering = true;
    };

    const handlePointerLeave = () => {
      targetMouseX = 0;
      targetMouseY = 0;
      isHovering = false;
    };

    const handleClick = (e: MouseEvent) => {
      if (!interactive) return;
      const rect = eventContainer.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const cx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const cy = -(((e.clientY - rect.top) / rect.height) * 2 - 1);

      bursts.push({
        x: cx,
        y: cy,
        startTime: performance.now(),
        duration: 1400,
        maxRadius: 1.8,
        speed: 0.0015,
        strength: 7.5,
      });

      if (bursts.length > 5) bursts.shift();
    };

    eventContainer.addEventListener("pointermove", handlePointerMove, { passive: true });
    eventContainer.addEventListener("pointerleave", handlePointerLeave, { passive: true });
    eventContainer.addEventListener("click", handleClick, { passive: true });

    // Resize handler
    const handleResize = () => {
      const curWidth = mountEl.clientWidth || window.innerWidth;
      const curHeight = mountEl.clientHeight || window.innerHeight;
      if (curWidth === 0 || curHeight === 0) return;
      camera.aspect = curWidth / curHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(curWidth, curHeight, false);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(mountEl);

    // Viewport intersection observer to pause rendering when scrolled out of view
    let isVisible = true;
    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 },
    );
    intersectionObserver.observe(mountEl);

    // Reusable math objects for frame loop
    const tempProj = new THREE.Vector3();
    let animId = 0;
    const startTime = performance.now();

    const renderFrame = () => {
      animId = requestAnimationFrame(renderFrame);
      if (!isVisible) return;

      const now = performance.now();
      const elapsed = (now - startTime) * 0.001; // seconds

      // Smooth mouse lerp
      smoothMouseX += (targetMouseX - smoothMouseX) * 0.05;
      smoothMouseY += (targetMouseY - smoothMouseY) * 0.05;

      // Parallax camera movement
      if (!prefersReducedMotion) {
        camera.position.x = smoothMouseX * 2.8;
        camera.position.y = smoothMouseY * 2.0;
        camera.lookAt(0, 0, 0);
      }

      const aspect = camera.aspect || 1;

      // Clean expired burst waves
      for (let b = bursts.length - 1; b >= 0; b--) {
        const burst = bursts[b]!;
        if (now - burst.startTime > burst.duration) {
          bursts.splice(b, 1);
        }
      }

      // Animate each molecule with depth-aware physics
      for (let i = 0; i < molecules.length; i++) {
        const m = molecules[i]!;

        if (!prefersReducedMotion) {
          // 1. Organic, slow, continuous 3D drift
          const dx = Math.sin(elapsed * m.driftFreqX + m.driftPhaseX) * m.driftAmpX;
          const dy = Math.cos(elapsed * m.driftFreqY + m.driftPhaseY) * m.driftAmpY;
          const dz = Math.sin(elapsed * m.driftFreqZ + m.driftPhaseZ) * m.driftAmpZ;

          // 2. Gentle independent 3D rotation
          m.group.rotation.x += m.rotSpeedX;
          m.group.rotation.y += m.rotSpeedY;
          m.group.rotation.z += m.rotSpeedZ;

          // 3. Cursor repulsion
          if (interactive && isHovering && m.layer !== "background") {
            tempProj.set(m.baseX + dx, m.baseY + dy, m.baseZ + dz).project(camera);
            const ndcX = tempProj.x;
            const ndcY = tempProj.y;

            const diffX = (ndcX - smoothMouseX) * aspect;
            const diffY = ndcY - smoothMouseY;
            const dist = Math.sqrt(diffX * diffX + diffY * diffY);

            const repelRadius = m.layer === "foreground" ? 0.34 : 0.28;
            if (dist < repelRadius && dist > 0.001) {
              const normDist = dist / repelRadius;
              const force = (1 - normDist) * (1 - normDist) * 4.4;
              const dirX = diffX / dist;
              const dirY = diffY / dist;

              const layerWeight = m.layer === "foreground" ? 0.48 : 0.38;
              m.targetRepel.x += dirX * force * layerWeight;
              m.targetRepel.y += dirY * force * layerWeight;
              m.targetRepel.z -= force * 0.24;
            }
          }

          // 4. Click burst impulse wave
          for (let b = 0; b < bursts.length; b++) {
            const burst = bursts[b]!;
            const age = now - burst.startTime;
            const waveRadius = age * burst.speed;

            tempProj.set(m.baseX + dx, m.baseY + dy, m.baseZ + dz).project(camera);
            const diffX = (tempProj.x - burst.x) * aspect;
            const diffY = tempProj.y - burst.y;
            const distToClick = Math.sqrt(diffX * diffX + diffY * diffY);

            const delta = Math.abs(distToClick - waveRadius);
            const waveWidth = 0.3;
            if (delta < waveWidth && distToClick > 0.001) {
              const waveFade = Math.max(0, 1 - waveRadius / burst.maxRadius);
              const shape = Math.cos((delta / waveWidth) * (Math.PI / 2));
              const intensity = shape * waveFade * burst.strength * 0.04 * m.parallaxFactor;
              const dirX = diffX / distToClick;
              const dirY = diffY / distToClick;

              m.burstVelocity.x += dirX * intensity;
              m.burstVelocity.y += dirY * intensity;
              m.burstVelocity.z += (Math.random() - 0.5) * intensity * 0.4;
            }
          }

          // Smooth spring recovery
          m.repelOffset.lerp(m.targetRepel, 0.08);
          m.targetRepel.multiplyScalar(0.91);

          m.burstOffset.add(m.burstVelocity);
          m.burstVelocity.multiplyScalar(0.9);
          m.burstOffset.multiplyScalar(0.93);

          m.group.position.set(
            m.baseX + dx + m.repelOffset.x + m.burstOffset.x,
            m.baseY + dy + m.repelOffset.y + m.burstOffset.y,
            m.baseZ + dz + m.repelOffset.z + m.burstOffset.z,
          );
        } else {
          // Reduced motion: static positions
          m.group.position.set(m.baseX, m.baseY, m.baseZ);
        }
      }

      renderer.render(scene, camera);
    };

    renderFrame();

    return () => {
      cancelAnimationFrame(animId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      eventContainer.removeEventListener("pointermove", handlePointerMove);
      eventContainer.removeEventListener("pointerleave", handlePointerLeave);
      eventContainer.removeEventListener("click", handleClick);

      // Clean up Three.js objects
      oxygenGeo.dispose();
      hydrogenGeo.dispose();
      bondGeo.dispose();

      fgOxygenMat.dispose();
      fgHydrogenMat.dispose();
      fgBondMat.dispose();
      midOxygenMat.dispose();
      midHydrogenMat.dispose();
      midBondMat.dispose();
      textMidOxygenMat.dispose();
      textMidHydrogenMat.dispose();
      textMidBondMat.dispose();
      bgOxygenMat.dispose();
      bgHydrogenMat.dispose();
      bgBondMat.dispose();
      textBgOxygenMat.dispose();
      textBgHydrogenMat.dispose();
      textBgBondMat.dispose();

      molecules.forEach((m) => {
        scene.remove(m.group);
      });

      renderer.dispose();
    };
  }, [containerRef, interactive]);

  return (
    <div
      ref={mountRef}
      className={`molecular-field-wrapper ${className}`.trim()}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 1,
        overflow: "hidden",
        ...style,
      }}
      aria-hidden="true"
    >
      <canvas
        ref={canvasRef}
        style={{
          width: "100%",
          height: "100%",
          display: "block",
          pointerEvents: "none",
        }}
      />
    </div>
  );
}
