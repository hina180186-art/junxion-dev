import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import {
  type CardKind,
  createGroundShadowTexture,
  createSandblastedMaps,
  createScreenSheenTexture,
  createSpeakerGrilleTexture,
  type CssPalette,
  HARDWARE_COLORS,
  resolveLimeToken,
  useBrandBackMarkTexture,
  useGlassCardTexture,
  useScreenTextureWithFallback,
} from './hero3dTextures';

export type PresetKey = 'mobile' | 'tablet' | 'desktop';

interface CardPlacement {
  kind: CardKind;
  width: number;
  height: number;
  position: [number, number, number];
  rotation: [number, number, number];
  floatPhase: number;
}

export interface ShowcasePreset {
  key: PresetKey;
  fov: number;
  paddingFactor: number;
  baseYaw: number;
  basePitch: number;
  laptopPos: [number, number, number];
  phonePos: [number, number, number];
  phoneRot: [number, number, number];
  boundsHalfW: number;
  boundsHalfH: number;
  cameraCenterY: number;
  zFrontOffset: number;
  cards: CardPlacement[];
}

export const SHOWCASE_PRESETS: Record<PresetKey, ShowcasePreset> = {
  mobile: {
    key: 'mobile',
    fov: 34,
    paddingFactor: 1.06,
    baseYaw: -0.14,
    basePitch: 0.02,
    laptopPos: [-0.06, -0.32, 0],
    phonePos: [1.02, -0.26, 0.56],
    phoneRot: [-0.06, -0.24, 0.03],
    boundsHalfW: 1.3,
    boundsHalfH: 1.18,
    cameraCenterY: 1.44,
    zFrontOffset: 0.92,
    cards: [
      {
        kind: 'reply',
        width: 0.72,
        height: 0.2,
        position: [-0.82, 1.24, 0.18],
        rotation: [0.03, 0.14, 0.02],
        floatPhase: 0.9,
      },
      {
        kind: 'inquiry',
        width: 0.82,
        height: 0.36,
        position: [-0.78, -0.58, 0.68],
        rotation: [-0.03, 0.16, -0.02],
        floatPhase: 2.1,
      },
    ],
  },
  tablet: {
    key: 'tablet',
    fov: 34,
    paddingFactor: 1.05,
    baseYaw: -0.2,
    basePitch: 0.02,
    laptopPos: [-0.06, -0.34, 0],
    phonePos: [1.34, -0.08, 0.44],
    phoneRot: [-0.06, -0.26, 0.04],
    boundsHalfW: 1.88,
    boundsHalfH: 1.08,
    cameraCenterY: 1.5,
    zFrontOffset: 0.92,
    cards: [
      {
        kind: 'reply',
        width: 0.76,
        height: 0.22,
        position: [-1.4, 0.86, 0.2],
        rotation: [0.03, 0.18, 0.02],
        floatPhase: 0.9,
      },
      {
        kind: 'inquiry',
        width: 0.9,
        height: 0.4,
        position: [-1.44, -0.34, 0.62],
        rotation: [-0.04, 0.22, -0.02],
        floatPhase: 2.1,
      },
      {
        kind: 'performance',
        width: 0.84,
        height: 0.38,
        position: [1.46, 0.88, 0.12],
        rotation: [0.02, -0.22, -0.02],
        floatPhase: 3.2,
      },
    ],
  },
  desktop: {
    key: 'desktop',
    fov: 34,
    paddingFactor: 1.04,
    baseYaw: -0.22,
    basePitch: 0.02,
    laptopPos: [-0.08, -0.36, 0],
    phonePos: [1.38, -0.08, 0.44],
    phoneRot: [-0.06, -0.26, 0.04],
    boundsHalfW: 1.96,
    boundsHalfH: 1.1,
    cameraCenterY: 1.58,
    zFrontOffset: 0.9,
    cards: [
      {
        kind: 'reply',
        width: 0.78,
        height: 0.22,
        position: [-1.46, 0.88, 0.22],
        rotation: [0.03, 0.18, 0.02],
        floatPhase: 0.9,
      },
      {
        kind: 'inquiry',
        width: 0.94,
        height: 0.42,
        position: [-1.52, -0.34, 0.64],
        rotation: [-0.04, 0.22, -0.02],
        floatPhase: 2.1,
      },
      {
        kind: 'performance',
        width: 0.88,
        height: 0.4,
        position: [1.52, 0.9, 0.14],
        rotation: [0.02, -0.22, -0.02],
        floatPhase: 3.2,
      },
    ],
  },
};

function resolvePresetKey(viewportW: number): PresetKey {
  if (viewportW < 640) return 'mobile';
  if (viewportW < 1024) return 'tablet';
  return 'desktop';
}

interface KeyDef {
  x: number;
  z: number;
  w: number;
  d: number;
}

const KEY_LAYOUT: KeyDef[] = (() => {
  const keys: KeyDef[] = [];
  const totalW = 1.84;
  const startZ = -0.32;
  const gapX = 0.014;
  const gapZ = 0.014;

  const rowSpecs: Array<{ depth: number; weights: number[] }> = [
    { depth: 0.062, weights: [1.3, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.3] }, // Fn row
    { depth: 0.088, weights: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.65] }, // Number row
    { depth: 0.088, weights: [1.55, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.1] }, // QWERTY
    { depth: 0.088, weights: [1.8, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.85] }, // ASDF
    { depth: 0.088, weights: [2.25, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.35] }, // ZXCV
    { depth: 0.092, weights: [1.2, 1.1, 1.3, 5.2, 1.3, 1.1, 1.0, 1.0, 1.0] }, // Bottom + Spacebar
  ];

  let curZ = startZ;
  rowSpecs.forEach((row) => {
    const sumWeights = row.weights.reduce((acc, v) => acc + v, 0);
    const availableW = totalW - gapX * (row.weights.length - 1);
    const unitW = availableW / sumWeights;
    let curX = -totalW / 2;

    row.weights.forEach((weight) => {
      const w = unitW * weight;
      keys.push({
        x: curX + w / 2,
        z: curZ + row.depth / 2,
        w,
        d: row.depth,
      });
      curX += w + gapX;
    });

    curZ += row.depth + gapZ;
  });

  return keys;
})();

/** Procedural rounded-dish keycap geometry sized 0.82x cell so key gaps reveal backlit well. */
function createKeycapGeometry(): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  const s = 0.36;
  const r = 0.08;
  shape.moveTo(-s + r, -s);
  shape.lineTo(s - r, -s);
  shape.quadraticCurveTo(s, -s, s, -s + r);
  shape.lineTo(s, s - r);
  shape.quadraticCurveTo(s, s, s - r, s);
  shape.lineTo(-s + r, s);
  shape.quadraticCurveTo(-s, s, -s, s - r);
  shape.lineTo(-s, -s + r);
  shape.quadraticCurveTo(-s, -s, -s + r, -s);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.65,
    bevelEnabled: true,
    bevelSegments: 2,
    steps: 1,
    bevelSize: 0.05,
    bevelThickness: 0.2,
  });
  geo.rotateX(-Math.PI / 2);
  geo.center();
  return geo;
}

function ProceduralStudioEnvironment({ limeColor, isMobile }: { limeColor: string; isMobile: boolean }) {
  return (
    <Environment resolution={isMobile ? 128 : 256} frames={1} environmentIntensity={1.15}>
      {/* Overhead large warm-white studio softbox */}
      <Lightformer
        form="rect"
        intensity={2.9}
        color={HARDWARE_COLORS.studioWarmLight}
        scale={[10, 5.5, 1]}
        position={[0, 6, 1]}
        rotation={[Math.PI / 2, 0, 0]}
      />
      {/* Left tall cool-white strip light */}
      <Lightformer
        form="rect"
        intensity={2.3}
        color={HARDWARE_COLORS.studioCoolStrip}
        scale={[1.5, 8.5, 1]}
        position={[-6, 1.5, 2]}
        rotation={[0, Math.PI / 2.25, 0]}
      />
      {/* Right tall cool-white strip light */}
      <Lightformer
        form="rect"
        intensity={2.2}
        color={HARDWARE_COLORS.studioCoolStrip}
        scale={[1.5, 8.5, 1]}
        position={[6, 1.5, 2]}
        rotation={[0, -Math.PI / 2.25, 0]}
      />
      {/* Rear low lime rim kicker */}
      <Lightformer
        form="rect"
        intensity={1.9}
        color={limeColor}
        scale={[6.5, 2.2, 1]}
        position={[0.4, -1.2, -5.8]}
        rotation={[0, 0, 0]}
      />
      {/* Subtle cream floor bounce */}
      <Lightformer
        form="rect"
        intensity={0.75}
        color={HARDWARE_COLORS.studioBounce}
        scale={[10, 10, 1]}
        position={[0, -4.6, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
      />
    </Environment>
  );
}

function createRoundedCardGeometry(w: number, h: number, r: number, thickness: number): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  const hw = w / 2;
  const hh = h / 2;
  const rad = Math.min(r, hw * 0.4, hh * 0.4);
  shape.moveTo(-hw + rad, -hh);
  shape.lineTo(hw - rad, -hh);
  shape.quadraticCurveTo(hw, -hh, hw, -hh + rad);
  shape.lineTo(hw, hh - rad);
  shape.quadraticCurveTo(hw, hh, hw - rad, hh);
  shape.lineTo(-hw + rad, hh);
  shape.quadraticCurveTo(-hw, hh, -hw, hh - rad);
  shape.lineTo(-hw, -hh + rad);
  shape.quadraticCurveTo(-hw, -hh, -hw + rad, -hh);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: true,
    bevelSegments: 2,
    steps: 1,
    bevelSize: 0.004,
    bevelThickness: 0.004,
  });
  geo.center();
  return geo;
}

function FloatingGlassCard({
  placement,
  palette,
  reducedMotion,
  parallaxX,
  parallaxY,
  shadowTexture,
  isMobile,
}: {
  placement: CardPlacement;
  palette: CssPalette;
  reducedMotion: boolean;
  parallaxX: React.MutableRefObject<number>;
  parallaxY: React.MutableRefObject<number>;
  shadowTexture: THREE.Texture;
  isMobile: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const overlayTexture = useGlassCardTexture(placement.kind, palette);
  const { width, height, position, rotation, floatPhase } = placement;

  const glassGeo = useMemo(() => createRoundedCardGeometry(width, height, 0.044, 0.022), [width, height]);
  const rimGeo = useMemo(() => createRoundedCardGeometry(width + 0.014, height + 0.014, 0.048, 0.012), [width, height]);

  useEffect(() => {
    return () => {
      glassGeo.dispose();
      rimGeo.dispose();
    };
  }, [glassGeo, rimGeo]);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    if (reducedMotion) {
      groupRef.current.position.set(position[0], position[1], position[2]);
      groupRef.current.rotation.set(rotation[0], rotation[1], rotation[2]);
      return;
    }

    const t = clock.getElapsedTime();
    const floatOffsetY = Math.sin(t * 1.05 + floatPhase) * (isMobile ? 0.022 : 0.032);
    // 1.6x net parallax multiplier (+0.6x additive over parent rig's 1.0x)
    groupRef.current.position.set(
      position[0] + parallaxX.current * 0.14,
      position[1] + floatOffsetY - parallaxY.current * 0.1,
      position[2]
    );
    groupRef.current.rotation.set(
      rotation[0] + parallaxY.current * 0.6,
      rotation[1] + parallaxX.current * 0.6,
      rotation[2]
    );
  });

  return (
    <group ref={groupRef} position={position} rotation={rotation}>
      {/* Frosted smoked dark glass slab with crisp rounded XY corners */}
      <mesh geometry={glassGeo}>
        <meshPhysicalMaterial
          color={HARDWARE_COLORS.spaceBlack}
          roughness={0.24}
          metalness={0.18}
          transparent
          opacity={0.9}
          clearcoat={0.9}
          clearcoatRoughness={0.12}
        />
      </mesh>

      {/* Thin bright top/rim edge highlight */}
      <mesh geometry={rimGeo} position={[0, 0, -0.008]}>
        <meshBasicMaterial color={palette.lime} transparent opacity={0.26} />
      </mesh>

      {/* Soft feathered rear drop shadow (no hard rectangular box corners) */}
      <mesh position={[0.02, -0.03, -0.026]}>
        <planeGeometry args={[width + 0.26, height + 0.26]} />
        <meshBasicMaterial map={shadowTexture} transparent opacity={0.48} depthWrite={false} />
      </mesh>

      {/* Crisp 2x typography layer */}
      <mesh position={[0, 0, 0.017]}>
        <planeGeometry args={[width * 0.94, height * 0.9]} />
        <meshBasicMaterial map={overlayTexture} transparent depthWrite={false} />
      </mesh>
    </group>
  );
}

interface DragState {
  active: boolean;
  pointerId: number | null;
  pointerType: string;
  intent: 'pending' | 'horizontal' | 'scroll';
  startX: number;
  startY: number;
  lastX: number;
  lastY: number;
  yaw: number;
  pitch: number;
  velYaw: number;
  velPitch: number;
  springVelYaw: number;
  springVelPitch: number;
  lastInteractAt: number;
}

const MAX_DRAG_YAW = (75 * Math.PI) / 180;
const MIN_DRAG_PITCH = (-12 * Math.PI) / 180;
const MAX_DRAG_PITCH = (22 * Math.PI) / 180;

function rubberBand(val: number, min: number, max: number): number {
  if (val < min) return min - (min - val) * 0.25;
  if (val > max) return max + (val - max) * 0.25;
  return val;
}

function clampAngle(val: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, val));
}

function ProceduralDevicesRig({
  preset,
  isMobile,
  reducedMotion,
  palette,
  heroPointerRef,
  dragStateRef,
  isHoveredRef,
  onFirstFrame,
}: {
  preset: ShowcasePreset;
  isMobile: boolean;
  reducedMotion: boolean;
  palette: CssPalette;
  heroPointerRef: React.MutableRefObject<{ nx: number; ny: number }>;
  dragStateRef: React.MutableRefObject<DragState>;
  isHoveredRef: React.MutableRefObject<boolean>;
  onFirstFrame: () => void;
}) {
  const rigRef = useRef<THREE.Group>(null);
  const lidGroupRef = useRef<THREE.Group>(null);
  const phoneGroupRef = useRef<THREE.Group>(null);
  const laptopSheenPlaneRef = useRef<THREE.Mesh>(null);
  const phoneSheenPlaneRef = useRef<THREE.Mesh>(null);
  const cursorLightRef = useRef<THREE.PointLight>(null);
  const groundShadowRef = useRef<THREE.Mesh>(null);
  const keycapMeshRef = useRef<THREE.InstancedMesh>(null);

  const followOffsetRef = useRef({ x: 0, y: 0 });
  const parallaxXRef = useRef(0);
  const parallaxYRef = useRef(0);
  const lidSettleRef = useRef(reducedMotion ? 1 : 0);
  const firstFrameFiredRef = useRef(false);
  const mobileFrameAccumRef = useRef(0);

  const { size, camera, invalidate } = useThree();

  const laptopTex = useScreenTextureWithFallback('/mockups/screen-laptop.png', 16 / 10, palette, false);
  const phoneTex = useScreenTextureWithFallback('/mockups/screen-phone.png', 9 / 19.5, palette, true);
  const backMarkTex = useBrandBackMarkTexture(palette);

  const sandblastedMaps = useMemo(() => createSandblastedMaps(), []);
  const speakerGrilleTex = useMemo(() => createSpeakerGrilleTexture(), []);
  const laptopSheenTex = useMemo(() => createScreenSheenTexture(), []);
  const phoneSheenTex = useMemo(() => createScreenSheenTexture(), []);
  const groundShadowTex = useMemo(() => createGroundShadowTexture(palette.ink), [palette.ink]);
  const keycapGeo = useMemo(() => createKeycapGeometry(), []);

  const anodisedMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: HARDWARE_COLORS.spaceBlack,
        metalness: 0.9,
        roughness: 0.4,
        roughnessMap: sandblastedMaps.roughnessMap,
        bumpMap: sandblastedMaps.bumpMap,
        bumpScale: 0.0022,
      }),
    [sandblastedMaps]
  );

  const chamferEdgeMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: HARDWARE_COLORS.spaceBlackLightEdge,
        metalness: 0.95,
        roughness: 0.28,
      }),
    []
  );

  const wellMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: HARDWARE_COLORS.recessedWell,
        metalness: 0.45,
        roughness: 0.72,
      }),
    []
  );

  const keycapMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: HARDWARE_COLORS.keycapBody,
        metalness: 0.3,
        roughness: 0.36,
        bumpMap: sandblastedMaps.bumpMap,
        bumpScale: 0.0014,
      }),
    [sandblastedMaps]
  );

  const titaniumMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: HARDWARE_COLORS.titaniumBand,
        metalness: 0.92,
        roughness: 0.34,
        roughnessMap: sandblastedMaps.roughnessMap,
        bumpMap: sandblastedMaps.bumpMap,
        bumpScale: 0.0015,
      }),
    [sandblastedMaps]
  );

  const backMarkMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        map: backMarkTex,
        transparent: true,
        metalness: 0.96,
        roughness: 0.1,
        depthWrite: false,
      }),
    [backMarkTex]
  );

  // Dispose all procedural GPU textures & geometries cleanly on unmount
  useEffect(() => {
    return () => {
      sandblastedMaps.roughnessMap.dispose();
      sandblastedMaps.bumpMap.dispose();
      speakerGrilleTex.dispose();
      laptopSheenTex.dispose();
      phoneSheenTex.dispose();
      groundShadowTex.dispose();
      keycapGeo.dispose();
      anodisedMaterial.dispose();
      chamferEdgeMaterial.dispose();
      wellMaterial.dispose();
      keycapMaterial.dispose();
      titaniumMaterial.dispose();
      backMarkMaterial.dispose();
    };
  }, [
    sandblastedMaps,
    speakerGrilleTex,
    laptopSheenTex,
    phoneSheenTex,
    groundShadowTex,
    keycapGeo,
    anodisedMaterial,
    chamferEdgeMaterial,
    wellMaterial,
    keycapMaterial,
    titaniumMaterial,
    backMarkMaterial,
  ]);

  // Populate 6-row InstancedMesh key matrices once cleanly
  useEffect(() => {
    const mesh = keycapMeshRef.current;
    if (!mesh) return;
    const dummy = new THREE.Object3D();
    KEY_LAYOUT.forEach((k, idx) => {
      dummy.position.set(k.x, 0.043, k.z);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(k.w, 0.016, k.d);
      dummy.updateMatrix();
      mesh.setMatrixAt(idx, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  }, []);

  // Request a demand frame whenever textures or reduced-motion state finish resolving
  useEffect(() => {
    invalidate();
  }, [laptopTex, phoneTex, backMarkTex, reducedMotion, preset, invalidate]);

  // Compute exact fit-to-viewport camera Z on size, preset, or orientation change
  useEffect(() => {
    const fitCamera = () => {
      const aspect = size.width / Math.max(1, size.height);
      const fovRad = (preset.fov * Math.PI) / 180;
      const vHalf = Math.tan(fovRad / 2);

      const reqZHeight = (preset.boundsHalfH * preset.paddingFactor) / vHalf;
      const reqZWidth = (preset.boundsHalfW * preset.paddingFactor) / (vHalf * aspect);
      const camZ = preset.zFrontOffset + Math.max(3.6, reqZHeight, reqZWidth);

      camera.position.set(0, preset.cameraCenterY, camZ);
      camera.lookAt(0, 0.14, 0);
      camera.updateProjectionMatrix();
    };

    fitCamera();
    window.addEventListener('orientationchange', fitCamera, { passive: true });
    return () => window.removeEventListener('orientationchange', fitCamera);
  }, [size.width, size.height, preset, camera]);

  const smoothFactor = preset.key === 'desktop' ? 4 : 2;
  const restLidAngleRad = (-15 * Math.PI) / 180; // ~105 deg open from horizontal deck
  const startLidAngleRad = (-10 * Math.PI) / 180; // ~100 deg at initial frame

  useFrame(({ clock }, delta) => {
    if (!firstFrameFiredRef.current) {
      firstFrameFiredRef.current = true;
      onFirstFrame();
    }

    if (!rigRef.current) return;

    // Cap mobile idle updates to ~30fps while untouched for battery & frame budget
    const drag = dragStateRef.current;
    if (isMobile && !reducedMotion && !drag.active && Math.abs(drag.velYaw) < 0.002 && Math.abs(drag.velPitch) < 0.002) {
      mobileFrameAccumRef.current += delta;
      if (mobileFrameAccumRef.current < 1 / 30) return;
      delta = mobileFrameAccumRef.current;
      mobileFrameAccumRef.current = 0;
    }

    const dt = Math.min(0.05, Math.max(0.001, delta));
    const t = clock.getElapsedTime();

    if (reducedMotion) {
      rigRef.current.position.set(0, -0.02, 0);
      rigRef.current.rotation.set(preset.basePitch, preset.baseYaw, 0);
      rigRef.current.scale.setScalar(1);
      if (lidGroupRef.current) lidGroupRef.current.rotation.x = restLidAngleRad;
      if (cursorLightRef.current) cursorLightRef.current.position.set(0.9, 1.3, 2.7);
      return;
    }

    // 1. Lid settle ease (0.6s from 100° -> 105°, then static)
    if (lidSettleRef.current < 1) {
      lidSettleRef.current = Math.min(1, lidSettleRef.current + dt / 0.6);
      const easedLid = 1 - Math.pow(1 - lidSettleRef.current, 3);
      if (lidGroupRef.current) {
        lidGroupRef.current.rotation.x = THREE.MathUtils.lerp(startLidAngleRad, restLidAngleRad, easedLid);
      }
    }

    // 2. Hero pointer follow (desktop) OR gentle idle sway (mobile/untouched)
    const nowSec = performance.now() / 1000;
    const sinceInteract = nowSec - drag.lastInteractAt;
    const maxFollowYaw = (14 * Math.PI) / 180;
    const maxFollowPitch = (8 * Math.PI) / 180;
    const isInteracting = drag.active || (sinceInteract < 1.5 && (Math.abs(drag.yaw) > 0.001 || Math.abs(drag.pitch) > 0.001));

    const targetFollowX = isMobile ? 0 : heroPointerRef.current.nx * maxFollowYaw;
    const targetFollowY = isMobile ? 0 : heroPointerRef.current.ny * maxFollowPitch;
    const followAlpha = 1 - Math.exp(-dt * 6.5);
    followOffsetRef.current.x = THREE.MathUtils.lerp(followOffsetRef.current.x, targetFollowX, followAlpha);
    followOffsetRef.current.y = THREE.MathUtils.lerp(followOffsetRef.current.y, targetFollowY, followAlpha);

    // 3. Drag inertia + rubber-band bounds + 1.5s auto-return critically damped spring
    if (!drag.active) {
      if (Math.abs(drag.velYaw) > 0.0005 || Math.abs(drag.velPitch) > 0.0005) {
        drag.yaw += drag.velYaw * dt;
        drag.pitch += drag.velPitch * dt;
        const damp = Math.exp(-dt * 5.2);
        drag.velYaw *= damp;
        drag.velPitch *= damp;
        drag.yaw = clampAngle(drag.yaw, -MAX_DRAG_YAW, MAX_DRAG_YAW);
        drag.pitch = clampAngle(drag.pitch, MIN_DRAG_PITCH, MAX_DRAG_PITCH);
      } else if (sinceInteract > 1.5) {
        // Critically damped spring back toward rest pose (0, 0)
        const omega = 4.6;
        const forceY = -omega * omega * drag.yaw - 2 * omega * drag.springVelYaw;
        const forceP = -omega * omega * drag.pitch - 2 * omega * drag.springVelPitch;
        drag.springVelYaw += forceY * dt;
        drag.springVelPitch += forceP * dt;
        drag.yaw += drag.springVelYaw * dt;
        drag.pitch += drag.springVelPitch * dt;
        if (Math.abs(drag.yaw) < 0.0008 && Math.abs(drag.springVelYaw) < 0.002) {
          drag.yaw = 0;
          drag.springVelYaw = 0;
        }
        if (Math.abs(drag.pitch) < 0.0008 && Math.abs(drag.springVelPitch) < 0.002) {
          drag.pitch = 0;
          drag.springVelPitch = 0;
        }
      }
    }

    // 4. Idle float + gentle sway (only fights nothing while untouched)
    const idleFloatY = Math.sin(t * 0.9) * (isMobile ? 0.025 : 0.032);
    const idleSwayYaw = isInteracting ? 0 : Math.sin(t * 0.45) * (isMobile ? 0.065 : 0.045);

    const netYaw = preset.baseYaw + idleSwayYaw + followOffsetRef.current.x + clampAngle(drag.yaw, -MAX_DRAG_YAW * 1.15, MAX_DRAG_YAW * 1.15);
    const netPitch = preset.basePitch + followOffsetRef.current.y + clampAngle(drag.pitch, MIN_DRAG_PITCH * 1.25, MAX_DRAG_PITCH * 1.25);

    rigRef.current.position.set(0, -0.02 + idleFloatY, 0);
    rigRef.current.rotation.set(netPitch, netYaw, 0);

    // Subtle pointer-enter lift scale (1.015 desktop)
    const targetScale = !isMobile && isHoveredRef.current ? 1.015 : 1.0;
    const nextScale = THREE.MathUtils.lerp(rigRef.current.scale.x, targetScale, 1 - Math.exp(-dt * 8));
    rigRef.current.scale.setScalar(nextScale);

    // Depth parallax increments for phone (1.25x) & cards (1.6x)
    parallaxXRef.current = followOffsetRef.current.x;
    parallaxYRef.current = followOffsetRef.current.y;

    if (phoneGroupRef.current) {
      const phoneFloat = Math.sin(t * 1.15 + 1.4) * 0.026;
      phoneGroupRef.current.position.set(
        preset.phonePos[0] + followOffsetRef.current.x * 0.08,
        preset.phonePos[1] + phoneFloat - followOffsetRef.current.y * 0.06,
        preset.phonePos[2]
      );
      phoneGroupRef.current.rotation.set(
        preset.phoneRot[0] + followOffsetRef.current.y * 0.25,
        preset.phoneRot[1] + followOffsetRef.current.x * 0.25,
        preset.phoneRot[2]
      );
    }

    // Sliding cover glass sheen synced to rig yaw/pitch
    const glareShiftX = (netYaw - preset.baseYaw) * 0.42;
    const glareShiftY = -(netPitch - preset.basePitch) * 0.42;
    laptopSheenTex.offset.set(glareShiftX, glareShiftY);
    phoneSheenTex.offset.set(glareShiftX * 1.2, glareShiftY * 1.2);

    // Damped specular cursor light
    if (cursorLightRef.current) {
      if (isMobile) {
        cursorLightRef.current.position.set(0.9, 1.3, 2.7);
      } else {
        const lx = THREE.MathUtils.lerp(cursorLightRef.current.position.x, heroPointerRef.current.nx * 2.4, followAlpha);
        const ly = THREE.MathUtils.lerp(cursorLightRef.current.position.y, 0.45 - heroPointerRef.current.ny * 1.6, followAlpha);
        cursorLightRef.current.position.set(lx, ly, 2.7);
      }
    }

    // Ground shadow breathes inversely with float height
    if (groundShadowRef.current) {
      const floatNorm = idleFloatY / 0.032; // -1..+1
      const shadowScale = 1 - floatNorm * 0.035;
      groundShadowRef.current.scale.set(3.4 * shadowScale, 2.15 * shadowScale, 1);
      const mat = groundShadowRef.current.material as THREE.MeshBasicMaterial;
      mat.opacity = 0.72 - floatNorm * 0.08;
    }
  });

  // Expose live drag timestamp ref setter cleanly on drag
  void laptopSheenPlaneRef;
  void phoneSheenPlaneRef;

  const lidPivotZ = -0.73;

  return (
    <>
      <ProceduralStudioEnvironment limeColor={palette.lime} isMobile={isMobile} />

      {/* Balanced base ambient + warm key directional light + cool fill + damped specular point */}
      <ambientLight intensity={0.28} color={palette.warmCanvas} />
      <directionalLight
        position={[3.8, 5.2, 4.0]}
        intensity={1.55}
        color={HARDWARE_COLORS.studioWarmLight}
        castShadow={!isMobile}
        shadow-mapSize-width={512}
        shadow-mapSize-height={512}
        shadow-bias={-0.0006}
      />
      <directionalLight position={[-4.2, 2.4, -3.2]} intensity={0.95} color={HARDWARE_COLORS.studioCoolStrip} />
      <pointLight
        ref={cursorLightRef}
        position={[0.8, 1.0, 2.7]}
        intensity={isMobile ? 0.55 : 1.5}
        distance={7.5}
        decay={2}
        color={HARDWARE_COLORS.screenLightSoft}
      />

      {/* Subtle distant lime glow sphere for depth */}
      <mesh position={[-0.2, 0.5, -2.2]}>
        <sphereGeometry args={isMobile ? [0.24, 16, 16] : [0.26, 28, 28]} />
        <meshStandardMaterial
          color={palette.lime}
          emissive={palette.lime}
          emissiveIntensity={0.35}
          roughness={0.38}
          metalness={0.14}
        />
      </mesh>

      {/* Baked Cream Ground Radial Shadow beneath devices */}
      <mesh
        ref={groundShadowRef}
        position={[0.08, -0.78, 0.1]}
        rotation={[-Math.PI / 2, 0, 0]}
        scale={[3.4, 2.15, 1]}
      >
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial map={groundShadowTex} transparent opacity={0.72} depthWrite={false} />
      </mesh>

      <group ref={rigRef} position={[0, -0.02, 0]} rotation={[preset.basePitch, preset.baseYaw, 0]}>
        {/* LAPTOP DEVICE (Space-Black Sandblasted Anodised Aluminium) */}
        <group position={preset.laptopPos}>
          {/* Base Chassis RoundedBox + Low Perimeter Bevel Highlight (radius strictly < height/2) */}
          <RoundedBox
            args={[2.24, 0.068, 1.48]}
            radius={0.028}
            smoothness={smoothFactor}
            material={anodisedMaterial}
            receiveShadow={!isMobile}
          />
          <RoundedBox
            args={[2.25, 0.008, 1.49]}
            position={[0, 0.024, 0]}
            radius={0.003}
            smoothness={2}
            material={chamferEdgeMaterial}
          />

          {/* Four subtle rubber feet underneath */}
          {[
            [-0.92, -0.036, -0.56],
            [0.92, -0.036, -0.56],
            [-0.92, -0.036, 0.56],
            [0.92, -0.036, 0.56],
          ].map((pos, idx) => (
            <mesh key={idx} position={pos as [number, number, number]}>
              <cylinderGeometry args={[0.045, 0.05, 0.008, 12]} />
              <meshStandardMaterial color={HARDWARE_COLORS.recessedWell} roughness={0.9} metalness={0.05} />
            </mesh>
          ))}

          {/* Recessed keyboard well + soft lime backlight emitter strictly below keycaps */}
          <mesh position={[0, 0.0355, -0.10]} rotation={[-Math.PI / 2, 0, 0]} material={wellMaterial} receiveShadow={!isMobile}>
            <planeGeometry args={[1.90, 0.62]} />
          </mesh>
          <mesh position={[0, 0.0362, -0.10]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[1.84, 0.56]} />
            <meshBasicMaterial color={palette.lime} transparent opacity={0.55} toneMapped={false} />
          </mesh>

          {/* Sculpted 6-row InstancedMesh keycaps */}
          <instancedMesh
            ref={keycapMeshRef}
            args={[keycapGeo, keycapMaterial, KEY_LAYOUT.length]}
            castShadow={!isMobile}
            receiveShadow={!isMobile}
          />

          {/* Left & Right speaker perforation grilles flanking keyboard well */}
          <mesh position={[-1.02, 0.0365, -0.1]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[0.10, 0.6]} />
            <meshBasicMaterial map={speakerGrilleTex} transparent opacity={0.92} />
          </mesh>
          <mesh position={[1.02, 0.0365, -0.1]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[0.10, 0.6]} />
            <meshBasicMaterial map={speakerGrilleTex} transparent opacity={0.92} />
          </mesh>

          {/* Glossy glass trackpad inset + chamfer outline */}
          <mesh position={[0, 0.0358, 0.44]} rotation={[-Math.PI / 2, 0, 0]} material={chamferEdgeMaterial}>
            <planeGeometry args={[0.7, 0.4]} />
          </mesh>
          <mesh position={[0, 0.0368, 0.44]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow={!isMobile}>
            <planeGeometry args={[0.68, 0.38]} />
            <meshPhysicalMaterial
              color={HARDWARE_COLORS.trackpadSurface}
              metalness={0.3}
              roughness={0.14}
              clearcoat={0.9}
              clearcoatRoughness={0.1}
            />
          </mesh>

          {/* Darker cylindrical hinge */}
          <mesh position={[0, 0.025, lidPivotZ]} rotation={[0, 0, Math.PI / 2]} material={wellMaterial}>
            <cylinderGeometry args={[0.024, 0.024, 1.62, 16]} />
          </mesh>

          {/* Lid Assembly (pivots from rear hinge edge, settles 100° -> 105°; radius < depth/2) */}
          <group ref={lidGroupRef} position={[0, 0.034, lidPivotZ]} rotation={[restLidAngleRad, 0, 0]}>
            <RoundedBox
              args={[2.24, 1.42, 0.042]}
              position={[0, 0.71, 0]}
              radius={0.018}
              smoothness={smoothFactor}
              material={anodisedMaterial}
              castShadow={!isMobile}
            />

            {/* Screen bezel recess */}
            <mesh position={[0, 0.71, 0.0215]}>
              <planeGeometry args={[2.16, 1.35]} />
              <meshStandardMaterial color={HARDWARE_COLORS.recessedWell} roughness={0.5} metalness={0.2} />
            </mesh>

            {/* Unlit color-accurate emissive laptop screen */}
            <mesh position={[0, 0.705, 0.0225]}>
              <planeGeometry args={[2.10, 1.3125]} />
              <meshBasicMaterial map={laptopTex} toneMapped={false} />
            </mesh>

            {/* Screen spill glow light illuminating deck keys */}
            <pointLight
              position={[0, 0.65, 0.34]}
              intensity={0.42}
              distance={2.2}
              decay={2}
              color={palette.warmCanvas}
            />

            {/* Separate clearcoat cover glass with dynamic diagonal sheen */}
            <mesh ref={laptopSheenPlaneRef} position={[0, 0.705, 0.024]}>
              <planeGeometry args={[2.14, 1.34]} />
              <meshPhysicalMaterial
                map={laptopSheenTex}
                transparent
                opacity={0.34}
                roughness={0.08}
                clearcoat={1}
                clearcoatRoughness={0.08}
                depthWrite={false}
              />
            </mesh>

            {/* Top webcam lens dot */}
            <mesh position={[0, 1.375, 0.0235]}>
              <circleGeometry args={[0.011, 12]} />
              <meshBasicMaterial color={HARDWARE_COLORS.titaniumBand} />
            </mesh>

            {/* Rear Lid Metallic Polished JUNXION. Emblem (visible on drag) */}
            <mesh
              position={[0, 0.72, -0.0225]}
              rotation={[0, Math.PI, 0]}
              material={backMarkMaterial}
            >
              <planeGeometry args={[0.72, 0.11]} />
            </mesh>
          </group>
        </group>

        {/* PHONE DEVICE (Titanium Rim + Glass Front/Back + 3 Rear Cameras) */}
        <group ref={phoneGroupRef} position={preset.phonePos} rotation={preset.phoneRot}>
          {/* Titanium Outer Perimeter Band (radius < depth/2 = 0.023) */}
          <RoundedBox
            args={[0.48, 1.0, 0.046]}
            radius={0.02}
            smoothness={smoothFactor}
            material={titaniumMaterial}
          />

          {/* Side hardware buttons (left volume + mute; right power) */}
          <RoundedBox args={[0.012, 0.09, 0.018]} position={[0.244, 0.14, 0]} radius={0.004} material={titaniumMaterial} />
          <RoundedBox args={[0.012, 0.075, 0.018]} position={[-0.244, 0.18, 0]} radius={0.004} material={titaniumMaterial} />
          <RoundedBox args={[0.012, 0.075, 0.018]} position={[-0.244, 0.07, 0]} radius={0.004} material={titaniumMaterial} />
          <RoundedBox args={[0.012, 0.04, 0.016]} position={[-0.244, 0.28, 0]} radius={0.004} material={titaniumMaterial} />

          {/* Bottom USB-C slot + stereo speaker cutouts */}
          <mesh position={[0, -0.501, 0]} rotation={[Math.PI / 2, 0, 0]} material={wellMaterial}>
            <planeGeometry args={[0.07, 0.018]} />
          </mesh>
          <mesh position={[-0.10, -0.501, 0]} rotation={[Math.PI / 2, 0, 0]} material={wellMaterial}>
            <planeGeometry args={[0.045, 0.01]} />
          </mesh>
          <mesh position={[0.10, -0.501, 0]} rotation={[Math.PI / 2, 0, 0]} material={wellMaterial}>
            <planeGeometry args={[0.045, 0.01]} />
          </mesh>

          {/* Dark glass front & rear slabs (radius < depth/2 = 0.0245) */}
          <RoundedBox args={[0.452, 0.968, 0.049]} radius={0.02} smoothness={2}>
            <meshPhysicalMaterial
              color={HARDWARE_COLORS.darkRearGlass}
              roughness={0.22}
              metalness={0.2}
              clearcoat={0.9}
              clearcoatRoughness={0.1}
            />
          </RoundedBox>

          {/* Front edge-to-edge phone screen */}
          <mesh position={[0, 0, 0.0255]}>
            <planeGeometry args={[0.415, 0.905]} />
            <meshBasicMaterial map={phoneTex} toneMapped={false} />
          </mesh>

          {/* Dynamic Island pill (radius < depth/2) */}
          <RoundedBox args={[0.105, 0.024, 0.004]} position={[0, 0.415, 0.0265]} radius={0.0018}>
            <meshBasicMaterial color={HARDWARE_COLORS.recessedWell} />
          </RoundedBox>

          {/* Phone screen spill glow + shifting glass glare */}
          <pointLight position={[0, 0, 0.24]} intensity={0.24} distance={1.5} decay={2} color={palette.lime} />
          <mesh ref={phoneSheenPlaneRef} position={[0, 0, 0.0272]}>
            <planeGeometry args={[0.43, 0.92]} />
            <meshPhysicalMaterial
              map={phoneSheenTex}
              transparent
              opacity={0.32}
              roughness={0.08}
              clearcoat={1}
              clearcoatRoughness={0.08}
              depthWrite={false}
            />
          </mesh>

          {/* Rear Camera Island (visible when user drags sideways; radius < depth/2) */}
          <group position={[-0.085, 0.30, -0.028]} rotation={[0, Math.PI, 0]}>
            <RoundedBox args={[0.20, 0.22, 0.016]} radius={0.006} smoothness={2}>
              <meshPhysicalMaterial
                color={HARDWARE_COLORS.spaceBlack}
                roughness={0.18}
                metalness={0.35}
                clearcoat={0.95}
              />
            </RoundedBox>
            {[
              [-0.046, 0.052],
              [-0.046, -0.052],
              [0.046, 0.0],
            ].map(([lx, ly], idx) => (
              <group key={idx} position={[lx, ly, 0.01]}>
                <mesh rotation={[Math.PI / 2, 0, 0]} material={titaniumMaterial}>
                  <cylinderGeometry args={[0.034, 0.036, 0.014, 18]} />
                </mesh>
                <mesh position={[0, 0, 0.008]}>
                  <circleGeometry args={[0.022, 16]} />
                  <meshPhysicalMaterial color={HARDWARE_COLORS.recessedWell} roughness={0.08} clearcoat={1} />
                </mesh>
              </group>
            ))}
            {/* Flash dot */}
            <mesh position={[0.046, 0.062, 0.009]}>
              <circleGeometry args={[0.012, 12]} />
              <meshBasicMaterial color={HARDWARE_COLORS.studioWarmLight} />
            </mesh>
          </group>

          {/* Small rear brand mark */}
          <mesh position={[0, -0.04, -0.0255]} rotation={[0, Math.PI, 0]} material={backMarkMaterial}>
            <planeGeometry args={[0.18, 0.028]} />
          </mesh>
        </group>

        {/* FLOATING GLASS CARDS (desktop 3 cards, tablet 3 cards, mobile 2 smaller cards) */}
        {preset.cards.map((card) => (
          <FloatingGlassCard
            key={`${preset.key}-${card.kind}`}
            placement={card}
            palette={palette}
            reducedMotion={reducedMotion}
            parallaxX={parallaxXRef}
            parallaxY={parallaxYRef}
            shadowTexture={groundShadowTex}
            isMobile={isMobile}
          />
        ))}
      </group>
    </>
  );
}

export default function HeroDeviceShowcase3D({
  isMobile,
  reducedMotion,
  onReady,
}: {
  isMobile: boolean;
  reducedMotion: boolean;
  onReady?: () => void;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [viewportWidth, setViewportWidth] = useState<number>(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1280
  );
  const [isInView, setIsInView] = useState(true);
  const [cursorStyle, setCursorStyle] = useState<'default' | 'grab' | 'grabbing'>('grab');

  const heroPointerRef = useRef({ nx: 0, ny: 0 });
  const isHoveredRef = useRef(false);
  const dragStateRef = useRef<DragState>({
    active: false,
    pointerId: null,
    pointerType: 'mouse',
    intent: 'pending',
    startX: 0,
    startY: 0,
    lastX: 0,
    lastY: 0,
    yaw: 0,
    pitch: 0,
    velYaw: 0,
    velPitch: 0,
    springVelYaw: 0,
    springVelPitch: 0,
    lastInteractAt: -10,
  });

  const palette = useMemo(() => resolveLimeToken(), []);
  const presetKey = resolvePresetKey(viewportWidth);
  const preset = SHOWCASE_PRESETS[presetKey];

  useEffect(() => {
    const updateWidth = () => setViewportWidth(window.innerWidth);
    window.addEventListener('resize', updateWidth, { passive: true });
    window.addEventListener('orientationchange', updateWidth, { passive: true });
    return () => {
      window.removeEventListener('resize', updateWidth);
      window.removeEventListener('orientationchange', updateWidth);
    };
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      setCursorStyle('default');
    } else if (!dragStateRef.current.active) {
      setCursorStyle('grab');
    }
  }, [reducedMotion]);

  // IntersectionObserver pauses WebGL ticks when hero leaves viewport
  useEffect(() => {
    const el = hostRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setIsInView(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Track pointer across the ENTIRE hero-section for responsive head-turn follow
  useEffect(() => {
    if (isMobile || reducedMotion || typeof window === 'undefined') return;
    const heroEl = document.getElementById('hero-section');
    if (!heroEl) return;

    const onHeroMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const rect = heroEl.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      heroPointerRef.current.nx = THREE.MathUtils.clamp(nx, -1, 1);
      heroPointerRef.current.ny = THREE.MathUtils.clamp(ny, -1, 1);
    };

    const onHeroLeave = () => {
      heroPointerRef.current.nx = 0;
      heroPointerRef.current.ny = 0;
    };

    heroEl.addEventListener('pointermove', onHeroMove, { passive: true });
    heroEl.addEventListener('pointerleave', onHeroLeave, { passive: true });
    return () => {
      heroEl.removeEventListener('pointermove', onHeroMove);
      heroEl.removeEventListener('pointerleave', onHeroLeave);
    };
  }, [isMobile, reducedMotion]);

  // Window pointer drag handlers (with horizontal touch intent guard so pan-y never breaks)
  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') return;

    const onPointerMove = (e: PointerEvent) => {
      const drag = dragStateRef.current;
      if (drag.pointerId === null || e.pointerId !== drag.pointerId) return;

      const dxTotal = e.clientX - drag.startX;
      const dyTotal = e.clientY - drag.startY;

      if (drag.intent === 'pending') {
        if (Math.hypot(dxTotal, dyTotal) < 6) return;
        if (drag.pointerType === 'touch' && Math.abs(dyTotal) >= Math.abs(dxTotal)) {
          drag.intent = 'scroll';
          drag.pointerId = null;
          drag.active = false;
          return;
        }
        drag.intent = 'horizontal';
        drag.active = true;
        drag.lastX = e.clientX;
        drag.lastY = e.clientY;
        setCursorStyle('grabbing');
        try {
          hostRef.current?.setPointerCapture(e.pointerId);
        } catch {
          // Ignore if synthetic event cannot be captured
        }
      }

      if (!drag.active) return;

      const stepDx = e.clientX - drag.lastX;
      const stepDy = e.clientY - drag.lastY;
      drag.lastX = e.clientX;
      drag.lastY = e.clientY;

      const sensYaw = 0.0085;
      const sensPitch = 0.006;

      const rawYaw = drag.yaw + stepDx * sensYaw;
      const rawPitch = drag.pitch + stepDy * sensPitch;

      drag.yaw = rubberBand(rawYaw, -MAX_DRAG_YAW, MAX_DRAG_YAW);
      drag.pitch = rubberBand(rawPitch, MIN_DRAG_PITCH, MAX_DRAG_PITCH);
      drag.velYaw = THREE.MathUtils.clamp(stepDx * sensYaw * 24, -4.5, 4.5);
      drag.velPitch = THREE.MathUtils.clamp(stepDy * sensPitch * 24, -2.5, 2.5);
      drag.lastInteractAt = performance.now() / 1000;
    };

    const endDrag = (e: PointerEvent) => {
      const drag = dragStateRef.current;
      if (drag.pointerId === null || e.pointerId !== drag.pointerId) return;
      drag.pointerId = null;
      drag.active = false;
      drag.intent = 'pending';
      drag.lastInteractAt = performance.now() / 1000;
      setCursorStyle(reducedMotion ? 'default' : 'grab');
      try {
        if (hostRef.current?.hasPointerCapture(e.pointerId)) {
          hostRef.current.releasePointerCapture(e.pointerId);
        }
      } catch {
        // Ignore release errors
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', endDrag, { passive: true });
    window.addEventListener('pointercancel', endDrag, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', endDrag);
      window.removeEventListener('pointercancel', endDrag);
    };
  }, [reducedMotion]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || (e.pointerType === 'mouse' && e.button !== 0)) return;
    const drag = dragStateRef.current;
    drag.pointerId = e.pointerId;
    drag.pointerType = e.pointerType;
    drag.startX = e.clientX;
    drag.startY = e.clientY;
    drag.lastX = e.clientX;
    drag.lastY = e.clientY;
    drag.velYaw = 0;
    drag.velPitch = 0;
    drag.springVelYaw = 0;
    drag.springVelPitch = 0;
    drag.lastInteractAt = performance.now() / 1000;

    if (e.pointerType !== 'touch') {
      drag.intent = 'horizontal';
      drag.active = true;
      setCursorStyle('grabbing');
      try {
        hostRef.current?.setPointerCapture(e.pointerId);
      } catch {
        // Ignore capture failure on synthetic clicks
      }
    } else {
      drag.intent = 'pending';
      drag.active = false;
    }
  };

  // Use Three.js clock aligned timestamps inside dragState
  const firstFrameFired = useRef(false);
  const handleFirstFrame = () => {
    if (!firstFrameFired.current) {
      firstFrameFired.current = true;
      onReady?.();
    }
  };

  return (
    <div
      ref={hostRef}
      role="img"
      aria-label="Interactive 3D showcase displaying custom desktop and mobile previews"
      onPointerDown={handlePointerDown}
      onPointerEnter={() => {
        isHoveredRef.current = true;
      }}
      onPointerLeave={() => {
        isHoveredRef.current = false;
      }}
      style={{
        touchAction: 'pan-y',
        cursor: cursorStyle,
      }}
      className="h-[390px] w-full select-none sm:h-[430px] lg:h-[600px]"
    >
      <Canvas
        shadows={!isMobile}
        dpr={[1, isMobile ? 1.5 : 1.75]}
        frameloop={reducedMotion ? 'demand' : isInView ? 'always' : 'demand'}
        camera={{ position: [0, 0.22, 5.4], fov: preset.fov }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.05,
          outputColorSpace: THREE.SRGBColorSpace,
        }}
      >
        <ProceduralDevicesRig
          preset={preset}
          isMobile={isMobile}
          reducedMotion={reducedMotion}
          palette={palette}
          heroPointerRef={heroPointerRef}
          dragStateRef={dragStateRef}
          isHoveredRef={isHoveredRef}
          onFirstFrame={handleFirstFrame}
        />
      </Canvas>
    </div>
  );
}
