import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';

interface PropellerSculptureProps {
  tier: 'desktop' | 'tablet' | 'mobile';
  reducedMotion: boolean;
  active: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  dragVelRef: React.MutableRefObject<{ x: number; y: number }>;
  isDraggingRef: React.MutableRefObject<boolean>;
  jiggleRef: React.MutableRefObject<number>;
}

const FRESNEL_VERTEX = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying vec3 vLocalPos;
  void main() {
    vLocalPos = position;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vViewPos = -mvPos.xyz;
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const FRESNEL_FRAGMENT = /* glsl */ `
  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying vec3 vLocalPos;
  void main() {
    vec3 N = normalize(vNormal);
    vec3 V = normalize(vViewPos);
    float fresnel = pow(1.0 - max(abs(dot(N, V)), 0.0), 2.75);
    float sharpRim = pow(1.0 - max(abs(dot(N, V)), 0.0), 5.2);

    // Subtle shifting caustic blend between cool crystal white & electric lime #D7F36A
    float wave = 0.5 + 0.5 * sin(vLocalPos.y * 2.1 + vLocalPos.x * 1.4 - uTime * 1.15);
    vec3 lime = vec3(0.843, 0.953, 0.416);
    vec3 crystal = vec3(0.96, 0.98, 0.95);
    vec3 rimCol = mix(crystal, lime, smoothstep(0.28, 0.82, wave));

    // Top-right overhead specular highlight streak
    float topSpec = pow(max(dot(N, normalize(vec3(0.3, 0.9, 0.5))), 0.0), 9.0) * 0.6;
    vec3 color = rimCol * (fresnel * 0.9 + sharpRim * 0.95) + crystal * topSpec;
    float alpha = clamp(fresnel * 0.72 + sharpRim * 0.65 + topSpec * 0.35, 0.0, 0.92);

    gl_FragColor = vec4(color, alpha);
  }
`;

function PropellerSculpture({
  tier,
  reducedMotion,
  active,
  pointerRef,
  dragVelRef,
  isDraggingRef,
  jiggleRef,
}: PropellerSculptureProps) {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const timeRef = useRef(0);
  const rotZRef = useRef(0.35);
  const rotYRef = useRef(-0.48);
  const rotXRef = useRef(0.18);
  const { invalidate } = useThree();

  const isMobile = tier === 'mobile';
  const baseScale = tier === 'desktop' ? 1.18 : tier === 'tablet' ? 0.95 : 0.76;

  const { outerGeo, coreGeo, rimGeo, fresnelMat } = useMemo(() => {
    const tubSeg = isMobile ? 140 : 240;
    const radSeg = isMobile ? 32 : 48;
    const geo = new THREE.TorusKnotGeometry(1.45, 0.34, tubSeg, radSeg, 2, 3);
    const innerGeo = new THREE.TorusKnotGeometry(1.45, 0.24, isMobile ? 120 : 180, isMobile ? 24 : 32, 2, 3);
    const shellGeo = new THREE.TorusKnotGeometry(1.45, 0.344, isMobile ? 140 : 220, isMobile ? 32 : 44, 2, 3);
    const shaderMat = new THREE.ShaderMaterial({
      vertexShader: FRESNEL_VERTEX,
      fragmentShader: FRESNEL_FRAGMENT,
      uniforms: {
        uTime: { value: 0 },
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.FrontSide,
    });
    return { outerGeo: geo, coreGeo: innerGeo, rimGeo: shellGeo, fresnelMat: shaderMat };
  }, [isMobile]);

  useEffect(() => {
    return () => {
      outerGeo.dispose();
      coreGeo.dispose();
      rimGeo.dispose();
      fresnelMat.dispose();
    };
  }, [outerGeo, coreGeo, rimGeo, fresnelMat]);

  useEffect(() => {
    if (groupRef.current && reducedMotion) {
      groupRef.current.rotation.set(0.22, -0.45, 0.34);
      groupRef.current.position.set(0, 0.08, 0);
      groupRef.current.scale.setScalar(baseScale);
      invalidate();
    }
  }, [reducedMotion, baseScale, invalidate]);

  useFrame((_, rawDelta) => {
    const group = groupRef.current;
    if (!group || reducedMotion || !active) return;

    const delta = Math.min(rawDelta, 0.05);
    timeRef.current += delta;
    const t = timeRef.current;
    fresnelMat.uniforms.uTime.value = t;

    // 1. Continuous hypnotic propeller spin + smooth drag inertia decay (0.94 per ~16ms frame)
    rotZRef.current += delta * 0.46 + dragVelRef.current.x * delta;
    rotYRef.current += delta * 0.24 + dragVelRef.current.y * delta;

    const dragDecay = Math.pow(0.94, delta * 60);
    dragVelRef.current.x *= dragDecay;
    dragVelRef.current.y *= dragDecay;

    // 2. Organic waving & floating bob + 3. Elastic hover/nudge jiggle
    jiggleRef.current *= Math.exp(-delta * 6.5);
    const jiggleWave = Math.sin(t * 14) * jiggleRef.current * 0.06;

    const waveX = Math.sin(t * 0.85) * 0.28 + pointerRef.current.y * 0.26 + jiggleWave;
    const targetYOffset = pointerRef.current.x * 0.32;
    rotXRef.current = THREE.MathUtils.lerp(
      rotXRef.current,
      waveX,
      isDraggingRef.current ? 0.2 : 0.075
    );

    group.rotation.x = rotXRef.current;
    group.rotation.y = rotYRef.current + targetYOffset * 0.35;
    group.rotation.z = rotZRef.current;
    group.position.y = 0.08 + Math.sin(t * 1.1) * 0.12;

    const breathe = 1 + Math.sin(t * 1.45) * 0.032 + jiggleWave * 0.45;
    group.scale.set(
      baseScale * breathe,
      baseScale * (1 + Math.sin(t * 1.45 + 0.8) * 0.024 - jiggleWave * 0.25),
      baseScale * breathe
    );

    if (coreRef.current) {
      const mat = coreRef.current.material as THREE.MeshPhysicalMaterial;
      mat.emissiveIntensity = 0.55 + Math.sin(t * 1.9) * 0.16;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0.08, 0]} scale={baseScale} rotation={[0.18, -0.48, 0.35]}>
      {/* Internal electric-lime caustic core ribbon */}
      <mesh ref={coreRef} geometry={coreGeo} scale={0.93}>
        <meshPhysicalMaterial
          color="#141512"
          emissive="#D7F36A"
          emissiveIntensity={0.55}
          roughness={0.12}
          metalness={0.3}
          transparent
          opacity={0.38}
          depthWrite={false}
        />
      </mesh>

      {/* Outer liquid smoked-crystal glass sculpture (zero wireframe) */}
      <mesh geometry={outerGeo}>
        <meshPhysicalMaterial
          color="#1b1f18"
          metalness={0.42}
          roughness={0.05}
          transmission={isMobile ? 0.38 : 0.62}
          thickness={2.2}
          ior={1.58}
          attenuationColor="#d7f36a"
          attenuationDistance={2.8}
          clearcoat={1.0}
          clearcoatRoughness={0.03}
          iridescence={0.85}
          iridescenceIOR={1.38}
          envMapIntensity={2.6}
          reflectivity={1.0}
        />
      </mesh>

      {/* Silky Blender/Octane Fresnel crystal-white & electric-lime edge caustic sheen */}
      <mesh geometry={rimGeo} material={fresnelMat} scale={1.006} />
    </group>
  );
}

interface HeroPropeller3DProps {
  tier: 'desktop' | 'tablet' | 'mobile';
  reducedMotion: boolean;
  active: boolean;
  onReady?: () => void;
}

export default function HeroPropeller3D({
  tier,
  reducedMotion,
  active,
  onReady,
}: HeroPropeller3DProps) {
  const pointerRef = useRef({ x: 0, y: 0 });
  const dragVelRef = useRef({ x: 0, y: 0 });
  const isDraggingRef = useRef(false);
  const lastDragRef = useRef({ x: 0, y: 0 });
  const jiggleRef = useRef(0);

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

  const handlePointerEnter = () => {
    jiggleRef.current = Math.min(1, jiggleRef.current + 0.55);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = true;
    jiggleRef.current = Math.min(1.2, jiggleRef.current + 0.85);
    lastDragRef.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - lastDragRef.current.x;
    const dy = e.clientY - lastDragRef.current.y;
    lastDragRef.current = { x: e.clientX, y: e.clientY };
    dragVelRef.current.x = THREE.MathUtils.clamp(dx * 0.14, -5.5, 5.5);
    dragVelRef.current.y = THREE.MathUtils.clamp(dy * 0.14, -5.5, 5.5);
  };

  const endDrag = () => {
    isDraggingRef.current = false;
  };

  return (
    <div
      onPointerEnter={handlePointerEnter}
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
        camera={{ position: [0, 0, 4.7], fov: 42 }}
        frameloop={reducedMotion ? 'demand' : active ? 'always' : 'demand'}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.3,
        }}
        onCreated={() => {
          requestAnimationFrame(() => onReady?.());
        }}
      >
        <ambientLight color="#1e2a18" intensity={0.45} />
        <directionalLight position={[4, 5.5, 4]} color="#FFFFFF" intensity={2.6} />
        <directionalLight position={[-4.5, 3, -1]} color="#D7F36A" intensity={3.5} />
        <directionalLight position={[4, -3.5, -1.5]} color="#D7F36A" intensity={2.4} />

        {/* High-Contrast Studio Lightformer Rig (Octane/Blender crystal reflections) */}
        <Environment resolution={256} frames={1}>
          {/* Bright white overhead curved softbox strip */}
          <Lightformer
            form="rect"
            intensity={4.8}
            color="#FFFFFF"
            position={[0, 6, 3]}
            rotation={[Math.PI / 2.2, 0, 0]}
            scale={[10, 2, 1]}
          />
          {/* Crisp side chrome-white specular strip */}
          <Lightformer
            form="rect"
            intensity={3.6}
            color="#FFFFFF"
            position={[5.5, 1.5, 3]}
            rotation={[0, -Math.PI / 2.4, 0.12]}
            scale={[4, 1.2, 1]}
          />
          {/* Left-top bold electric-lime rim strip */}
          <Lightformer
            form="rect"
            intensity={7.5}
            color="#D7F36A"
            position={[-6, 3, -2]}
            rotation={[0, Math.PI / 2.1, 0.25]}
            scale={[6.5, 1.8, 1]}
          />
          {/* Right-bottom bold electric-lime rim strip */}
          <Lightformer
            form="rect"
            intensity={7.5}
            color="#D7F36A"
            position={[6, -3, -2]}
            rotation={[0, -Math.PI / 2.1, -0.25]}
            scale={[6.5, 1.8, 1]}
          />
          {/* Warm cream bottom kicker */}
          <Lightformer
            form="ring"
            intensity={2.4}
            color="#F4F1E9"
            position={[0, -6, 2]}
            rotation={[-Math.PI / 2, 0, 0]}
            scale={[7, 7, 1]}
          />
        </Environment>

        <PropellerSculpture
          tier={tier}
          reducedMotion={reducedMotion}
          active={active}
          pointerRef={pointerRef}
          dragVelRef={dragVelRef}
          isDraggingRef={isDraggingRef}
          jiggleRef={jiggleRef}
        />
      </Canvas>
    </div>
  );
}
