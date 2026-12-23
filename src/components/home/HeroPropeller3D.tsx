import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';

interface PropellerMeshProps {
  isMobile: boolean;
  reducedMotion: boolean;
  active: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  dragVelRef: React.MutableRefObject<{ x: number; y: number }>;
  isDraggingRef: React.MutableRefObject<boolean>;
}

function PropellerSculpture({
  isMobile,
  reducedMotion,
  active,
  pointerRef,
  dragVelRef,
  isDraggingRef,
}: PropellerMeshProps) {
  const groupRef = useRef<THREE.Group>(null);
  const outerRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const timeRef = useRef(0);
  const rotZRef = useRef(0.32);
  const rotYRef = useRef(-0.42);
  const rotXRef = useRef(0.28);
  const { invalidate } = useThree();

  const { outerGeo, coreGeo, rimGeo } = useMemo(() => {
    const tubSeg = isMobile ? 140 : 240;
    const radSeg = isMobile ? 32 : 48;
    const coreTubSeg = isMobile ? 100 : 180;
    return {
      outerGeo: new THREE.TorusKnotGeometry(1.55, 0.36, tubSeg, radSeg, 2, 3),
      coreGeo: new THREE.TorusKnotGeometry(1.55, 0.065, coreTubSeg, 16, 2, 3),
      rimGeo: new THREE.TorusKnotGeometry(1.55, 0.372, isMobile ? 96 : 140, isMobile ? 14 : 18, 2, 3),
    };
  }, [isMobile]);

  useEffect(() => {
    return () => {
      outerGeo.dispose();
      coreGeo.dispose();
      rimGeo.dispose();
    };
  }, [outerGeo, coreGeo, rimGeo]);

  // Sculpted hero angle for static reduced-motion frame
  useEffect(() => {
    if (groupRef.current && reducedMotion) {
      groupRef.current.rotation.set(0.36, -0.45, 0.3);
      groupRef.current.scale.setScalar(isMobile ? 0.72 : 1);
      invalidate();
    }
  }, [reducedMotion, isMobile, invalidate]);

  useFrame((_, rawDelta) => {
    const group = groupRef.current;
    if (!group || reducedMotion || !active) return;

    const delta = Math.min(rawDelta, 0.05);
    timeRef.current += delta;
    const t = timeRef.current;

    // Continuous propeller rotation + drag inertia decay
    rotZRef.current += delta * 0.44 + dragVelRef.current.x * delta;
    rotYRef.current += delta * 0.22 + dragVelRef.current.y * delta;

    const damping = Math.exp(-delta * 3.8);
    dragVelRef.current.x *= damping;
    dragVelRef.current.y *= damping;

    // Smooth pointer orbit tilt + organic wave/jiggle breathing
    const targetTiltX = 0.24 + pointerRef.current.y * 0.28 + Math.sin(t * 0.95) * 0.14;
    const targetTiltY = pointerRef.current.x * 0.36 + Math.cos(t * 0.72) * 0.09;
    rotXRef.current = THREE.MathUtils.lerp(rotXRef.current, targetTiltX, isDraggingRef.current ? 0.22 : 0.075);

    group.rotation.x = rotXRef.current;
    group.rotation.y = rotYRef.current + targetTiltY * 0.38;
    group.rotation.z = rotZRef.current;

    const baseScale = isMobile ? 0.72 : 1;
    const pulse = 1 + Math.sin(t * 1.4) * 0.035;
    group.scale.set(
      baseScale * pulse,
      baseScale * (1 + Math.sin(t * 1.4 + 0.9) * 0.025),
      baseScale * pulse
    );
    group.position.y = Math.sin(t * 1.05) * 0.08;

    // Subtle counter-shimmer on inner lime core ribbon
    if (coreRef.current) {
      const coreMat = coreRef.current.material as THREE.MeshStandardMaterial;
      coreMat.emissiveIntensity = 1.15 + Math.sin(t * 2.1) * 0.28;
    }

    if (outerRef.current) {
      const outerMat = outerRef.current.material as THREE.MeshPhysicalMaterial;
      outerMat.emissiveIntensity = 0.28 + Math.sin(t * 1.6) * 0.06;
    }
  });

  const baseScale = isMobile ? 0.72 : 1;

  return (
    <group ref={groupRef} scale={baseScale} rotation={[0.28, -0.42, 0.32]}>
      {/* Inner luminous lime filament visible through smoked obsidian glass */}
      <mesh ref={coreRef} geometry={coreGeo}>
        <meshStandardMaterial
          color="#D7F36A"
          emissive="#D7F36A"
          emissiveIntensity={1.2}
          roughness={0.22}
          metalness={0.5}
          transparent
          opacity={0.78}
        />
      </mesh>

      {/* Primary liquid obsidian + smoked glass propeller ribbon */}
      <mesh ref={outerRef} geometry={outerGeo}>
        <meshPhysicalMaterial
          color="#10130e"
          emissive="#0e1707"
          emissiveIntensity={0.28}
          metalness={0.38}
          roughness={0.07}
          transmission={isMobile ? 0.42 : 0.72}
          thickness={1.85}
          ior={1.55}
          clearcoat={1.0}
          clearcoatRoughness={0.04}
          iridescence={0.5}
          iridescenceIOR={1.3}
          reflectivity={1.0}
          envMapIntensity={1.8}
        />
      </mesh>

      {/* Razor-sharp faint edge wireframe so silhouette pops from #141512 at every angle */}
      <mesh geometry={rimGeo}>
        <meshBasicMaterial
          color="#D7F36A"
          wireframe
          transparent
          opacity={0.075}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

interface HeroPropeller3DProps {
  isMobile: boolean;
  reducedMotion: boolean;
  active: boolean;
  onReady?: () => void;
}

export default function HeroPropeller3D({
  isMobile,
  reducedMotion,
  active,
  onReady,
}: HeroPropeller3DProps) {
  const pointerRef = useRef({ x: 0, y: 0 });
  const dragVelRef = useRef({ x: 0, y: 0 });
  const isDraggingRef = useRef(false);
  const lastDragRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      if (isDraggingRef.current) return;
      const nx = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      const ny = (e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1;
      pointerRef.current.x = THREE.MathUtils.clamp(nx, -1, 1);
      pointerRef.current.y = THREE.MathUtils.clamp(ny, -1, 1);
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = true;
    lastDragRef.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - lastDragRef.current.x;
    const dy = e.clientY - lastDragRef.current.y;
    lastDragRef.current = { x: e.clientX, y: e.clientY };
    dragVelRef.current.x = THREE.MathUtils.clamp(dx * 0.12, -4.5, 4.5);
    dragVelRef.current.y = THREE.MathUtils.clamp(dy * 0.12, -4.5, 4.5);
  };

  const endDrag = () => {
    isDraggingRef.current = false;
  };

  return (
    <div
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onPointerLeave={endDrag}
      style={{ touchAction: 'pan-y' }}
      className="h-full w-full cursor-grab active:cursor-grabbing"
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 5.2], fov: 42 }}
        frameloop={reducedMotion ? 'demand' : active ? 'always' : 'demand'}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.25,
        }}
        onCreated={() => {
          requestAnimationFrame(() => onReady?.());
        }}
      >
        <ambientLight color="#143022" intensity={0.42} />
        <directionalLight position={[4, 5, 4]} color="#FFFFFF" intensity={2.4} />
        <directionalLight position={[-4.5, 2.5, 2.5]} color="#D7F36A" intensity={3.5} />
        <directionalLight position={[3.5, -3.5, -2]} color="#D7F36A" intensity={2.1} />

        {/* Procedural Studio Lighting & Electric-Lime Caustics Rig */}
        <Environment resolution={256} frames={1}>
          {/* Bright overhead white softbox strip */}
          <Lightformer
            form="rect"
            intensity={2.4}
            color="#FFFFFF"
            position={[0, 6, 2]}
            rotation={[Math.PI / 2, 0, 0]}
            scale={[10, 2.4, 1]}
          />
          {/* Left-top electric-lime rim strip */}
          <Lightformer
            form="rect"
            intensity={4.5}
            color="#D7F36A"
            position={[-6, 3.5, 2]}
            rotation={[0, Math.PI / 2.2, 0.25]}
            scale={[6, 1.8, 1]}
          />
          {/* Right-bottom electric-lime rim strip */}
          <Lightformer
            form="rect"
            intensity={4.5}
            color="#D7F36A"
            position={[6, -3.2, 1.5]}
            rotation={[0, -Math.PI / 2.2, -0.25]}
            scale={[6.5, 2.0, 1]}
          />
          {/* Warm cream edge kicker */}
          <Lightformer
            form="ring"
            intensity={1.5}
            color="#F4F1E9"
            position={[0, -2, -5]}
            scale={[6, 6, 1]}
          />
        </Environment>

        <PropellerSculpture
          isMobile={isMobile}
          reducedMotion={reducedMotion}
          active={active}
          pointerRef={pointerRef}
          dragVelRef={dragVelRef}
          isDraggingRef={isDraggingRef}
        />
      </Canvas>
    </div>
  );
}
