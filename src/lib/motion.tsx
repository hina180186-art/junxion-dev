import {
  type ReactNode,
  type RefObject,
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';
import {
  AnimatePresence,
  type MotionValue,
  motion,
  useMotionValueEvent,
  useReducedMotion as useFramerReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowRight, Plus } from 'lucide-react';

/** Smooth deceleration easing curve (calm, crisp, zero overshoot). */
export const MOTION_EASE = [0.28, 0.11, 0.32, 1] as const;

export const MOTION_DURATION = {
  micro: 0.48,
  section: 0.72,
  fast: 0.24,
} as const;

export const TILE_SPRING = {
  type: 'spring' as const,
  stiffness: 300,
  damping: 30,
};

/** Bulletproof viewport config: NEVER locks tall mobile sections at opacity: 0. */
export const REVEAL_VIEWPORT = {
  once: true,
  amount: 'some' as const,
};

export function useReducedMotion(): boolean {
  return Boolean(useFramerReducedMotion());
}

function subscribeWidth(onStoreChange: () => void) {
  window.addEventListener('resize', onStoreChange, { passive: true });
  return () => window.removeEventListener('resize', onStoreChange);
}

export function useIsDesktop(minWidth = 1024): boolean {
  return useSyncExternalStore(
    subscribeWidth,
    () => typeof window !== 'undefined' && window.innerWidth >= minWidth,
    () => false
  );
}

function subscribeHoverMedia(onStoreChange: () => void) {
  const mql = window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 1024px)');
  if (mql.addEventListener) {
    mql.addEventListener('change', onStoreChange);
    return () => mql.removeEventListener('change', onStoreChange);
  }
  mql.addListener(onStoreChange);
  return () => mql.removeListener(onStoreChange);
}

export function useDesktopFinePointer(): boolean {
  return useSyncExternalStore(
    subscribeHoverMedia,
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 1024px)').matches,
    () => false
  );
}

/* -------------------------------------------------------------------------- */
/* ScrollTrack + Pinned                                                       */
/* -------------------------------------------------------------------------- */

const ScrollTrackContext = createContext<MotionValue<number> | null>(null);

export function useScrollTrackProgress(): MotionValue<number> | null {
  return useContext(ScrollTrackContext);
}

export function ScrollTrack({
  children,
  heightClass = 'lg:h-[220svh]',
  className = '',
  id,
}: {
  children: ReactNode | ((progress: MotionValue<number>) => ReactNode);
  heightClass?: string;
  className?: string;
  id?: string;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  const progress = useTransform(smoothProgress, (v) =>
    reducedMotion ? 1 : Math.min(1, Math.max(0, v))
  );

  return (
    <div id={id} ref={trackRef} className={`relative ${heightClass} ${className}`}>
      <ScrollTrackContext.Provider value={progress}>
        {typeof children === 'function' ? children(progress) : children}
      </ScrollTrackContext.Provider>
    </div>
  );
}

export function Pinned({
  children,
  topClass = 'lg:top-[64px] lg:h-[calc(100svh-64px)]',
  className = '',
}: {
  children: ReactNode;
  topClass?: string;
  className?: string;
}) {
  return (
    <div
      className={`lg:sticky ${topClass} lg:flex lg:items-center ${className}`}
    >
      <div className="w-full">{children}</div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* MonotonicStepRail (strictly monotonic completion from one progress value)  */
/* -------------------------------------------------------------------------- */

export function computeMonotonicActiveIndex(
  progress: number,
  stepCount: number,
  thresholds?: readonly number[]
): number {
  if (stepCount <= 0) return -1;
  const clamped = Math.min(1, Math.max(0, progress));
  if (thresholds && thresholds.length === stepCount) {
    let active = -1;
    for (let i = 0; i < stepCount; i += 1) {
      if (clamped >= thresholds[i]) {
        active = i;
      } else {
        break;
      }
    }
    return active;
  }
  const idx = Math.floor(clamped * stepCount);
  if (clamped < 0.02) return 0;
  return Math.min(stepCount - 1, Math.max(0, idx));
}

export interface MonotonicStepRailState {
  progress: MotionValue<number>;
  activeIndex: number;
  tipPercent: MotionValue<string>;
}

export function useMonotonicStepRail({
  targetRef,
  externalProgress,
  stepCount,
  thresholds,
  offset = ['start 82%', 'end 68%'],
  reducedMotion,
}: {
  targetRef?: RefObject<HTMLElement>;
  externalProgress?: MotionValue<number> | null;
  stepCount: number;
  thresholds?: readonly number[];
  offset?: NonNullable<Parameters<typeof useScroll>[0]>['offset'];
  reducedMotion: boolean;
}): MonotonicStepRailState {
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset,
  });

  const baseProgress = externalProgress ?? scrollYProgress;
  const smoothed = useSpring(baseProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  const progress = useTransform(externalProgress ?? smoothed, (v) =>
    reducedMotion ? 1 : Math.min(1, Math.max(0, v))
  );

  const tipPercent = useTransform(
    progress,
    (v) => `${(Math.min(1, Math.max(0, v)) * 100).toFixed(2)}%`
  );

  const [activeIndex, setActiveIndex] = useState<number>(() =>
    reducedMotion
      ? stepCount - 1
      : computeMonotonicActiveIndex(baseProgress.get(), stepCount, thresholds)
  );

  useEffect(() => {
    const next = reducedMotion
      ? stepCount - 1
      : computeMonotonicActiveIndex(baseProgress.get(), stepCount, thresholds);
    setActiveIndex((prev) => (prev === next ? prev : next));
  }, [baseProgress, reducedMotion, stepCount, thresholds]);

  useMotionValueEvent(progress, 'change', (latest) => {
    if (reducedMotion) return;
    const next = computeMonotonicActiveIndex(latest, stepCount, thresholds);
    setActiveIndex((prev) => (prev === next ? prev : next));
  });

  return { progress, activeIndex, tipPercent };
}

export interface StepRailItem {
  num: string;
  title: string;
  description: string;
}

export function MonotonicStepRail({
  steps,
  activeIndex,
  progress,
  orientation = 'vertical',
  tone = 'dark',
  onSelectStep,
  className = '',
}: {
  steps: readonly StepRailItem[];
  activeIndex: number;
  progress: MotionValue<number>;
  orientation?: 'vertical' | 'horizontal';
  tone?: 'dark' | 'light';
  onSelectStep?: (idx: number) => void;
  className?: string;
}) {
  const reducedMotion = useReducedMotion();
  const isDark = tone === 'dark';

  if (orientation === 'horizontal') {
    return (
      <div className={`relative ${className}`}>
        {/* Mobile vertical rail */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute bottom-12 left-[19px] top-5 w-[2px] md:hidden ${
            isDark ? 'bg-warmCanvas/20' : 'bg-borderNeutral'
          }`}
        >
          <motion.div
            style={{ scaleY: reducedMotion ? 1 : progress }}
            className={`h-full w-full origin-top ${isDark ? 'bg-electricLime' : 'bg-ink'}`}
          />
        </div>

        <ol className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-6">
          {steps.map((step, idx) => {
            const isComplete = reducedMotion || idx <= activeIndex;
            const isLast = idx === steps.length - 1;
            return (
              <li
                key={step.num}
                data-step-num={step.num}
                data-complete={isComplete ? 'true' : 'false'}
                className="relative pl-14 md:pl-0"
              >
                {/* Circle row with connector precisely centered at top-1/2 (never slicing circle borders) */}
                <div className="absolute left-0 top-0 md:relative md:mb-5 md:flex md:items-center">
                  <span
                    aria-hidden="true"
                    className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 font-mono text-xs font-bold tabular-nums transition-colors duration-200 ${
                      isComplete
                        ? isDark
                          ? 'border-electricLime bg-electricLime text-ink'
                          : 'border-ink bg-electricLime text-ink'
                        : isDark
                        ? 'border-warmCanvas/30 bg-ink text-warmCanvas/75'
                        : 'border-borderNeutral bg-pureWhite text-ink/70'
                    }`}
                  >
                    {step.num}
                  </span>
                  {!isLast && (
                    <div
                      aria-hidden="true"
                      className={`hidden md:block absolute left-10 right-[-24px] top-1/2 -translate-y-1/2 h-[2px] ${
                        isDark ? 'bg-warmCanvas/20' : 'bg-borderNeutral'
                      }`}
                    >
                      <motion.div
                        initial={false}
                        animate={{
                          scaleX: reducedMotion
                            ? 1
                            : idx < activeIndex
                            ? 1
                            : 0,
                        }}
                        transition={{ duration: reducedMotion ? 0 : 0.25, ease: MOTION_EASE }}
                        className={`h-full w-full origin-left ${
                          isDark ? 'bg-electricLime' : 'bg-ink'
                        }`}
                      />
                    </div>
                  )}
                </div>
                <h3
                  className={`font-display text-lg font-bold tracking-tight transition-colors duration-200 ${
                    isDark ? 'text-pureWhite' : 'text-ink'
                  }`}
                >
                  {step.title}
                </h3>
                <p
                  className={`mt-2 text-sm leading-relaxed transition-colors duration-200 ${
                    isDark ? 'text-warmCanvas/80' : 'text-ink/75'
                  }`}
                >
                  {step.description}
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    );
  }

  return (
    <div className={`relative pl-14 sm:pl-16 ${className}`}>
      {/* Vertical track */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-16 left-5 top-5 w-[2px] sm:bottom-20 sm:left-6 ${
          isDark ? 'bg-warmCanvas/20' : 'bg-borderNeutral'
        }`}
      >
        <motion.div
          style={{ scaleY: reducedMotion ? 1 : progress }}
          className={`h-full w-full origin-top ${isDark ? 'bg-electricLime' : 'bg-ink'}`}
        />
      </div>

      <ol className="space-y-8 md:space-y-10">
        {steps.map((step, idx) => {
          const isComplete = reducedMotion || idx <= activeIndex;
          const isCurrent = idx === activeIndex;
          const Wrapper = onSelectStep ? 'button' : 'div';
          return (
            <li
              key={step.num}
              data-step-num={step.num}
              data-complete={isComplete ? 'true' : 'false'}
              className={`relative border-b pb-8 last:border-b-0 last:pb-0 ${
                isDark ? 'border-warmCanvas/15' : 'border-borderNeutral'
              }`}
            >
              <span
                aria-hidden="true"
                className={`absolute -left-14 top-0 z-10 flex h-10 w-10 items-center justify-center rounded-full border-2 font-mono text-xs font-bold tabular-nums transition-colors duration-200 sm:-left-16 sm:h-12 sm:w-12 sm:text-sm ${
                  isComplete
                    ? isDark
                      ? 'border-electricLime bg-electricLime text-ink'
                      : 'border-ink bg-electricLime text-ink'
                    : isDark
                    ? 'border-warmCanvas/30 bg-ink text-warmCanvas/75'
                    : 'border-borderNeutral bg-pureWhite text-ink/70'
                }`}
              >
                {step.num}
              </span>

              <Wrapper
                {...(onSelectStep
                  ? {
                      type: 'button' as const,
                      onClick: () => onSelectStep(idx),
                      className:
                        'w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electricLime rounded-lg',
                    }
                  : {})}
              >
                {/* Single crisp number inside the circle ONLY (no duplicate 01 01 prefix) */}
                <h3
                  className={`font-display text-xl font-bold tracking-tight transition-opacity duration-200 sm:text-2xl ${
                    isDark ? 'text-pureWhite' : 'text-ink'
                  } ${isCurrent || isComplete ? 'opacity-100' : 'opacity-80'}`}
                >
                  {step.title}
                </h3>
                <p
                  className={`mt-1.5 max-w-xl text-sm leading-relaxed transition-colors duration-200 sm:text-base ${
                    isDark
                      ? isComplete
                        ? 'text-warmCanvas/90'
                        : 'text-warmCanvas/75'
                      : isComplete
                      ? 'text-ink/85'
                      : 'text-ink/70'
                  }`}
                >
                  {step.description}
                </p>
              </Wrapper>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* ScrubText (word-by-word opacity only, never dims above-the-fold H1)        */
/* -------------------------------------------------------------------------- */

function ScrubWord({
  word,
  index,
  total,
  progress,
}: {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const start = (index / total) * 0.78;
  const end = Math.min(1, start + 0.22);
  const opacity = useTransform(progress, [start, end], [0.28, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.26em]">
      {word}
    </motion.span>
  );
}

export function ScrubText({
  text,
  className = '',
  as = 'p',
}: {
  text: string;
  className?: string;
  as?: 'p' | 'div';
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const isDesktop = useIsDesktop(640);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 88%', 'center 52%'],
  });

  const Tag = as;
  const words = text.split(/\s+/).filter(Boolean);

  if (reducedMotion || !isDesktop) {
    return (
      <div ref={containerRef}>
        <motion.div
          initial={reducedMotion ? false : { opacity: 0.35 }}
          whileInView={{ opacity: 1 }}
          viewport={REVEAL_VIEWPORT}
          transition={{ duration: reducedMotion ? 0 : MOTION_DURATION.section, ease: MOTION_EASE }}
        >
          <Tag className={className}>{text}</Tag>
        </motion.div>
      </div>
    );
  }

  return (
    <div ref={containerRef}>
      <Tag className={className}>
        {words.map((word, idx) => (
          <ScrubWord
            key={`${word}-${idx}`}
            word={word}
            index={idx}
            total={words.length}
            progress={scrollYProgress}
          />
        ))}
      </Tag>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* ZoomFrame                                                                  */
/* -------------------------------------------------------------------------- */

export function ZoomFrame({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const isDesktop = useIsDesktop(1024);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 92%', 'center 56%'],
  });

  const scale = useTransform(scrollYProgress, [0, 1], isDesktop ? [0.9, 1] : [0.96, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [0.78, 1]);
  const borderRadius = useTransform(scrollYProgress, [0, 1], isDesktop ? [32, 24] : [24, 20]);

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ scale, opacity, borderRadius }} className="overflow-hidden">
        {children}
      </motion.div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* BentoGrid / BentoTile                                                      */
/* -------------------------------------------------------------------------- */

export function BentoGrid({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`grid gap-4 md:gap-6 ${className}`}>{children}</div>;
}

export function BentoTile({
  children,
  index = 0,
  surface = 'paper',
  className = '',
}: {
  children: ReactNode;
  index?: number;
  surface?: 'paper' | 'ink' | 'plain';
  className?: string;
}) {
  const reducedMotion = useReducedMotion();
  const finePointer = useDesktopFinePointer();

  const surfaceClass =
    surface === 'paper'
      ? 'rounded-[24px] md:rounded-[28px] border border-borderNeutral bg-pureWhite p-6 md:p-8 shadow-card transition-colors duration-200 hover:border-ink/30'
      : surface === 'ink'
      ? 'rounded-[24px] md:rounded-[28px] border border-warmCanvas/15 bg-softGraphite p-6 md:p-8 transition-colors duration-200 hover:border-electricLime/70'
      : '';

  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0, y: 18, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={REVEAL_VIEWPORT}
      transition={{
        duration: reducedMotion ? 0 : 0.36,
        delay: reducedMotion ? 0 : Math.min(index, 5) * 0.03,
        ease: MOTION_EASE,
      }}
      whileHover={reducedMotion || !finePointer ? undefined : { scale: 1.012 }}
      whileTap={reducedMotion || finePointer ? undefined : { scale: 0.985 }}
      className={`${surfaceClass} ${className}`}
    >
      {children}
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/* StickyStack                                                                */
/* -------------------------------------------------------------------------- */

function StickyStackItem({
  children,
  index,
  total,
  className = '',
}: {
  children: ReactNode;
  index: number;
  total: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const isDesktop = useIsDesktop(1024);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 25%', 'end 10%'],
  });

  const isLast = index === total - 1;
  const scale = useTransform(scrollYProgress, [0, 1], isLast ? [1, 1] : [1, 0.96]);
  const opacity = useTransform(scrollYProgress, [0, 1], isLast ? [1, 1] : [1, 0.85]);

  if (!isDesktop || reducedMotion) {
    return (
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={REVEAL_VIEWPORT}
        transition={{ duration: reducedMotion ? 0 : MOTION_DURATION.micro, ease: MOTION_EASE }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <div
      ref={ref}
      style={{ top: `${96 + index * 20}px` }}
      className={`sticky ${className}`}
    >
      <motion.div style={{ scale, opacity }}>{children}</motion.div>
    </div>
  );
}

export function StickyStack({
  items,
  className = '',
}: {
  items: ReactNode[];
  className?: string;
}) {
  return (
    <div className={`space-y-4 lg:space-y-6 ${className}`}>
      {items.map((item, idx) => (
        <StickyStackItem key={idx} index={idx} total={items.length}>
          {item}
        </StickyStackItem>
      ))}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* ParallaxLayer (fine pointers >= 1024px ONLY)                               */
/* -------------------------------------------------------------------------- */

export function ParallaxLayer({
  children,
  offsetPx = 18,
  className = '',
}: {
  children: ReactNode;
  offsetPx?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const finePointer = useDesktopFinePointer();
  const reducedMotion = useReducedMotion();
  const clamped = Math.min(20, Math.max(4, offsetPx));

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [clamped, -clamped]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={finePointer && !reducedMotion ? { y } : undefined}>
        {children}
      </motion.div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* LocalNav (sticky below compacted 64px header with layoutId scroll-spy)     */
/* -------------------------------------------------------------------------- */

export interface LocalNavItem {
  id: string;
  label: string;
}

export function LocalNav({
  items,
  ariaLabel = 'Page sections',
}: {
  items: readonly LocalNavItem[];
  ariaLabel?: string;
}) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? '');
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!sections.length || typeof IntersectionObserver === 'undefined') return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-120px 0px -55% 0px', threshold: 0 }
    );

    sections.forEach((sec) => io.observe(sec));
    return () => io.disconnect();
  }, [items]);

  const handleJump = (id: string) => {
    setActiveId(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <nav
      aria-label={ariaLabel}
      className="sticky top-[64px] z-30 border-b border-borderNeutral bg-warmCanvas/95 backdrop-blur-xl"
    >
      <div className="mx-auto flex max-w-7xl items-center gap-1 overflow-x-auto px-5 py-2.5 sm:px-6 lg:px-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {items.map((item) => {
          const isActive = item.id === activeId;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleJump(item.id)}
              className={`relative shrink-0 whitespace-nowrap rounded-full px-3.5 py-2 min-h-[38px] text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink sm:text-sm ${
                isActive ? 'text-pureWhite font-semibold' : 'text-ink/75 hover:text-ink'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="local-nav-active-pill"
                  transition={reducedMotion ? { duration: 0 } : TILE_SPRING}
                  className="absolute inset-0 -z-10 rounded-full bg-ink"
                />
              )}
              {item.label}
            </button>
          );
        })}
      </div>
    </nav>
  );
}

/* -------------------------------------------------------------------------- */
/* LinkArrow                                                                  */
/* -------------------------------------------------------------------------- */

export function LinkArrow({
  children,
  tone = 'light',
  className = '',
}: {
  children: ReactNode;
  tone?: 'light' | 'dark';
  className?: string;
}) {
  return (
    <span
      className={`group/arrow inline-flex items-center gap-1.5 text-sm font-semibold transition-colors ${
        tone === 'dark'
          ? 'text-electricLime hover:text-pureWhite'
          : 'text-ink underline decoration-ink/40 underline-offset-4 hover:decoration-ink'
      } ${className}`}
    >
      <span>{children}</span>
      <ArrowRight
        className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover/arrow:translate-x-[3px]"
        strokeWidth={1.8}
        aria-hidden="true"
      />
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/* ScrollProgress (2px Electric Lime top bar)                                 */
/* -------------------------------------------------------------------------- */

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });
  const reducedMotion = useReducedMotion();

  if (reducedMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed left-0 right-0 top-0 z-50 h-[2px] origin-left bg-electricLime"
    />
  );
}

/* -------------------------------------------------------------------------- */
/* AnimatedAccordion                                                          */
/* -------------------------------------------------------------------------- */

export function AnimatedAccordion({
  id,
  title,
  meta,
  isOpen,
  onToggle,
  children,
  tone = 'light',
}: {
  id: string;
  title: ReactNode;
  meta?: ReactNode;
  isOpen: boolean;
  onToggle: () => void;
  children: ReactNode;
  tone?: 'light' | 'dark';
}) {
  const reducedMotion = useReducedMotion();
  const isDark = tone === 'dark';

  return (
    <div
      className={`border-b ${isDark ? 'border-warmCanvas/15' : 'border-borderNeutral'}`}
    >
      <button
        id={`${id}-trigger`}
        type="button"
        aria-expanded={isOpen}
        aria-controls={`${id}-panel`}
        onClick={onToggle}
        className={`flex w-full min-h-[60px] items-center justify-between gap-4 py-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 ${
          isDark
            ? 'focus-visible:ring-electricLime text-pureWhite'
            : 'focus-visible:ring-ink text-ink'
        }`}
      >
        <div className="flex min-w-0 items-baseline gap-3 sm:gap-4">
          {meta}
          <span className="font-display text-base font-bold tracking-tight sm:text-lg">
            {title}
          </span>
        </div>

        <motion.span
          aria-hidden="true"
          animate={reducedMotion ? undefined : { rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.2, ease: MOTION_EASE }}
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors ${
            isOpen
              ? 'border-ink bg-electricLime text-ink'
              : isDark
              ? 'border-warmCanvas/25 bg-softGraphite text-pureWhite'
              : 'border-borderNeutral bg-warmCanvas text-ink'
          }`}
        >
          <Plus className="h-4 w-4" strokeWidth={2} />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={`${id}-panel`}
            role="region"
            aria-labelledby={`${id}-trigger`}
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.28, ease: MOTION_EASE }}
            className="overflow-hidden"
          >
            <div className="pb-5">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
