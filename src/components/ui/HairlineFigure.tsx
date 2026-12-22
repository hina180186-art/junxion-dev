import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { useReducedMotion } from '../MotionPrimitives';

export type HairlineKind =
  | 'build'
  | 'brand'
  | 'grow'
  | 'pillars'
  | 'conduit'
  | 'routing'
  | 'quoting'
  | 'included'
  | 'process'
  | 'work-frames';

export interface HairlineFigureProps {
  kind: HairlineKind;
  /** Optional external active index (syncs with sibling tabs/buttons/counts cleanly) */
  externalActive?: number | null;
  /** Optional compact corner label outside SVG when active index is pinned or at rest */
  restLabel?: string;
  /** Compact variant trims vertical padding for dense cards (e.g. Home pillar cards) */
  compact?: boolean;
  /** Optional borderless treatment when nested inside an existing dark card */
  borderless?: boolean;
  /** Optional readout strip below SVG (hidden by default for clean minimal craft) */
  showReadout?: boolean;
  /** Optional accessible title */
  ariaLabel?: string;
  className?: string;
}

interface Pt2 {
  x: number;
  y: number;
}

const COS30 = Math.sqrt(3) / 2;
const VIEW_W = 400;
const VIEW_H = 320;
// High-contrast legibility on #141512 Ink surfaces (#DDDAD0 @ 40% structural, 22% secondary, #D7F36A active)
const STROKE_REST = 'rgba(221, 218, 208, 0.40)';
const STROKE_CREASE = 'rgba(221, 218, 208, 0.22)';
const STROKE_GUIDE = 'rgba(221, 218, 208, 0.22)';
const STROKE_LIME = '#D7F36A';
const FILL_SOLID = '#141512';
const FILL_TOP = '#1B1D18';

function clamp(v: number, min: number, max: number): number {
  return v < min ? min : v > max ? max : v;
}

function easeExpoOut(t: number): number {
  // Approximate cubic-bezier(0.32, 0.72, 0, 1) cleanly & monotonically on [0, 1]
  const u = clamp(t, 0, 1);
  return 1 - Math.pow(1 - u, 3.6);
}

function projectIso(
  x: number,
  y: number,
  z: number,
  cx: number,
  cy: number,
  scale: number
): Pt2 {
  return {
    x: cx + (x - y) * COS30 * scale,
    y: cy + (x + y) * 0.5 * scale - z * scale,
  };
}

function sampleRRect(
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  radius: number,
  steps = 4
): Pt2[] {
  const w = Math.abs(x1 - x0);
  const h = Math.abs(y1 - y0);
  const r = Math.min(radius, w * 0.45, h * 0.45);
  const pts: Pt2[] = [];
  const corners = [
    { cx: x1 - r, cy: y0 + r, start: -Math.PI / 2, end: 0 },
    { cx: x1 - r, cy: y1 - r, start: 0, end: Math.PI / 2 },
    { cx: x0 + r, cy: y1 - r, start: Math.PI / 2, end: Math.PI },
    { cx: x0 + r, cy: y0 + r, start: Math.PI, end: Math.PI * 1.5 },
  ];
  for (const c of corners) {
    for (let i = 0; i <= steps; i++) {
      const a = c.start + ((c.end - c.start) * i) / steps;
      pts.push({ x: c.cx + Math.cos(a) * r, y: c.cy + Math.sin(a) * r });
    }
  }
  return pts;
}

function rotatePt(p: Pt2, ox: number, oy: number, deg: number): Pt2 {
  if (!deg) return p;
  const rad = (deg * Math.PI) / 180;
  const c = Math.cos(rad);
  const s = Math.sin(rad);
  const dx = p.x - ox;
  const dy = p.y - oy;
  return { x: ox + dx * c - dy * s, y: oy + dx * s + dy * c };
}

function convexHull(points: Pt2[]): Pt2[] {
  if (points.length <= 3) return points;
  const sorted = [...points].sort((a, b) => (a.x === b.x ? a.y - b.y : a.x - b.x));
  const cross = (o: Pt2, a: Pt2, b: Pt2) =>
    (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);

  const lower: Pt2[] = [];
  for (const p of sorted) {
    while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], p) <= 0) {
      lower.pop();
    }
    lower.push(p);
  }
  const upper: Pt2[] = [];
  for (let i = sorted.length - 1; i >= 0; i--) {
    const p = sorted[i];
    while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], p) <= 0) {
      upper.pop();
    }
    upper.push(p);
  }
  lower.pop();
  upper.pop();
  return lower.concat(upper);
}

function ptsToPath(pts: Pt2[], closed: boolean): string {
  if (!pts.length) return '';
  let d = `M${pts[0].x.toFixed(1)},${pts[0].y.toFixed(1)}`;
  for (let i = 1; i < pts.length; i++) {
    d += `L${pts[i].x.toFixed(1)},${pts[i].y.toFixed(1)}`;
  }
  if (closed) d += 'Z';
  return d;
}

interface SolidGeomPaths {
  silPath: string;
  topPath: string;
  creasePath: string;
  notchPath?: string;
}

interface SolidBoxInput {
  x0: number;
  y0: number;
  x1: number;
  y1: number;
  z0: number;
  z1: number;
  r?: number;
  bevel?: number;
  rotDeg?: number;
  pivot?: Pt2;
  notchCorner?: boolean;
}

function buildSolidPaths(
  box: SolidBoxInput,
  cx: number,
  cy: number,
  scale: number
): SolidGeomPaths {
  const r = box.r ?? 8;
  const bevel = box.bevel ?? 2.2;
  const rot = box.rotDeg ?? 0;
  const px = box.pivot?.x ?? (box.x0 + box.x1) / 2;
  const py = box.pivot?.y ?? (box.y0 + box.y1) / 2;

  const base2d = sampleRRect(box.x0, box.y0, box.x1, box.y1, r, 4).map((p) =>
    rotatePt(p, px, py, rot)
  );
  const top2d = base2d;
  const inner2d = sampleRRect(
    box.x0 + bevel,
    box.y0 + bevel,
    box.x1 - bevel,
    box.y1 - bevel,
    Math.max(1.5, r - bevel),
    4
  ).map((p) => rotatePt(p, px, py, rot));

  const botScreen = base2d.map((p) => projectIso(p.x, p.y, box.z0, cx, cy, scale));
  const topScreen = top2d.map((p) => projectIso(p.x, p.y, box.z1, cx, cy, scale));
  const hull = convexHull(botScreen.concat(topScreen));

  // Front inner crease picks vertices on the camera-facing side (highest screen y + lower-right arc)
  const frontArc = inner2d
    .map((p) => projectIso(p.x, p.y, box.z1, cx, cy, scale))
    .filter((_, idx) => idx >= 3 && idx <= inner2d.length - 4);

  let notchPath: string | undefined;
  if (box.notchCorner) {
    const nx0 = box.x0 + 8;
    const ny0 = box.y0 + 8;
    const nw = Math.min(26, (box.x1 - box.x0) * 0.28);
    const nh = Math.min(10, (box.y1 - box.y0) * 0.16);
    const nPts = sampleRRect(nx0, ny0, nx0 + nw, ny0 + nh, 2.5, 2)
      .map((p) => rotatePt(p, px, py, rot))
      .map((p) => projectIso(p.x, p.y, box.z1 + 0.3, cx, cy, scale));
    notchPath = ptsToPath(nPts, true);
  }

  return {
    silPath: ptsToPath(hull, true),
    topPath: ptsToPath(topScreen, true),
    creasePath: frontArc.length >= 2 ? ptsToPath(frontArc, false) : '',
    notchPath,
  };
}

interface ItemSpec {
  id: string;
  label: string;
  restHit: Pt2;
}

interface FigureSceneSpec {
  cx: number;
  cy: number;
  scale: number;
  items: ItemSpec[];
  compute: (
    hoverBlend: number[],
    pxNorm: number,
    pyNorm: number,
    activeIdx: number
  ) => {
    guides: string[];
    solids: Array<{
      geom: SolidGeomPaths;
      isActive: boolean;
    }>;
  };
}

function getFigureSpec(kind: HairlineKind): FigureSceneSpec {
  if (kind === 'build') {
    const cx = 200;
    const cy = 188;
    const scale = 1.06;
    const plates = [
      { x0: -68, y0: -52, x1: 68, y1: 38, z0: 0, z1: 11, label: 'layer 01' },
      { x0: -58, y0: -42, x1: 58, y1: 32, z0: 19, z1: 29, label: 'layer 02' },
      { x0: -48, y0: -32, x1: 48, y1: 26, z0: 37, z1: 47, label: 'layer 03' },
    ];
    return {
      cx,
      cy,
      scale,
      items: plates.map((p, i) => ({
        id: `build-${i}`,
        label: p.label,
        restHit: projectIso(0, 0, p.z1, cx, cy, scale),
      })),
      compute: (blends, pxNorm, pyNorm, activeIdx) => {
        const g1 = [
          projectIso(-76, -60, -2, cx, cy, scale),
          projectIso(76, -60, -2, cx, cy, scale),
          projectIso(76, 48, -2, cx, cy, scale),
          projectIso(-76, 48, -2, cx, cy, scale),
        ];
        const solids = plates.map((p, i) => {
          const b = blends[i] ?? 0;
          const distLift = b * 11;
          const spreadX = (i - 1) * 4 + pxNorm * (3 + i * 1.4);
          const spreadY = pyNorm * (2.5 + i * 1.2);
          return {
            geom: buildSolidPaths(
              {
                x0: p.x0 + spreadX,
                y0: p.y0 + spreadY,
                x1: p.x1 + spreadX,
                y1: p.y1 + spreadY,
                z0: p.z0 + distLift,
                z1: p.z1 + distLift,
                r: 9,
                bevel: 2.2,
                notchCorner: i === 2 || i === activeIdx,
              },
              cx,
              cy,
              scale
            ),
            isActive: i === activeIdx,
          };
        });
        return { guides: [ptsToPath(g1, true)], solids };
      },
    };
  }

  if (kind === 'brand') {
    const cx = 204;
    const cy = 182;
    const scale = 1.08;
    const restAngles = [-14, -4, 7];
    const cards = [
      { ox: -22, oy: -12, z: 0, label: 'plate 01' },
      { ox: 0, oy: 0, z: 14, label: 'plate 02' },
      { ox: 22, oy: 12, z: 28, label: 'plate 03' },
    ];
    return {
      cx,
      cy,
      scale,
      items: cards.map((c, i) => ({
        id: `brand-${i}`,
        label: c.label,
        restHit: projectIso(c.ox, c.oy, c.z + 6, cx, cy, scale),
      })),
      compute: (blends, pxNorm, pyNorm, activeIdx) => {
        const tray = buildSolidPaths(
          { x0: -78, y0: -62, x1: 78, y1: 62, z0: -8, z1: -1, r: 10, bevel: 2.5 },
          cx,
          cy,
          scale
        );
        const cardSolids = cards.map((c, i) => {
          const b = blends[i] ?? 0;
          const rot = restAngles[i] + b * (i === activeIdx ? 8 : -4) + pxNorm * 3.5;
          const lift = c.z + b * 14 + pyNorm * -2;
          return {
            geom: buildSolidPaths(
              {
                x0: c.ox - 46,
                y0: c.oy - 58,
                x1: c.ox + 46,
                y1: c.oy + 58,
                z0: lift,
                z1: lift + 9,
                r: 8,
                bevel: 2,
                rotDeg: rot,
                pivot: { x: c.ox, y: c.oy },
                notchCorner: true,
              },
              cx,
              cy,
              scale
            ),
            isActive: i === activeIdx,
          };
        });
        return {
          guides: [],
          solids: [{ geom: tray, isActive: false }, ...cardSolids],
        };
      },
    };
  }

  if (kind === 'grow') {
    const cx = 200;
    const cy = 196;
    const scale = 1.05;
    const blades = [
      { x: -57, h: 24, label: 'node 01' },
      { x: -19, h: 42, label: 'node 02' },
      { x: 19, h: 60, label: 'node 03' },
      { x: 57, h: 80, label: 'node 04' },
    ];
    return {
      cx,
      cy,
      scale,
      items: blades.map((b, i) => ({
        id: `grow-${i}`,
        label: b.label,
        restHit: projectIso(b.x, 0, b.h * 0.55, cx, cy, scale),
      })),
      compute: (blends, pxNorm, pyNorm, activeIdx) => {
        const tray = buildSolidPaths(
          { x0: -88, y0: -38, x1: 88, y1: 38, z0: -10, z1: 0, r: 10, bevel: 2.5 },
          cx,
          cy,
          scale
        );
        const bladeSolids = blades.map((item, i) => {
          const b = blends[i] ?? 0;
          const zLift = b * 14 + (i === activeIdx ? 4 : 0);
          const leanX = pxNorm * (2.2 + i * 0.6);
          const leanY = pyNorm * 2.5;
          return {
            geom: buildSolidPaths(
              {
                x0: item.x - 13 + leanX,
                y0: -20 + leanY,
                x1: item.x + 13 + leanX,
                y1: 20 + leanY,
                z0: 0 + zLift,
                z1: item.h + zLift,
                r: 5,
                bevel: 1.8,
              },
              cx,
              cy,
              scale
            ),
            isActive: i === activeIdx,
          };
        });
        return {
          guides: [],
          solids: [{ geom: tray, isActive: false }, ...bladeSolids],
        };
      },
    };
  }

  if (kind === 'pillars') {
    const cx = 200;
    const cy = 208;
    const scale = 1.06;
    const tiers = [
      { w: 78, d: 56, z0: 0, z1: 18, label: '01 build' },
      { w: 66, d: 46, z0: 32, z1: 48, label: '02 brand' },
      { w: 54, d: 36, z0: 62, z1: 77, label: '03 grow' },
    ];
    return {
      cx,
      cy,
      scale,
      items: tiers.map((t, i) => ({
        id: `pillar-${i}`,
        label: t.label,
        restHit: projectIso(0, 0, t.z1, cx, cy, scale),
      })),
      compute: (blends, pxNorm, pyNorm, activeIdx) => {
        const baseRing = [
          projectIso(-92, -68, -4, cx, cy, scale),
          projectIso(92, -68, -4, cx, cy, scale),
          projectIso(92, 68, -4, cx, cy, scale),
          projectIso(-92, 68, -4, cx, cy, scale),
        ];
        const tierSolids = tiers.map((t, i) => {
          const b = blends[i] ?? 0;
          const gapLift = b * 14 + i * 2;
          const ox = pxNorm * (2.5 + i * 1.6);
          const oy = pyNorm * (2.5 + i * 1.3);
          return {
            geom: buildSolidPaths(
              {
                x0: -t.w + ox,
                y0: -t.d + oy,
                x1: t.w + ox,
                y1: t.d + oy,
                z0: t.z0 + gapLift,
                z1: t.z1 + gapLift,
                r: 9,
                bevel: 2.4,
                notchCorner: true,
              },
              cx,
              cy,
              scale
            ),
            isActive: i === activeIdx,
          };
        });
        return { guides: [ptsToPath(baseRing, true)], solids: tierSolids };
      },
    };
  }

  if (kind === 'conduit') {
    const cx = 200;
    const cy = 178;
    const scale = 1.05;
    const blocks = [
      { x: -66, z1: 24, label: 'stage 01' },
      { x: -22, z1: 30, label: 'stage 02' },
      { x: 22, z1: 36, label: 'stage 03' },
      { x: 66, z1: 42, label: 'stage 04' },
    ];
    return {
      cx,
      cy,
      scale,
      items: blocks.map((b, i) => ({
        id: `conduit-${i}`,
        label: b.label,
        restHit: projectIso(b.x, 0, b.z1 * 0.65, cx, cy, scale),
      })),
      compute: (blends, pxNorm, pyNorm, activeIdx) => {
        const rail = buildSolidPaths(
          { x0: -96, y0: -26, x1: 96, y1: 26, z0: -10, z1: 2, r: 9, bevel: 2.2 },
          cx,
          cy,
          scale
        );
        const guideAxis = [
          projectIso(-92, 0, 2.5, cx, cy, scale),
          projectIso(92, 0, 2.5, cx, cy, scale),
        ];
        const stageSolids = blocks.map((blk, i) => {
          const b = blends[i] ?? 0;
          const lift = b * 15;
          const slideY = (i === activeIdx ? -5 : 0) + pyNorm * 2.5;
          const slideX = pxNorm * 2.5;
          return {
            geom: buildSolidPaths(
              {
                x0: blk.x - 15 + slideX,
                y0: -17 + slideY,
                x1: blk.x + 15 + slideX,
                y1: 17 + slideY,
                z0: 4 + lift,
                z1: blk.z1 + lift,
                r: 6,
                bevel: 1.9,
              },
              cx,
              cy,
              scale
            ),
            isActive: i === activeIdx,
          };
        });
        return {
          guides: [ptsToPath(guideAxis, false)],
          solids: [{ geom: rail, isActive: false }, ...stageSolids],
        };
      },
    };
  }

  if (kind === 'quoting') {
    const cx = 202;
    const cy = 192;
    const scale = 1.05;
    const folios = [
      { ox: -54, oy: -28, z0: 2, z1: 11, label: '01 scope' },
      { ox: -18, oy: -10, z0: 12, z1: 21, label: '02 timeline' },
      { ox: 18, oy: 8, z0: 22, z1: 31, label: '03 price' },
      { ox: 54, oy: 26, z0: 32, z1: 41, label: '04 handover' },
    ];
    return {
      cx,
      cy,
      scale,
      items: folios.map((f, i) => ({
        id: `quote-${i}`,
        label: f.label,
        restHit: projectIso(f.ox, f.oy, f.z1, cx, cy, scale),
      })),
      compute: (blends, pxNorm, pyNorm, activeIdx) => {
        const tray = buildSolidPaths(
          { x0: -92, y0: -64, x1: 92, y1: 64, z0: -10, z1: 0, r: 10, bevel: 2.5 },
          cx,
          cy,
          scale
        );
        const guideRing = [
          projectIso(-98, -70, -10, cx, cy, scale),
          projectIso(98, -70, -10, cx, cy, scale),
          projectIso(98, 70, -10, cx, cy, scale),
          projectIso(-98, 70, -10, cx, cy, scale),
        ];
        const folioSolids = folios.map((f, i) => {
          const b = blends[i] ?? 0;
          const lift = b * 14;
          const ox = f.ox + pxNorm * (2 + i * 0.7);
          const oy = f.oy + pyNorm * (2 + i * 0.7);
          return {
            geom: buildSolidPaths(
              {
                x0: ox - 28,
                y0: oy - 36,
                x1: ox + 28,
                y1: oy + 36,
                z0: f.z0 + lift,
                z1: f.z1 + lift,
                r: 7,
                bevel: 2,
                notchCorner: true,
              },
              cx,
              cy,
              scale
            ),
            isActive: i === activeIdx,
          };
        });
        return {
          guides: [ptsToPath(guideRing, true)],
          solids: [{ geom: tray, isActive: false }, ...folioSolids],
        };
      },
    };
  }

  if (kind === 'included') {
    // Layered isometric checklist stack (4 precision plates)
    const cx = 200;
    const cy = 198;
    const scale = 1.05;
    const layers = [
      { w: 82, d: 52, z0: 0, z1: 9, label: 'responsive' },
      { w: 74, d: 46, z0: 16, z1: 25, label: 'seo foundations' },
      { w: 66, d: 40, z0: 32, z1: 41, label: 'whatsapp routing' },
      { w: 58, d: 34, z0: 48, z1: 57, label: 'handover' },
    ];
    return {
      cx,
      cy,
      scale,
      items: layers.map((l, i) => ({
        id: `included-${i}`,
        label: l.label,
        restHit: projectIso(0, 0, l.z1, cx, cy, scale),
      })),
      compute: (blends, pxNorm, pyNorm, activeIdx) => {
        const guideFrame = [
          projectIso(-92, -62, -4, cx, cy, scale),
          projectIso(92, -62, -4, cx, cy, scale),
          projectIso(92, 62, -4, cx, cy, scale),
          projectIso(-92, 62, -4, cx, cy, scale),
        ];
        const solids = layers.map((l, i) => {
          const b = blends[i] ?? 0;
          const lift = b * 11;
          const ox = pxNorm * (2 + i * 1.1);
          const oy = pyNorm * (2 + i * 1.0);
          return {
            geom: buildSolidPaths(
              {
                x0: -l.w + ox,
                y0: -l.d + oy,
                x1: l.w + ox,
                y1: l.d + oy,
                z0: l.z0 + lift,
                z1: l.z1 + lift,
                r: 8,
                bevel: 2.1,
                notchCorner: i === activeIdx || i === 3,
              },
              cx,
              cy,
              scale
            ),
            isActive: i === activeIdx,
          };
        });
        return { guides: [ptsToPath(guideFrame, true)], solids };
      },
    };
  }

  if (kind === 'process') {
    // 4-node connected engineering path ascending smoothly across an isometric rail
    const cx = 200;
    const cy = 192;
    const scale = 1.05;
    const nodes = [
      { x: -72, y: -18, h: 20, label: 'discover' },
      { x: -24, y: -6, h: 32, label: 'design' },
      { x: 24, y: 6, h: 46, label: 'develop' },
      { x: 72, y: 18, h: 60, label: 'launch' },
    ];
    return {
      cx,
      cy,
      scale,
      items: nodes.map((n, i) => ({
        id: `process-${i}`,
        label: n.label,
        restHit: projectIso(n.x, n.y, n.h * 0.6, cx, cy, scale),
      })),
      compute: (blends, pxNorm, pyNorm, activeIdx) => {
        const pathPts = nodes.map((n) => projectIso(n.x, n.y, 4, cx, cy, scale));
        const baseRing = [
          projectIso(-98, -46, -4, cx, cy, scale),
          projectIso(98, -46, -4, cx, cy, scale),
          projectIso(98, 46, -4, cx, cy, scale),
          projectIso(-98, 46, -4, cx, cy, scale),
        ];
        const solids = nodes.map((n, i) => {
          const b = blends[i] ?? 0;
          const lift = b * 12;
          const ox = pxNorm * 2.2;
          const oy = pyNorm * 2.2;
          return {
            geom: buildSolidPaths(
              {
                x0: n.x - 16 + ox,
                y0: n.y - 16 + oy,
                x1: n.x + 16 + ox,
                y1: n.y + 16 + oy,
                z0: 4 + lift,
                z1: n.h + lift,
                r: 7,
                bevel: 2,
                notchCorner: i === activeIdx,
              },
              cx,
              cy,
              scale
            ),
            isActive: i === activeIdx,
          };
        });
        return {
          guides: [ptsToPath(baseRing, true), ptsToPath(pathPts, false)],
          solids,
        };
      },
    };
  }

  if (kind === 'work-frames') {
    // Layered architectural wireframe frames (used on /work case-study anatomy)
    const cx = 200;
    const cy = 190;
    const scale = 1.04;
    const frames = [
      { ox: -36, oy: -22, w: 66, d: 46, z0: 0, z1: 8, label: 'brief' },
      { ox: -12, oy: -8, w: 66, d: 46, z0: 14, z1: 22, label: 'approach' },
      { ox: 12, oy: 6, w: 66, d: 46, z0: 28, z1: 36, label: 'build' },
      { ox: 36, oy: 20, w: 66, d: 46, z0: 42, z1: 50, label: 'outcome' },
    ];
    return {
      cx,
      cy,
      scale,
      items: frames.map((f, i) => ({
        id: `work-frame-${i}`,
        label: f.label,
        restHit: projectIso(f.ox, f.oy, f.z1, cx, cy, scale),
      })),
      compute: (blends, pxNorm, pyNorm, activeIdx) => {
        const outer = [
          projectIso(-108, -74, -4, cx, cy, scale),
          projectIso(108, -74, -4, cx, cy, scale),
          projectIso(108, 74, -4, cx, cy, scale),
          projectIso(-108, 74, -4, cx, cy, scale),
        ];
        const solids = frames.map((f, i) => {
          const b = blends[i] ?? 0;
          const lift = b * 12;
          const ox = f.ox + pxNorm * (2 + i * 0.8);
          const oy = f.oy + pyNorm * (2 + i * 0.8);
          return {
            geom: buildSolidPaths(
              {
                x0: ox - f.w,
                y0: oy - f.d,
                x1: ox + f.w,
                y1: oy + f.d,
                z0: f.z0 + lift,
                z1: f.z1 + lift,
                r: 8,
                bevel: 2.1,
                notchCorner: true,
              },
              cx,
              cy,
              scale
            ),
            isActive: i === activeIdx,
          };
        });
        return { guides: [ptsToPath(outer, true)], solids };
      },
    };
  }

  // 'routing' — upgraded message-routing circuit dock for Contact
  const cx = 200;
  const cy = 186;
  const scale = 1.04;
  const slots = [
    { x: -64, y: -32, label: 'brief' },
    { x: 10, y: -32, label: 'channel' },
    { x: -64, y: 26, label: 'review' },
    { x: 10, y: 26, label: 'reply' },
  ];
  return {
    cx,
    cy,
    scale,
    items: slots.map((s, i) => ({
      id: `route-${i}`,
      label: s.label,
      restHit: projectIso(s.x + 26, s.y + 18, 12, cx, cy, scale),
    })),
    compute: (blends, pxNorm, pyNorm, activeIdx) => {
      const dock = buildSolidPaths(
        { x0: -90, y0: -56, x1: 90, y1: 72, z0: -10, z1: 2, r: 10, bevel: 2.4 },
        cx,
        cy,
        scale
      );
      const circuitA = [
        projectIso(-37, 6, 3, cx, cy, scale),
        projectIso(37, 6, 3, cx, cy, scale),
      ];
      const circuitB = [
        projectIso(-37, -14, 3, cx, cy, scale),
        projectIso(-37, 42, 3, cx, cy, scale),
      ];
      const circuitC = [
        projectIso(37, -14, 3, cx, cy, scale),
        projectIso(37, 42, 3, cx, cy, scale),
      ];
      const slotSolids = slots.map((s, i) => {
        const b = blends[i] ?? 0;
        const lift = b * 12;
        const ox = pxNorm * 2;
        const oy = pyNorm * 2;
        return {
          geom: buildSolidPaths(
            {
              x0: s.x + ox,
              y0: s.y + oy,
              x1: s.x + 54 + ox,
              y1: s.y + 36 + oy,
              z0: 3 + lift,
              z1: 18 + lift,
              r: 6,
              bevel: 1.9,
              notchCorner: i === activeIdx,
            },
            cx,
            cy,
            scale
          ),
          isActive: i === activeIdx,
        };
      });
      return {
        guides: [
          ptsToPath(circuitA, false),
          ptsToPath(circuitB, false),
          ptsToPath(circuitC, false),
        ],
        solids: [{ geom: dock, isActive: false }, ...slotSolids],
      };
    },
  };
}

export function HairlineFigure({
  kind,
  externalActive = null,
  restLabel = 'rest',
  compact = false,
  borderless = false,
  showReadout = false,
  ariaLabel,
  className = '',
}: HairlineFigureProps) {
  const reducedMotion = useReducedMotion();
  const titleId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const guideRefs = useRef<Array<SVGPathElement | null>>([]);
  const silRefs = useRef<Array<SVGPathElement | null>>([]);
  const topRefs = useRef<Array<SVGPathElement | null>>([]);
  const creaseRefs = useRef<Array<SVGPathElement | null>>([]);
  const notchRefs = useRef<Array<SVGPathElement | null>>([]);
  const readoutRef = useRef<HTMLSpanElement | null>(null);

  const spec = useMemo(() => getFigureSpec(kind), [kind]);
  const initialActive =
    typeof externalActive === 'number' && externalActive >= 0 && externalActive < spec.items.length
      ? externalActive
      : 0;

  const [isVisible, setIsVisible] = useState(true);
  const [hasEntered, setHasEntered] = useState(reducedMotion);
  const [readoutText, setReadoutText] = useState(
    spec.items[initialActive]?.label ?? restLabel
  );

  // Mutable animation state (Rule 07/08: no per-frame React renders; sleep when settled or offscreen)
  const animRef = useRef({
    inView: true,
    activeIdx: initialActive,
    pinnedExternal: typeof externalActive === 'number' ? externalActive : null,
    pointerHovered: false,
    pointerX: 0,
    pointerY: 0,
    springX: 0,
    springY: 0,
    velX: 0,
    velY: 0,
    blends: spec.items.map((_, idx): number => (idx === initialActive ? 1 : 0)),
    fromBlends: spec.items.map((_, idx): number => (idx === initialActive ? 1 : 0)),
    targetBlends: spec.items.map((_, idx): number => (idx === initialActive ? 1 : 0)),
    tweenStartTimes: spec.items.map(() => 0),
    rafId: 0,
  });

  // Render helper writing directly to SVG DOM attributes
  const paintFrame = (blends: number[], sx: number, sy: number, activeIdx: number) => {
    const frame = spec.compute(blends, sx, sy, activeIdx);

    frame.guides.forEach((d, i) => {
      const el = guideRefs.current[i];
      if (el) el.setAttribute('d', d);
    });

    frame.solids.forEach((s, i) => {
      const sil = silRefs.current[i];
      const top = topRefs.current[i];
      const crease = creaseRefs.current[i];
      const notch = notchRefs.current[i];

      if (sil) {
        sil.setAttribute('d', s.geom.silPath);
        sil.setAttribute('stroke', s.isActive ? STROKE_LIME : STROKE_REST);
        sil.setAttribute('stroke-width', s.isActive ? '1.8' : '1.35');
      }
      if (top) {
        top.setAttribute('d', s.geom.topPath);
      }
      if (crease) {
        crease.setAttribute('d', s.geom.creasePath);
      }
      if (notch) {
        if (s.geom.notchPath) {
          notch.setAttribute('d', s.geom.notchPath);
          notch.setAttribute('stroke', s.isActive ? STROKE_LIME : STROKE_CREASE);
          notch.style.display = '';
        } else {
          notch.style.display = 'none';
        }
      }
    });
  };

  // Initial draw & sync when externalActive or reducedMotion changes
  useEffect(() => {
    const state = animRef.current;
    const nextIdx =
      typeof externalActive === 'number' && externalActive >= 0 && externalActive < spec.items.length
        ? externalActive
        : state.pointerHovered
        ? state.activeIdx
        : 0;
    state.pinnedExternal = typeof externalActive === 'number' ? externalActive : null;

    if (reducedMotion) {
      state.activeIdx = nextIdx;
      state.blends = spec.items.map((_, i) => (i === nextIdx ? 1 : 0));
      state.targetBlends = [...state.blends];
      state.fromBlends = [...state.blends];
      state.springX = 0;
      state.springY = 0;
      paintFrame(state.blends, 0, 0, nextIdx);
      setReadoutText(spec.items[nextIdx]?.label ?? restLabel);
      return;
    }

    const now = performance.now();
    state.activeIdx = nextIdx;
    state.fromBlends = [...state.blends];
    spec.items.forEach((_, i) => {
      state.targetBlends[i] = i === nextIdx ? 1 : 0;
      state.tweenStartTimes[i] = now + Math.abs(i - nextIdx) * 38;
    });
    setReadoutText(spec.items[nextIdx]?.label ?? restLabel);

    if (state.inView && !state.rafId) {
      startLoop();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [externalActive, reducedMotion, spec]);

  // IntersectionObserver offscreen sleep (Rule 07)
  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting ?? true;
        animRef.current.inView = visible;
        setIsVisible(visible);
        if (visible) {
          setHasEntered(true);
        }
        if (!visible && animRef.current.rafId) {
          cancelAnimationFrame(animRef.current.rafId);
          animRef.current.rafId = 0;
        }
      },
      { threshold: 0.05 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      if (animRef.current.rafId) {
        cancelAnimationFrame(animRef.current.rafId);
        animRef.current.rafId = 0;
      }
    };
  }, []);

  const triggerChoice = (nextIdx: number) => {
    const state = animRef.current;
    const clampedIdx = clamp(nextIdx, 0, spec.items.length - 1);
    if (clampedIdx === state.activeIdx && state.targetBlends[clampedIdx] === 1) {
      return;
    }
    state.activeIdx = clampedIdx;
    const label = spec.items[clampedIdx]?.label ?? restLabel;
    setReadoutText(label);
    if (readoutRef.current) {
      readoutRef.current.textContent = label;
    }

    if (reducedMotion) {
      state.blends = spec.items.map((_, i) => (i === clampedIdx ? 1 : 0));
      paintFrame(state.blends, 0, 0, clampedIdx);
      return;
    }

    const now = performance.now();
    state.fromBlends = [...state.blends];
    spec.items.forEach((_, i) => {
      state.targetBlends[i] = i === clampedIdx ? 1 : 0;
      // Rule 02: stagger outward by distance from the chosen item
      state.tweenStartTimes[i] = now + Math.abs(i - clampedIdx) * 38;
    });
    if (state.inView && !state.rafId) {
      startLoop();
    }
  };

  const startLoop = () => {
    const state = animRef.current;
    if (state.rafId || reducedMotion || !state.inView) return;

    let lastTime = performance.now();
    const tick = (now: number) => {
      if (!state.inView || reducedMotion) {
        state.rafId = 0;
        return;
      }

      const dt = Math.min(0.032, Math.max(0.004, (now - lastTime) / 1000));
      lastTime = now;

      // Continuous pointer spring: k = 100, c = 18, m = 1 (Rule 08)
      const k = 100;
      const c = 18;
      const ax = (state.pointerX - state.springX) * k - state.velX * c;
      const ay = (state.pointerY - state.springY) * k - state.velY * c;
      state.velX += ax * dt;
      state.velY += ay * dt;
      state.springX += state.velX * dt;
      state.springY += state.velY * dt;

      let moving =
        Math.abs(state.pointerX - state.springX) > 0.002 ||
        Math.abs(state.pointerY - state.springY) > 0.002 ||
        Math.abs(state.velX) > 0.004 ||
        Math.abs(state.velY) > 0.004;

      // Discrete choice tween: 700ms ease-out (Rule 08)
      for (let i = 0; i < state.blends.length; i++) {
        const start = state.tweenStartTimes[i];
        const target = state.targetBlends[i];
        const from = state.fromBlends[i];
        if (now <= start) {
          if (Math.abs(state.blends[i] - target) > 0.001) moving = true;
          continue;
        }
        const elapsed = (now - start) / 700;
        if (elapsed < 1) {
          state.blends[i] = from + (target - from) * easeExpoOut(elapsed);
          moving = true;
        } else {
          state.blends[i] = target;
        }
      }

      paintFrame(state.blends, state.springX, state.springY, state.activeIdx);

      if (moving) {
        state.rafId = requestAnimationFrame(tick);
      } else {
        state.springX = state.pointerX;
        state.springY = state.pointerY;
        state.velX = 0;
        state.velY = 0;
        paintFrame(state.blends, state.springX, state.springY, state.activeIdx);
        state.rafId = 0;
      }
    };

    state.rafId = requestAnimationFrame(tick);
  };

  // Rule 01: Hit-test against stationary resting coordinates in viewBox space
  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || reducedMotion) return;
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const vx = ((e.clientX - rect.left) / rect.width) * VIEW_W;
    const vy = ((e.clientY - rect.top) / rect.height) * VIEW_H;
    const nx = clamp((vx - VIEW_W * 0.5) / (VIEW_W * 0.5), -1, 1);
    const ny = clamp((vy - VIEW_H * 0.5) / (VIEW_H * 0.5), -1, 1);

    const state = animRef.current;
    state.pointerHovered = true;
    state.pointerX = nx;
    state.pointerY = ny;

    // Pick item whose static rest center is nearest to pointer in viewBox space
    let bestIdx = state.activeIdx;
    let bestDist = Infinity;
    for (let i = 0; i < spec.items.length; i++) {
      const dx = vx - spec.items[i].restHit.x;
      const dy = vy - spec.items[i].restHit.y;
      const d2 = dx * dx + dy * dy;
      if (d2 < bestDist) {
        bestDist = d2;
        bestIdx = i;
      }
    }

    triggerChoice(bestIdx);
    if (state.inView && !state.rafId) {
      startLoop();
    }
  };

  const handlePointerLeave = () => {
    const state = animRef.current;
    state.pointerHovered = false;
    state.pointerX = 0;
    state.pointerY = 0;
    const restIdx = state.pinnedExternal ?? 0;
    triggerChoice(restIdx);
    if (!reducedMotion && state.inView && !state.rafId) {
      startLoop();
    }
  };

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const vx = ((e.clientX - rect.left) / rect.width) * VIEW_W;
    const vy = ((e.clientY - rect.top) / rect.height) * VIEW_H;

    // Find tapped rest part; if already active, advance cyclically for touch usability
    let nearest = 0;
    let bestDist = Infinity;
    for (let i = 0; i < spec.items.length; i++) {
      const dx = vx - spec.items[i].restHit.x;
      const dy = vy - spec.items[i].restHit.y;
      const d2 = dx * dx + dy * dy;
      if (d2 < bestDist) {
        bestDist = d2;
        nearest = i;
      }
    }
    const nextIdx =
      nearest === animRef.current.activeIdx
        ? (animRef.current.activeIdx + 1) % spec.items.length
        : nearest;
    triggerChoice(nextIdx);
  };

  // Compute initial frame SSR/first-render geometry synchronously so never blank
  const initialFrame = useMemo(
    () =>
      spec.compute(
        spec.items.map((_, i) => (i === initialActive ? 1 : 0)),
        0,
        0,
        initialActive
      ),
    [spec, initialActive]
  );

  void isVisible;

  return (
    <div
      ref={rootRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={handleClick}
      className={`relative w-full max-w-full overflow-hidden rounded-[20px] bg-ink ${
        borderless ? '' : 'border border-warmCanvas/15'
      } ${compact ? 'px-2 py-1.5' : 'px-3 py-2.5'} ${className}`}
    >
      <svg
        ref={svgRef}
        viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
        role="img"
        aria-labelledby={titleId}
        className={`block h-auto w-full max-w-full select-none transition-opacity duration-500 ${
          hasEntered || reducedMotion ? 'opacity-100' : 'opacity-85'
        }`}
      >
        <title id={titleId}>{ariaLabel ?? `Interactive ${kind} isometric diagram`}</title>

        {/* Ground guide lines (painted behind solids, Rule 06) */}
        {initialFrame.guides.map((d, idx) => (
          <path
            key={`guide-${idx}`}
            ref={(el) => {
              guideRefs.current[idx] = el;
            }}
            d={d}
            fill="none"
            stroke={STROKE_GUIDE}
            strokeWidth={1.1}
            strokeDasharray="4 4"
          />
        ))}

        {/* Solids back-to-front (opaque ground fills + outer silhouette + inner top crease) */}
        {initialFrame.solids.map((s, idx) => (
          <g key={`solid-${idx}`}>
            <path
              ref={(el) => {
                silRefs.current[idx] = el;
              }}
              d={s.geom.silPath}
              fill={FILL_SOLID}
              stroke={s.isActive ? STROKE_LIME : STROKE_REST}
              strokeWidth={s.isActive ? 1.8 : 1.35}
              strokeLinejoin="round"
              strokeLinecap="round"
            />
            <path
              ref={(el) => {
                topRefs.current[idx] = el;
              }}
              d={s.geom.topPath}
              fill={FILL_TOP}
              stroke="none"
            />
            <path
              ref={(el) => {
                creaseRefs.current[idx] = el;
              }}
              d={s.geom.creasePath}
              fill="none"
              stroke={STROKE_CREASE}
              strokeWidth={1.15}
              strokeLinecap="round"
            />
            <path
              ref={(el) => {
                notchRefs.current[idx] = el;
              }}
              d={s.geom.notchPath ?? ''}
              fill={FILL_SOLID}
              stroke={s.isActive ? STROKE_LIME : STROKE_CREASE}
              strokeWidth={1.15}
              strokeLinejoin="round"
              style={s.geom.notchPath ? undefined : { display: 'none' }}
            />
          </g>
        ))}
      </svg>

      {showReadout && (
        <div className="flex items-center justify-between border-t border-warmCanvas/15 px-1.5 pt-1.5 font-mono text-xs uppercase tracking-technical text-warmCanvas/75">
          <span ref={readoutRef} className="text-electricLime">
            {readoutText}
          </span>
        </div>
      )}
    </div>
  );
}
