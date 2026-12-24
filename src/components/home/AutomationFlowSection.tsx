import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from 'framer-motion';
import {
  MessageCircle,
  Search,
  ShoppingBag,
  Smartphone,
  type LucideIcon,
} from 'lucide-react';
import { useReducedMotion } from '../MotionPrimitives';

interface FlowNode {
  num: string;
  title: string;
  description: string;
  pill: string;
  icon: LucideIcon;
  isWhatsapp?: boolean;
}

const FLOW_NODES: FlowNode[] = [
  {
    num: '01',
    title: 'Found on Google',
    description: 'Search-ready setup so local & global buyers find your business.',
    pill: 'Google Search',
    icon: Search,
  },
  {
    num: '02',
    title: 'Fast Mobile Site',
    description: 'Clean modern pages that load fast and earn instant trust.',
    pill: 'Mobile-First UI',
    icon: Smartphone,
  },
  {
    num: '03',
    title: 'AI WhatsApp Bot Replies in 3s',
    description: 'Instant automated answers, menus & booking 24/7.',
    pill: 'WhatsApp AI',
    icon: MessageCircle,
    isWhatsapp: true,
  },
  {
    num: '04',
    title: 'Confirmed Order or Booking',
    description: 'Qualified leads and orders land straight in your WhatsApp.',
    pill: 'Ready to Close',
    icon: ShoppingBag,
  },
];

const THRESHOLDS = [0.02, 0.3, 0.58, 0.84] as const;

/**
 * Clean curved Electric Lime SVG connector placed STRICTLY inside the gap between cards.
 * Never crosses over any text or icon.
 */
function GapCurveConnector({ lit }: { lit: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 36 80"
      fill="none"
      className="pointer-events-none absolute -right-[34px] top-1/2 z-20 hidden h-20 w-[36px] -translate-y-1/2 overflow-visible lg:block"
    >
      {/* Dim guide track */}
      <path
        d="M 2 52 C 16 52, 16 28, 34 28"
        stroke="rgba(255,255,255,0.16)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeDasharray="4 4"
      />
      {/* Lit glowing lime energy curve */}
      <motion.path
        d="M 2 52 C 16 52, 16 28, 34 28"
        stroke="#D7F36A"
        strokeWidth="3"
        strokeLinecap="round"
        initial={false}
        animate={{ opacity: lit ? 1 : 0 }}
        transition={{ duration: 0.35 }}
        style={{
          filter: lit ? 'drop-shadow(0 0 8px rgba(215, 243, 106, 0.95))' : 'none',
        }}
      />
      {/* Glowing left & right anchor dots sitting right on card edges */}
      <circle
        cx="2"
        cy="52"
        r={lit ? '4' : '3'}
        fill={lit ? '#D7F36A' : 'rgba(255,255,255,0.28)'}
        style={{ filter: lit ? 'drop-shadow(0 0 8px rgba(215,243,106,0.95))' : 'none' }}
      />
      <circle
        cx="34"
        cy="28"
        r={lit ? '4' : '3'}
        fill={lit ? '#D7F36A' : 'rgba(255,255,255,0.28)'}
        style={{ filter: lit ? 'drop-shadow(0 0 8px rgba(215,243,106,0.95))' : 'none' }}
      />
    </svg>
  );
}

export function AutomationFlowSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 76%', 'end 66%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  const clamped = useTransform(smoothProgress, (v) =>
    reducedMotion ? 1 : Math.min(1, Math.max(0, v))
  );

  const [activeIndex, setActiveIndex] = useState(reducedMotion ? 3 : 0);
  const [pct, setPct] = useState(reducedMotion ? 100 : 12);

  useEffect(() => {
    if (reducedMotion) {
      setActiveIndex(3);
      setPct(100);
    }
  }, [reducedMotion]);

  useMotionValueEvent(clamped, 'change', (latest) => {
    if (reducedMotion) return;
    let nextIdx = 0;
    for (let i = 0; i < THRESHOLDS.length; i += 1) {
      if (latest >= THRESHOLDS[i]) nextIdx = i;
    }
    setActiveIndex((prev) => (prev === nextIdx ? prev : nextIdx));
    setPct(Math.round(latest * 100));
  });

  return (
    <section
      id="automation-flow"
      ref={sectionRef}
      aria-labelledby="automation-heading"
      className="relative scroll-mt-20 overflow-x-clip bg-ink py-14 text-pureWhite sm:py-16 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[920px] max-w-full -translate-x-1/2 -translate-y-1/2 rounded-full bg-electricLime/[0.08] blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="bg-architectural-grid-dark pointer-events-none absolute inset-0 opacity-50"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading + Live Scroll-Linked Flow Energy Glass Pill */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-electricLime">
              — Automation Engine
            </p>
            <h2
              id="automation-heading"
              className="mt-3 font-display font-bold tracking-[-0.03em] text-pureWhite"
              style={{ fontSize: 'clamp(1.9rem, 4vw, 3.25rem)', lineHeight: 1.08 }}
            >
              How your website brings customers automatically.
            </h2>
          </div>

          <div className="w-full max-w-xs rounded-2xl border border-white/12 bg-white/[0.05] px-4 py-3 backdrop-blur-xl">
            <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em]">
              <span className="text-pureWhite/70">Flow Energy</span>
              <span className="font-bold text-electricLime tabular-nums">
                Step 0{activeIndex + 1} / 04 · {pct}%
              </span>
            </div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10">
              <motion.div
                style={{ scaleX: clamped, transformOrigin: 'left center' }}
                className="h-full w-full rounded-full bg-electricLime shadow-[0_0_16px_rgba(215,243,106,0.9)]"
              />
            </div>
          </div>
        </div>

        {/* Connected 4-Node Stage (Generous gap-7 lg:gap-8 so connectors never cross text/icons) */}
        <ol className="relative mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-8">
          {FLOW_NODES.map((node, idx) => {
            const Icon = node.icon;
            const isLit = idx <= activeIndex;
            const isCurrent = idx === activeIndex;
            const connectorLit = idx < activeIndex;
            const nodeBarScale = reducedMotion ? 1 : isLit ? 1 : 0.14;

            return (
              <li key={node.num} className="relative flex flex-col">
                <motion.article
                  data-flow-node={node.num}
                  data-lit={isLit ? 'true' : 'false'}
                  whileHover={reducedMotion ? undefined : { y: -6 }}
                  transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                  className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border p-5 backdrop-blur-xl transition-[border-color,background-color,box-shadow] duration-300 sm:p-6 ${
                    isCurrent
                      ? 'border-electricLime/70 bg-electricLime/[0.08] shadow-[0_0_32px_rgba(215,243,106,0.22)]'
                      : isLit
                      ? 'border-electricLime/35 bg-white/[0.05] shadow-[0_0_22px_-10px_rgba(215,243,106,0.2)]'
                      : 'border-white/10 bg-white/[0.04]'
                  } hover:border-electricLime hover:bg-electricLime/[0.085] hover:shadow-[0_0_32px_rgba(215,243,106,0.22)]`}
                >
                  {/* Soft ambient hover/active glow */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute -right-12 -top-12 h-28 w-28 rounded-full bg-electricLime/25 blur-2xl transition-opacity duration-300 ${
                      isCurrent ? 'opacity-90' : isLit ? 'opacity-40' : 'opacity-0 group-hover:opacity-75'
                    }`}
                  />

                  <div className="relative">
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`font-mono text-xs font-bold tracking-[0.14em] tabular-nums transition-colors ${
                          isLit ? 'text-electricLime' : 'text-pureWhite/55'
                        }`}
                      >
                        {node.num}
                      </span>

                      <span
                        className={`relative flex h-11 w-11 items-center justify-center rounded-xl border transition-[background-color,color,border-color,box-shadow,transform] duration-300 group-hover:scale-105 ${
                          node.isWhatsapp && isLit
                            ? 'border-electricLime bg-electricLime text-ink shadow-[0_0_24px_rgba(215,243,106,0.65)]'
                            : isCurrent
                            ? 'border-electricLime bg-electricLime text-ink shadow-[0_0_20px_rgba(215,243,106,0.5)]'
                            : isLit
                            ? 'border-electricLime/45 bg-white/[0.08] text-electricLime'
                            : 'border-white/12 bg-white/[0.06] text-pureWhite/70 group-hover:border-electricLime/60 group-hover:text-electricLime'
                        }`}
                      >
                        <Icon className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-lg font-bold leading-snug tracking-tight text-pureWhite sm:text-xl">
                      {node.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-pureWhite/72">
                      {node.description}
                    </p>
                  </div>

                  <div className="relative mt-6 space-y-3 border-t border-white/10 pt-4">
                    {/* Animated frosted-glass progress bar */}
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                      <motion.div
                        initial={false}
                        animate={{ scaleX: nodeBarScale }}
                        transition={{ duration: reducedMotion ? 0 : 0.42, ease: [0.22, 1, 0.36, 1] }}
                        style={{ transformOrigin: 'left center' }}
                        className={`h-full w-full rounded-full ${
                          isLit
                            ? 'bg-electricLime shadow-[0_0_12px_rgba(215,243,106,0.85)]'
                            : 'bg-white/25'
                        }`}
                      />
                    </div>

                    <span
                      className={`inline-flex items-center rounded-full border px-3 py-1 font-mono text-[11px] font-semibold tracking-[0.06em] transition-colors ${
                        isLit
                          ? 'border-electricLime/40 bg-electricLime/15 text-electricLime'
                          : 'border-white/12 bg-white/[0.05] text-pureWhite/70'
                      }`}
                    >
                      {node.pill}
                    </span>
                  </div>
                </motion.article>

                {/* Desktop curved lime SVG connector in the gap (01->02->03->04) */}
                {idx < FLOW_NODES.length - 1 && <GapCurveConnector lit={connectorLit} />}

                {/* Mobile vertical glowing lime connector strictly in gap between stacked cards */}
                {idx < FLOW_NODES.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="mx-auto my-0 h-7 w-[2px] -mb-7 flex flex-col items-center justify-center sm:hidden"
                  >
                    <span
                      className={`h-2 w-2 rounded-full transition-colors ${
                        connectorLit
                          ? 'bg-electricLime shadow-[0_0_10px_rgba(215,243,106,0.95)]'
                          : 'bg-white/25'
                      }`}
                    />
                    <span
                      className={`h-full w-[2px] transition-colors ${
                        connectorLit
                          ? 'bg-electricLime shadow-[0_0_12px_rgba(215,243,106,0.9)]'
                          : 'bg-white/15'
                      }`}
                    />
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
