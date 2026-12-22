import {
  ReactNode,
  RefObject,
  useEffect,
  useState,
  useSyncExternalStore,
  MouseEvent as ReactMouseEvent,
} from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion as useFramerReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion';

export const JUNXION_EASE = [0.28, 0.11, 0.32, 1] as const;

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
        hidden: { opacity: 0, y: 14 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.42, ease: JUNXION_EASE },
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
 * Subtle short route fade transition respecting prefers-reduced-motion.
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
    return <>{children}</>;
  }

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={routeKey}
        initial={{ opacity: 0.92 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0.96 }}
        transition={{ duration: 0.16, ease: JUNXION_EASE }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

/**
 * Preserved Phase 1 exports for untouched pages.
 */
export const FadeUp = Reveal;
export const SplitHeadline = TextReveal;
export const ProcessScrollBar = ScrollProgressLine;
