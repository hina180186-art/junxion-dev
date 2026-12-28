import {
  ReactNode,
  RefObject,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  MouseEvent as ReactMouseEvent,
} from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion as useFramerReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion';

export const JUNXION_EASE = [0.16, 1, 0.3, 1] as const;
export const MOTION_EASE_OUT = [0.16, 1, 0.3, 1] as const;

export function useReducedMotion(): boolean {
  return Boolean(useFramerReducedMotion());
}

function subscribeWidth(onStoreChange: () => void) {
  window.addEventListener('resize', onStoreChange, { passive: true });
  return () => window.removeEventListener('resize', onStoreChange);
}

function getIsDesktopSnapshot(): boolean {
  return typeof window !== 'undefined' && window.innerWidth >= 1024;
}

function getServerFalseSnapshot(): boolean {
  return false;
}

/**
 * True when viewport width >= 1024px (matches Tailwind `lg`).
 */
export function useIsDesktop(): boolean {
  return useSyncExternalStore(subscribeWidth, getIsDesktopSnapshot, getServerFalseSnapshot);
}

interface NetworkInformationLike extends EventTarget {
  saveData?: boolean;
}

function getSaveDataValue(): boolean {
  if (typeof navigator === 'undefined') return false;
  const conn = (navigator as Navigator & { connection?: NetworkInformationLike }).connection;
  return Boolean(conn?.saveData);
}

function subscribeSaveData(onStoreChange: () => void) {
  if (typeof navigator === 'undefined') return () => {};
  const conn = (navigator as Navigator & { connection?: NetworkInformationLike }).connection;
  if (!conn?.addEventListener) return () => {};
  conn.addEventListener('change', onStoreChange);
  return () => conn.removeEventListener('change', onStoreChange);
}

/**
 * True when the user agent indicates Data Saver / `Save-Data`.
 */
export function useSaveData(): boolean {
  return useSyncExternalStore(subscribeSaveData, getSaveDataValue, getServerFalseSnapshot);
}

/**
 * Lightweight IntersectionObserver hook with optional `once` lock and `rootMargin`.
 */
export function useInView<T extends Element>(
  ref: RefObject<T | null>,
  {
    rootMargin = '120px',
    threshold = 0.05,
    once = false,
  }: {
    rootMargin?: string;
    threshold?: number;
    once?: boolean;
  } = {}
): boolean {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          setInView(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setInView(false);
        }
      },
      { rootMargin, threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, rootMargin, threshold, once]);

  return inView;
}

function subscribeFinePointer(onStoreChange: () => void) {
  const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
  mq.addEventListener('change', onStoreChange);
  window.addEventListener('resize', onStoreChange, { passive: true });
  return () => {
    mq.removeEventListener('change', onStoreChange);
    window.removeEventListener('resize', onStoreChange);
  };
}

function getFinePointerSnapshot(): boolean {
  return (
    window.matchMedia('(hover: hover) and (pointer: fine)').matches && window.innerWidth >= 1024
  );
}

/**
 * Desktop-only fine-pointer check (>= 1024px) respecting `prefers-reduced-motion`.
 */
export function useDesktopFinePointer(): boolean {
  const prefersReduced = useReducedMotion();
  const fineWide = useSyncExternalStore(
    subscribeFinePointer,
    getFinePointerSnapshot,
    getServerFalseSnapshot
  );
  return !prefersReduced && fineWide;
}

/**
 * Scroll-linked fade and rise reveal with optional staggered children.
 */
export function Reveal({
  children,
  delay = 0,
  immediate = false,
  staggerChildren,
  y = 14,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  immediate?: boolean;
  staggerChildren?: number;
  y?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  const containerVariants = staggerChildren
    ? {
        hidden: { opacity: 0.92, y },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.42,
            delay,
            ease: JUNXION_EASE,
            staggerChildren,
          },
        },
      }
    : undefined;

  if (containerVariants) {
    return (
      <motion.div
        variants={containerVariants}
        initial="hidden"
        {...(immediate
          ? { animate: 'visible' }
          : { whileInView: 'visible', viewport: { once: true, amount: 'some' } })}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  if (immediate) {
    return (
      <motion.div
        initial={{ opacity: 0.94, y: Math.min(y, 12) }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay, ease: JUNXION_EASE }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0.92, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.42, delay, ease: JUNXION_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Staggered child item used inside `<Reveal staggerChildren={...}>`.
 */
export function RevealItem({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduced = useReducedMotion();
  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0.96, y: 12 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.36, ease: JUNXION_EASE },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Masked line-by-line heading reveal with generous ascender/descender padding for Instrument Serif italic.
 */
export function TextReveal({
  as = 'h2',
  id,
  lines,
  children,
  immediate = false,
  className = '',
}: {
  as?: 'h1' | 'h2' | 'h3';
  id?: string;
  lines?: ReactNode[];
  children?: ReactNode;
  immediate?: boolean;
  className?: string;
}) {
  const Tag = as;
  const reduced = useReducedMotion();
  const content = lines ?? [children];

  if (reduced) {
    return (
      <Tag id={id} className={className}>
        {content}
      </Tag>
    );
  }

  return (
    <Tag id={id} className={className}>
      {content.map((line, idx) => (
        <span key={idx} className="block overflow-hidden pt-1 pb-3 -mb-2">
          {immediate ? (
            <motion.span
              className="block"
              initial={{ y: '48%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 0.52, delay: idx * 0.08, ease: JUNXION_EASE }}
            >
              {line}
            </motion.span>
          ) : (
            <motion.span
              className="block"
              initial={{ y: '44%' }}
              whileInView={{ y: '0%' }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.48, delay: idx * 0.07, ease: JUNXION_EASE }}
            >
              {line}
            </motion.span>
          )}
        </span>
      ))}
    </Tag>
  );
}

/**
 * Desktop-only mouse tilt wrapper (clamped <= 6 degrees). Disabled on touch and reduced-motion.
 */
export function HoverTilt({
  children,
  maxTilt = 6,
  className = '',
}: {
  children: ReactNode;
  maxTilt?: number;
  className?: string;
}) {
  const active = useDesktopFinePointer();
  const clampedTilt = Math.min(Math.max(maxTilt, 1), 6);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rotateX = useSpring(rawX, { stiffness: 150, damping: 22 });
  const rotateY = useSpring(rawY, { stiffness: 150, damping: 22 });

  const handleMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (!active) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rawX.set(-py * clampedTilt * 2);
    rawY.set(px * clampedTilt * 2);
  };

  const handleLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  if (!active) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div style={{ perspective: 1100 }} className={className}>
      <motion.div
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Horizontal infinite marquee that pauses on hover and disables motion under prefers-reduced-motion.
 */
export function Marquee({
  items,
  separator = '•',
  className = '',
}: {
  items: string[];
  separator?: string;
  className?: string;
}) {
  return (
    <div
      className={`marquee-wrap bg-[#141512] text-[#FFFFFF] py-4 border-y border-[#272922] overflow-hidden select-none ${className}`}
    >
      <div className="animate-junxion-marquee">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center shrink-0" aria-hidden={dup === 1}>
            {items.map((item) => (
              <div key={`${dup}-${item}`} className="flex items-center shrink-0">
                <span className="font-mono text-xs uppercase tracking-[0.18em] px-5 sm:px-7 whitespace-nowrap text-[#FFFFFF]">
                  {item}
                </span>
                <span aria-hidden="true" className="text-[#D7F36A] text-xs">
                  {separator}
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Scroll-linked horizontal progress bar for multi-step Process sections.
 */
export function ScrollProgressLine({
  targetRef,
  className = '',
}: {
  targetRef: RefObject<HTMLElement | null>;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['start 82%', 'end 62%'],
  });

  if (prefersReduced) {
    return <div className={`h-[2px] w-full bg-[#D7F36A] ${className}`} />;
  }

  return (
    <motion.div
      style={{ scaleX: scrollYProgress, transformOrigin: 'left center' }}
      className={`h-[2px] w-full bg-[#D7F36A] ${className}`}
    />
  );
}

/**
 * Enter-only route fade transition (avoids AnimatePresence mode="wait" deadlock with React.lazy + Suspense).
 */
export function RouteTransition({
  children,
  routeKey,
}: {
  children: ReactNode;
  routeKey: string;
}) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div key={routeKey}>{children}</div>;
  }

  return (
    <motion.div
      key={routeKey}
      initial={{ opacity: 0.98, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22, ease: JUNXION_EASE }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Thin 3px glowing electric-lime reading progress bar fixed at top edge (GPU scaleX only).
 */
export function ReadingProgressBar() {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothScale = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  if (prefersReduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX: smoothScale, transformOrigin: '0% 50%' }}
      className="pointer-events-none fixed left-0 right-0 top-0 z-[70] h-[3px] bg-[#D7F36A] shadow-[0_0_12px_rgba(215,243,106,0.8)]"
    />
  );
}

/**
 * Bold masked hero headline rise (y: "110%" -> "0%", opacity: 0 -> 1, 0.7s ease-out).
 */
export function HeroLineRise({
  children,
  delay = 0,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();
  if (reduced) {
    return <span className={`block ${className}`}>{children}</span>;
  }

  return (
    <span className="block overflow-hidden pb-1.5 pt-0.5">
      <motion.span
        initial={{ y: '75%', opacity: 0.98 }}
        animate={{ y: '0%', opacity: 1 }}
        transition={{ duration: 0.52, delay, ease: JUNXION_EASE }}
        className={`block ${className}`}
      >
        {children}
      </motion.span>
    </span>
  );
}

/**
 * Animated number count-up that visibly runs when scrolled into view.
 * Supports leading zeros (`04`), suffixes (`h`, `%`, `+`), and plain numbers (`100`).
 */
export function AnimatedCounter({
  to,
  suffix = '',
  prefix = '',
  pad = 0,
  duration = 1100,
  className = '',
}: {
  to: number;
  suffix?: string;
  prefix?: string;
  pad?: number;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();
  const inView = useInView(ref, { rootMargin: '-40px', threshold: 0.2, once: true });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduced) {
      setValue(to);
      return;
    }

    let rafId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(Math.round(eased * to));
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, reduced, to, duration]);

  const formatted = pad > 0 ? String(value).padStart(pad, '0') : String(value);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

/**
 * High-impact dark obsidian card with:
 * - Bold scroll cascade entrance (opacity 0 -> 1, y: 48 -> 0, scale: 0.94 -> 1, 0.65s).
 * - Desktop (`@media (hover: hover)` fine pointer): spring lift (y: -6, scale: 1.015), bright radial #D7F36A cursor spotlight, crisp border highlight.
 * - Mobile (`<1024px` touch): visible scroll-in-view #D7F36A border glow + diagonal electric-lime light sheen sweep.
 */
export function SpotlightCard({
  children,
  delay = 0,
  className = '',
  glowColor = 'rgba(215, 243, 106, 0.22)',
  disableEntrance = false,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  glowColor?: string;
  disableEntrance?: boolean;
}) {
  const reduced = useReducedMotion();
  const isDesktopPointer = useDesktopFinePointer();
  const [cursor, setCursor] = useState<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });
  const [touchActive, setTouchActive] = useState(false);
  const [sheenRun, setSheenRun] = useState(0);

  const handleMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (!isDesktopPointer) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setCursor({ x: e.clientX - rect.left, y: e.clientY - rect.top, active: true });
  };

  const handleLeave = () => {
    setCursor((prev) => ({ ...prev, active: false }));
  };

  return (
    <motion.div
      initial={reduced || disableEntrance ? false : { opacity: 0.96, y: 20, scale: 0.975 }}
      whileInView={reduced || disableEntrance ? undefined : { opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 'some' }}
      whileHover={isDesktopPointer ? { y: -4, scale: 1.01 } : undefined}
      transition={{
        duration: reduced ? 0 : 0.42,
        delay: reduced ? 0 : Math.min(delay, 0.24),
        ease: JUNXION_EASE,
        y: { type: 'spring', stiffness: 360, damping: 28 },
        scale: { type: 'spring', stiffness: 360, damping: 28 },
      }}
      onViewportEnter={() => {
        if (!isDesktopPointer && !reduced) {
          setTouchActive(true);
          setSheenRun((n) => n + 1);
        }
      }}
      onViewportLeave={() => {
        if (!isDesktopPointer) setTouchActive(false);
      }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`relative overflow-hidden transition-[border-color,box-shadow] duration-300 ${
        isDesktopPointer && cursor.active
          ? 'border-[#D7F36A]/75 shadow-[0_22px_54px_-16px_rgba(0,0,0,0.68),0_0_32px_-8px_rgba(215,243,106,0.28)]'
          : ''
      } ${
        !isDesktopPointer && touchActive
          ? 'border-[#D7F36A]/60 shadow-[0_0_28px_-10px_rgba(215,243,106,0.34)]'
          : ''
      } ${className}`}
    >
      {/* Desktop cursor-tracking spotlight */}
      {isDesktopPointer && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-200"
          style={{
            opacity: cursor.active ? 1 : 0,
            background: `radial-gradient(380px circle at ${cursor.x}px ${cursor.y}px, ${glowColor}, transparent 66%)`,
          }}
        />
      )}

      {/* Mobile scroll-triggered electric-lime diagonal sheen sweep */}
      {!isDesktopPointer && sheenRun > 0 && !reduced && (
        <span
          key={sheenRun}
          aria-hidden="true"
          className="animate-card-sheen pointer-events-none absolute inset-y-0 left-0 z-20 w-[44%] bg-gradient-to-r from-transparent via-[#D7F36A]/22 to-transparent"
        />
      )}

      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}

/**
 * Preserved Phase 1 exports for untouched pages.
 */
export const FadeUp = Reveal;
export const SplitHeadline = TextReveal;
export const ProcessScrollBar = ScrollProgressLine;
