import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

const LOCAL_HDR_FILES = import.meta.glob('/public/hdr/studio.hdr');
const HAS_LOCAL_HDR = Object.keys(LOCAL_HDR_FILES).length > 0;

interface CssPalette {
  lime: string;
  ink: string;
  warmCanvas: string;
  pureWhite: string;
  softGraphite: string;
}

function readCssPalette(): CssPalette {
  if (typeof window === 'undefined') {
    return {
      lime: '#D7F36A',
      ink: '#141512',
      warmCanvas: '#F4F1E9',
      pureWhite: '#FFFFFF',
      softGraphite: '#272922',
    };
  }
  const styles = getComputedStyle(document.documentElement);
  const pick = (name: string, fallback: string) => styles.getPropertyValue(name).trim() || fallback;
  return {
    lime: pick('--color-electric-lime', '#D7F36A'),
    ink: pick('--color-ink', '#141512'),
    warmCanvas: pick('--color-warm-canvas', '#F4F1E9'),
    pureWhite: pick('--color-pure-white', '#FFFFFF'),
    softGraphite: pick('--color-soft-graphite', '#272922'),
  };
}

function applyCoverFit(texture: THREE.Texture, imageW: number, imageH: number, targetAspect: number) {
  const imageAspect = imageW / Math.max(1, imageH);
  texture.wrapS = THREE.ClampToEdgeWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  if (imageAspect > targetAspect) {
    const scaleX = targetAspect / imageAspect;
    texture.repeat.set(scaleX, 1);
    texture.offset.set((1 - scaleX) / 2, 0);
  } else {
    const scaleY = imageAspect / targetAspect;
    texture.repeat.set(1, scaleY);
    // Start at the top of tall scrolling images (OpenGL UV v=1 is image top)
    texture.offset.set(0, Math.max(0, 1 - scaleY));
  }
  texture.needsUpdate = true;
}

function createProceduralFallbackScreen(
  width: number,
  height: number,
  palette: CssPalette,
  isPhone: boolean
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = palette.ink;
    ctx.fillRect(0, 0, width, height);

    ctx.fillStyle = palette.lime;
    ctx.font = `700 ${isPhone ? 42 : 52}px "Space Grotesk", system-ui, sans-serif`;
    ctx.fillText('JUNXION.', Math.round(width * 0.08), Math.round(height * 0.14));

    ctx.fillStyle = palette.warmCanvas;
    ctx.font = `700 ${isPhone ? 68 : 88}px "Space Grotesk", system-ui, sans-serif`;
    ctx.fillText(
      isPhone ? 'Go live.' : 'Your project goes here.',
      Math.round(width * 0.08),
      Math.round(height * 0.44)
    );

    ctx.fillStyle = palette.lime;
    ctx.beginPath();
    const btnX = Math.round(width * 0.08);
    const btnY = Math.round(height * 0.54);
    const btnW = Math.round(width * (isPhone ? 0.64 : 0.4));
    const btnH = Math.round(height * (isPhone ? 0.1 : 0.13));
    ctx.roundRect(btnX, btnY, btnW, btnH, Math.round(btnH / 2));
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function useScreenTextureWithFallback(
  primaryUrl: string,
  fallbackUrl: string | null,
  targetAspect: number,
  palette: CssPalette,
  isPhone: boolean
): { texture: THREE.Texture; isScrollable: boolean; repeatY: number } {
  const proceduralFallback = useMemo(
    () =>
      createProceduralFallbackScreen(
        isPhone ? 540 : 1280,
        isPhone ? 1170 : 800,
        palette,
        isPhone
      ),
    [palette, isPhone]
  );

  const [loaded, setLoaded] = useState<{
    texture: THREE.Texture;
    isScrollable: boolean;
    repeatY: number;
  } | null>(null);

  useEffect(() => {
    let active = true;

    const loadUrl = (urlToTry: string, backupUrl: string | null) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        if (!active) return;
        const w = img.naturalWidth || img.width;
        const h = img.naturalHeight || img.height;
        const tex = new THREE.Texture(img);
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.minFilter = THREE.LinearMipmapLinearFilter;
        tex.magFilter = THREE.LinearFilter;
        tex.anisotropy = 4;
        applyCoverFit(tex, w, h, targetAspect);

        const imageAspect = w / Math.max(1, h);
        const repeatY = imageAspect < targetAspect ? imageAspect / targetAspect : 1;
        setLoaded({
          texture: tex,
          isScrollable: !isPhone && repeatY < 0.75,
          repeatY,
        });
      };
      img.onerror = () => {
        if (!active) return;
        if (backupUrl) {
          loadUrl(backupUrl, null);
        } else {
          setLoaded(null);
        }
      };
      img.src = urlToTry;
    };

    loadUrl(primaryUrl, fallbackUrl);

    return () => {
      active = false;
    };
  }, [primaryUrl, fallbackUrl, targetAspect, isPhone]);

  useEffect(() => {
    return () => {
      proceduralFallback.dispose();
    };
  }, [proceduralFallback]);

  useEffect(() => {
    return () => {
      loaded?.texture.dispose();
    };
  }, [loaded]);

  return (
    loaded ?? {
      texture: proceduralFallback,
      isScrollable: false,
      repeatY: 1,
    }
  );
}

type CardKind = 'reply' | 'inquiry' | 'performance';

function createGlassCardTexture(kind: CardKind, palette: CssPalette): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = kind === 'reply' ? 400 : 500;
  canvas.height = kind === 'reply' ? 116 : 240;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (kind === 'reply') {
      ctx.fillStyle = palette.lime;
      ctx.beginPath();
      ctx.arc(46, 58, 11, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = palette.pureWhite;
      ctx.font = '700 32px "Space Grotesk", system-ui, sans-serif';
      ctx.fillText('24h reply', 80, 69);
    } else if (kind === 'inquiry') {
      ctx.fillStyle = palette.lime;
      ctx.beginPath();
      ctx.arc(42, 48, 8, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = palette.lime;
      ctx.font = '700 21px "Space Grotesk", system-ui, sans-serif';
      ctx.fillText('NEW INQUIRY', 64, 56);

      ctx.fillStyle = palette.pureWhite;
      ctx.font = '700 27px "DM Sans", system-ui, sans-serif';
      ctx.fillText('Need a custom website', 32, 130);

      ctx.fillStyle = 'rgba(244, 241, 233, 0.80)';
      ctx.font = '500 21px "DM Sans", system-ui, sans-serif';
      ctx.fillText('Direct scope & fixed quote', 34, 180);
    } else {
      ctx.fillStyle = palette.pureWhite;
      ctx.font = '700 27px "Space Grotesk", system-ui, sans-serif';
      ctx.fillText('Performance', 36, 54);

      const barHeights = [52, 74, 94, 116, 138];
      barHeights.forEach((bh, idx) => {
        const bx = 42 + idx * 88;
        const by = 204 - bh;
        ctx.fillStyle = idx >= 3 ? palette.lime : 'rgba(244, 241, 233, 0.62)';
        ctx.fillRect(bx, by, 50, bh);
      });
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function FloatingGlassCard({
  kind,
  position,
  rotation,
  width,
  height,
  palette,
  floatPhase,
  reducedMotion,
}: {
  kind: CardKind;
  position: [number, number, number];
  rotation: [number, number, number];
  width: number;
  height: number;
  palette: CssPalette;
  floatPhase: number;
  reducedMotion: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const overlayTexture = useMemo(() => createGlassCardTexture(kind, palette), [kind, palette]);

  useEffect(() => {
    return () => {
      overlayTexture.dispose();
    };
  }, [overlayTexture]);

  useFrame(({ clock }) => {
    if (reducedMotion || !groupRef.current) return;
    const t = clock.getElapsedTime();
    groupRef.current.position.y = position[1] + Math.sin(t * 1.0 + floatPhase) * 0.03;
  });

  return (
    <group ref={groupRef} position={position} rotation={rotation}>
      <RoundedBox args={[width, height, 0.034]} radius={0.05} smoothness={4}>
        <meshPhysicalMaterial
          color={palette.ink}
          roughness={0.34}
          metalness={0.12}
          transparent
          opacity={0.9}
          clearcoat={0.25}
          clearcoatRoughness={0.45}
        />
      </RoundedBox>

      <mesh position={[0, 0, -0.02]}>
        <planeGeometry args={[width + 0.02, height + 0.02]} />
        <meshBasicMaterial color={palette.lime} transparent opacity={0.22} />
      </mesh>

      <mesh position={[0, 0, 0.02]}>
        <planeGeometry args={[width * 0.94, height * 0.9]} />
        <meshBasicMaterial map={overlayTexture} transparent />
      </mesh>
    </group>
  );
}

function ProceduralDevicesRig({
  isMobile,
  reducedMotion,
  isInView,
  onMobileSettled,
  palette,
}: {
  isMobile: boolean;
  reducedMotion: boolean;
  isInView: boolean;
  onMobileSettled: () => void;
  palette: CssPalette;
}) {
  const rigRef = useRef<THREE.Group>(null);
  const orbRef = useRef<THREE.Mesh>(null);
  const entranceRef = useRef(reducedMotion ? 1 : 0);
  const mobileNotifiedRef = useRef(false);
  const { size, camera } = useThree();

  const laptopAsset = useScreenTextureWithFallback(
    isMobile || reducedMotion ? '/mockups/screen-laptop.png' : '/mockups/screen-laptop-long.png',
    '/mockups/screen-laptop.png',
    16 / 10,
    palette,
    false
  );
  const phoneAsset = useScreenTextureWithFallback(
    '/mockups/screen-phone.png',
    null,
    9 / 19.5,
    palette,
    true
  );

  const metalMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: palette.ink,
        metalness: 0.72,
        roughness: 0.44,
      }),
    [palette.ink]
  );

  const keyboardDeckMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: palette.softGraphite,
        metalness: 0.45,
        roughness: 0.68,
      }),
    [palette.softGraphite]
  );

  useEffect(() => {
    return () => {
      metalMaterial.dispose();
      keyboardDeckMaterial.dispose();
    };
  }, [metalMaterial, keyboardDeckMaterial]);

  // Keep entire tight cluster centered and clear of navbar & all 4 canvas edges
  useEffect(() => {
    const aspect = size.width / Math.max(1, size.height);
    const fovRad = (34 * Math.PI) / 180;
    const vHalf = Math.tan(fovRad / 2);

    const halfWidthTarget = isMobile ? 1.72 : 2.3;
    const halfHeightTarget = isMobile ? 1.24 : 1.6;

    const reqZWidth = halfWidthTarget / (vHalf * aspect);
    const reqZHeight = halfHeightTarget / vHalf;

    camera.position.set(0, isMobile ? 0.14 : 0.22, Math.max(4.75, reqZWidth, reqZHeight));
    camera.updateProjectionMatrix();
  }, [size.width, size.height, isMobile, camera]);

  const baseYaw = -0.22;
  const maxSwayRad = (8 * Math.PI) / 180;
  const clusterScale = isMobile ? 1.12 : 1.16;

  useFrame(({ clock, pointer }, delta) => {
    if (!rigRef.current) return;

    if (reducedMotion || isMobile) {
      if (isMobile && !reducedMotion && entranceRef.current < 1) {
        entranceRef.current = Math.min(1, entranceRef.current + delta * 1.8);
        const eased = 1 - Math.pow(1 - entranceRef.current, 3);
        rigRef.current.scale.setScalar(clusterScale * (0.95 + eased * 0.05));
        rigRef.current.position.set(0.02, -0.04 - (1 - eased) * 0.08, 0);
        rigRef.current.rotation.set(0.12, baseYaw, 0);
        if (entranceRef.current >= 1 && !mobileNotifiedRef.current) {
          mobileNotifiedRef.current = true;
          onMobileSettled();
        }
        return;
      }

      rigRef.current.position.set(isMobile ? 0.02 : 0.02, -0.04, 0);
      rigRef.current.rotation.set(0.12, baseYaw, 0);
      rigRef.current.scale.setScalar(clusterScale);
      if (laptopAsset.isScrollable) {
        laptopAsset.texture.offset.y = Math.max(0, 1 - laptopAsset.repeatY);
      }
      return;
    }

    const t = clock.getElapsedTime();
    entranceRef.current = Math.min(1, entranceRef.current + delta * 1.5);
    const easedEntrance = 1 - Math.pow(1 - entranceRef.current, 3);

    rigRef.current.scale.setScalar(clusterScale * (0.95 + easedEntrance * 0.05));

    const floatY = Math.sin(t * 0.85) * 0.032;
    rigRef.current.position.y = -0.04 - (1 - easedEntrance) * 0.1 + floatY;
    rigRef.current.position.x = 0.02;

    const idleSway = Math.sin(t * 0.42) * 0.064;
    const pointerYaw = pointer.x * 0.055;
    const clampedYawOffset = THREE.MathUtils.clamp(idleSway + pointerYaw, -maxSwayRad, maxSwayRad);
    const targetRotY = baseYaw + clampedYawOffset;
    const targetRotX = 0.12 - pointer.y * 0.035;

    rigRef.current.rotation.y = THREE.MathUtils.lerp(rigRef.current.rotation.y, targetRotY, 0.06);
    rigRef.current.rotation.x = THREE.MathUtils.lerp(rigRef.current.rotation.x, targetRotX, 0.06);

    // Gentle eased 25s website scroll inside laptop screen (desktop in-view only)
    if (laptopAsset.isScrollable && isInView) {
      const cycle = (t % 25) / 25;
      const easedScroll = 0.5 - 0.5 * Math.cos(cycle * Math.PI * 2);
      const maxOffset = Math.max(0, 1 - laptopAsset.repeatY);
      laptopAsset.texture.offset.y = maxOffset * (1 - easedScroll);
    }

    if (orbRef.current) {
      orbRef.current.position.x = Math.sin(t * 0.48) * 1.02;
      orbRef.current.position.y = 0.52 + Math.cos(t * 0.72) * 0.18;
      orbRef.current.position.z = -1.7 + Math.cos(t * 0.48) * 0.22;
    }
  });

  const lidOpenBackwardRad = (-15 * Math.PI) / 180;
  const smoothness = isMobile ? 2 : 4;

  return (
    <>
      <ambientLight intensity={0.5} color={palette.warmCanvas} />
      <directionalLight position={[4.5, 5.5, 4.2]} intensity={1.95} color="#FFF8EC" />
      <directionalLight position={[-4.5, 3.0, -3.5]} intensity={1.15} color="#DCE7F4" />
      <pointLight position={[0.2, 0.9, -2.1]} intensity={2.4} distance={9} color={palette.lime} />

      {HAS_LOCAL_HDR && (
        <Suspense fallback={null}>
          <Environment files="/hdr/studio.hdr" />
        </Suspense>
      )}

      {/* Single Orbiting Lime Orb Behind Devices */}
      <mesh ref={orbRef} position={[0.4, 0.52, -1.7]}>
        <sphereGeometry args={isMobile ? [0.22, 16, 16] : [0.22, 36, 36]} />
        <meshStandardMaterial
          color={palette.lime}
          emissive={palette.lime}
          emissiveIntensity={0.28}
          roughness={0.32}
          metalness={0.18}
        />
      </mesh>

      <group ref={rigRef} position={[0.02, -0.04, 0]} rotation={[0.12, baseYaw, 0]}>
        {/* Matte Near-Black Aluminium Laptop */}
        <group position={[-0.1, -0.38, 0]}>
          <RoundedBox args={[2.3, 0.066, 1.56]} radius={0.03} smoothness={smoothness} material={metalMaterial} />

          <mesh position={[0, 0.035, -0.11]} rotation={[-Math.PI / 2, 0, 0]} material={keyboardDeckMaterial}>
            <planeGeometry args={[1.96, 0.75]} />
          </mesh>

          <mesh position={[0, 0.035, 0.46]} rotation={[-Math.PI / 2, 0, 0]} material={keyboardDeckMaterial}>
            <planeGeometry args={[0.7, 0.4]} />
          </mesh>

          <group position={[0, 0.033, -0.77]} rotation={[lidOpenBackwardRad, 0, 0]}>
            <RoundedBox
              args={[2.3, 1.44, 0.038]}
              position={[0, 0.72, 0]}
              radius={0.024}
              smoothness={smoothness}
              material={metalMaterial}
            />

            <mesh position={[0, 0.73, 0.021]}>
              <planeGeometry args={[2.18, 1.3625]} />
              <meshBasicMaterial map={laptopAsset.texture} toneMapped={false} />
            </mesh>
          </group>
        </group>

        {/* Matte Near-Black Phone Positioned Front-Right */}
        <group position={[1.08, -0.06, 0.56]} rotation={[-0.06, -0.2, 0]}>
          <RoundedBox args={[0.48, 1.02, 0.044]} radius={0.045} smoothness={smoothness} material={metalMaterial} />

          <mesh position={[0, 0, 0.024]}>
            <planeGeometry args={[0.415, 0.899]} />
            <meshBasicMaterial map={phoneAsset.texture} toneMapped={false} />
          </mesh>
        </group>

        {/* Floating Smoked-Glass Cards (Desktop only; omitted cleanly on mobile) */}
        {!isMobile && (
          <>
            <FloatingGlassCard
              kind="reply"
              width={0.76}
              height={0.22}
              position={[-0.9, 0.78, 0.34]}
              rotation={[0.02, 0.16, 0]}
              palette={palette}
              floatPhase={0.9}
              reducedMotion={reducedMotion}
            />
            <FloatingGlassCard
              kind="inquiry"
              width={0.92}
              height={0.42}
              position={[-0.78, -0.5, 0.9]}
              rotation={[-0.03, 0.15, 0]}
              palette={palette}
              floatPhase={2.1}
              reducedMotion={reducedMotion}
            />
            <FloatingGlassCard
              kind="performance"
              width={0.84}
              height={0.4}
              position={[0.94, 0.76, 0.12]}
              rotation={[0.02, -0.14, 0]}
              palette={palette}
              floatPhase={3.2}
              reducedMotion={reducedMotion}
            />
          </>
        )}
      </group>
    </>
  );
}

export default function HeroDeviceShowcase3D({
  isMobile,
  reducedMotion,
}: {
  isMobile: boolean;
  reducedMotion: boolean;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(true);
  const [mobileSettled, setMobileSettled] = useState(false);
  const palette = useMemo(() => readCssPalette(), []);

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

  const shouldAnimateFrames = isInView && !reducedMotion && !(isMobile && mobileSettled);

  return (
    <div
      ref={hostRef}
      role="img"
      aria-label="3D website showcase displaying custom desktop and mobile preview"
      className="h-[400px] w-full sm:h-[440px] lg:h-[600px]"
    >
      <Canvas
        dpr={[1, isMobile ? 1 : 1.75]}
        frameloop={shouldAnimateFrames ? 'always' : 'demand'}
        camera={{ position: [0, 0.22, 5.2], fov: 34 }}
        gl={{ antialias: !isMobile, alpha: true, powerPreference: 'high-performance' }}
      >
        <ProceduralDevicesRig
          isMobile={isMobile}
          reducedMotion={reducedMotion}
          isInView={isInView}
          onMobileSettled={() => setMobileSettled(true)}
          palette={palette}
        />
      </Canvas>
    </div>
  );
}
