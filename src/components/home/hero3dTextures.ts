import { useEffect, useMemo, useState } from 'react';
import * as THREE from 'three';

export interface CssPalette {
  lime: string;
  ink: string;
  warmCanvas: string;
  pureWhite: string;
  softGraphite: string;
}

/** Neutral material constants (chassis greys/blacks only; brand accent comes strictly from CSS token). */
export const HARDWARE_COLORS = {
  spaceBlack: '#1d1f1b',
  spaceBlackLightEdge: '#3a3e35',
  recessedWell: '#0f100d',
  keycapBody: '#34382f',
  trackpadSurface: '#1b1d18',
  titaniumBand: '#4b4e47',
  darkRearGlass: '#161814',
  chromeEmblem: '#dde1d6',
  studioWarmLight: '#fff7eb',
  studioCoolStrip: '#e4efff',
  studioBounce: '#efeae0',
  screenLightSoft: '#ffffff',
  softShadowBlack: '#141512',
} as const;

export function resolveLimeToken(): CssPalette {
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

/** Repeatable sandblasted aluminium bump + micro-roughness variation textures. */
export function createSandblastedMaps(): {
  roughnessMap: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const size = 256;

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rCtx = roughCanvas.getContext('2d');

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d');

  if (rCtx && bCtx) {
    const rImg = rCtx.createImageData(size, size);
    const bImg = bCtx.createImageData(size, size);
    // Deterministic pseudo-random PRNG so frame textures look clean without GC churn
    let seed = 1337;
    const nextRand = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };

    for (let i = 0; i < size * size; i += 1) {
      const idx = i * 4;
      const fine = nextRand();
      const grain = nextRand();
      // Roughness multiplier around 0.84..1.0 to keep anodised variation realistic
      const rVal = Math.round(214 + fine * 41);
      const bVal = Math.round(112 + grain * 32);

      rImg.data[idx] = rVal;
      rImg.data[idx + 1] = rVal;
      rImg.data[idx + 2] = rVal;
      rImg.data[idx + 3] = 255;

      bImg.data[idx] = bVal;
      bImg.data[idx + 1] = bVal;
      bImg.data[idx + 2] = bVal;
      bImg.data[idx + 3] = 255;
    }

    rCtx.putImageData(rImg, 0, 0);
    bCtx.putImageData(bImg, 0, 0);
  }

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.repeat.set(3, 3);
  roughnessMap.needsUpdate = true;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(4, 4);
  bumpMap.needsUpdate = true;

  return { roughnessMap, bumpMap };
}

/** Crisp speaker grille micro-perforation texture flanking keyboard well. */
export function createSpeakerGrilleTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, 64, 256);
    for (let y = 8; y < 248; y += 8) {
      const offset = (y / 8) % 2 === 0 ? 0 : 4;
      for (let x = 8 + offset; x < 56; x += 8) {
        ctx.fillStyle = 'rgba(10, 11, 9, 0.92)';
        ctx.beginPath();
        ctx.arc(x, y, 1.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(220, 224, 214, 0.22)';
        ctx.lineWidth = 0.6;
        ctx.stroke();
      }
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/** Soft diagonal screen sheen highlight texture whose offset slides when devices tilt. */
export function createScreenSheenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 256, 256);
    grad.addColorStop(0.0, 'rgba(255, 255, 255, 0.0)');
    grad.addColorStop(0.32, 'rgba(255, 255, 255, 0.02)');
    grad.addColorStop(0.47, 'rgba(255, 255, 255, 0.24)');
    grad.addColorStop(0.52, 'rgba(255, 255, 255, 0.30)');
    grad.addColorStop(0.60, 'rgba(255, 255, 255, 0.04)');
    grad.addColorStop(1.0, 'rgba(255, 255, 255, 0.0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Baked elliptical radial shadow tinted from the page ink token (zero shadow map overhead). */
export function createGroundShadowTexture(inkHex: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const c = new THREE.Color(inkHex);
    const r = Math.round(c.r * 255);
    const g = Math.round(c.g * 255);
    const b = Math.round(c.b * 255);

    const grad = ctx.createRadialGradient(128, 128, 8, 128, 128, 124);
    grad.addColorStop(0.0, `rgba(${r}, ${g}, ${b}, 0.28)`);
    grad.addColorStop(0.38, `rgba(${r}, ${g}, ${b}, 0.16)`);
    grad.addColorStop(0.7, `rgba(${r}, ${g}, ${b}, 0.05)`);
    grad.addColorStop(1.0, `rgba(${r}, ${g}, ${b}, 0.0)`);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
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

export function useScreenTextureWithFallback(
  primaryUrl: string,
  targetAspect: number,
  palette: CssPalette,
  isPhone: boolean
): THREE.Texture {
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

  const [loadedTexture, setLoadedTexture] = useState<THREE.Texture | null>(null);

  useEffect(() => {
    let active = true;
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
      setLoadedTexture(tex);
    };
    img.onerror = () => {
      if (!active) return;
      setLoadedTexture(null);
    };
    img.src = primaryUrl;

    return () => {
      active = false;
    };
  }, [primaryUrl, targetAspect]);

  useEffect(() => {
    return () => {
      proceduralFallback.dispose();
    };
  }, [proceduralFallback]);

  useEffect(() => {
    return () => {
      loadedTexture?.dispose();
    };
  }, [loadedTexture]);

  return loadedTexture ?? proceduralFallback;
}

function createCanvasLogoMark(palette: CssPalette): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 96;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, 512, 96);
    ctx.fillStyle = palette.pureWhite;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '800 64px "Space Grotesk", system-ui, sans-serif';
    ctx.fillText('JUNXION.', 256, 48);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/** Loads /images/junxion-logo.png as a crisp alpha mask for metallic lid/phone back emblem. */
export function useBrandBackMarkTexture(palette: CssPalette): THREE.Texture {
  const canvasFallback = useMemo(() => createCanvasLogoMark(palette), [palette]);
  const [logoTex, setLogoTex] = useState<THREE.Texture | null>(null);

  useEffect(() => {
    let active = true;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      if (!active) return;
      const w = img.naturalWidth || 691;
      const h = img.naturalHeight || 102;
      const offscreen = document.createElement('canvas');
      offscreen.width = w;
      offscreen.height = h;
      const ctx = offscreen.getContext('2d');
      if (ctx) {
        ctx.drawImage(img, 0, 0, w, h);
        // Convert dark wordmark alpha pixels cleanly to crisp white/silver mask
        ctx.globalCompositeOperation = 'source-in';
        ctx.fillStyle = HARDWARE_COLORS.chromeEmblem;
        ctx.fillRect(0, 0, w, h);
      }
      const tex = new THREE.CanvasTexture(offscreen);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 4;
      setLogoTex(tex);
    };
    img.onerror = () => {
      if (!active) return;
      setLogoTex(null);
    };
    img.src = '/images/junxion-logo.png';

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => () => canvasFallback.dispose(), [canvasFallback]);
  useEffect(() => () => logoTex?.dispose(), [logoTex]);

  return logoTex ?? canvasFallback;
}

export type CardKind = 'reply' | 'inquiry' | 'performance';

function renderGlassCardCanvas(kind: CardKind, palette: CssPalette): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  // 2x retina canvas resolution so typography stays crisp at every camera angle
  canvas.width = kind === 'reply' ? 800 : 1000;
  canvas.height = kind === 'reply' ? 232 : 480;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.scale(2, 2);
    const logicalW = canvas.width / 2;
    const logicalH = canvas.height / 2;
    ctx.clearRect(0, 0, logicalW, logicalH);

    if (kind === 'reply') {
      ctx.fillStyle = palette.lime;
      ctx.beginPath();
      ctx.arc(46, 58, 11, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = palette.pureWhite;
      ctx.font = '700 32px "Space Grotesk", system-ui, sans-serif';
      ctx.fillText('24h reply', 78, 69);
    } else if (kind === 'inquiry') {
      ctx.fillStyle = palette.lime;
      ctx.beginPath();
      ctx.arc(42, 48, 8, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = palette.lime;
      ctx.font = '700 20px "Space Grotesk", system-ui, sans-serif';
      ctx.fillText('NEW INQUIRY', 64, 55);

      ctx.fillStyle = palette.pureWhite;
      ctx.font = '700 28px "DM Sans", system-ui, sans-serif';
      ctx.fillText('Need a custom website', 34, 128);

      ctx.fillStyle = 'rgba(244, 241, 233, 0.82)';
      ctx.font = '500 21px "DM Sans", system-ui, sans-serif';
      ctx.fillText('Direct scope & fixed quote', 34, 178);
    } else {
      ctx.fillStyle = palette.pureWhite;
      ctx.font = '700 28px "Space Grotesk", system-ui, sans-serif';
      ctx.fillText('Performance', 38, 54);

      const barHeights = [52, 74, 94, 116, 138];
      barHeights.forEach((bh, idx) => {
        const bx = 42 + idx * 88;
        const by = 204 - bh;
        ctx.fillStyle = idx >= 3 ? palette.lime : 'rgba(244, 241, 233, 0.58)';
        ctx.beginPath();
        ctx.roundRect(bx, by, 50, bh, 6);
        ctx.fill();
      });
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/** Generates 2x floating glass card textures once document.fonts.ready resolves. */
export function useGlassCardTexture(kind: CardKind, palette: CssPalette): THREE.Texture {
  const [fontsReadyTick, setFontsReadyTick] = useState(0);

  useEffect(() => {
    let active = true;
    if (typeof document !== 'undefined' && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (active) setFontsReadyTick((n) => n + 1);
      });
    }
    return () => {
      active = false;
    };
  }, []);

  const texture = useMemo(
    () => renderGlassCardCanvas(kind, palette),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [kind, palette, fontsReadyTick]
  );

  useEffect(() => {
    return () => {
      texture.dispose();
    };
  }, [texture]);

  return texture;
}
