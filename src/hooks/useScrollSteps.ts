import { type RefObject, useEffect, useState } from 'react';
import {
  type MotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';

type ScrollOffset = NonNullable<Parameters<typeof useScroll>[0]>['offset'];

export interface UseScrollStepsOptions {
  targetRef: RefObject<HTMLElement>;
  thresholds: readonly number[];
  offset?: ScrollOffset;
  reducedMotion: boolean;
}

export interface UseScrollStepsResult {
  /** Clamped progress [0, 1] for scaling the progress line without React re-renders. */
  progress: MotionValue<number>;
  /** CSS percentage string ("0%".."100%") driving the leading dot position off React render cycle. */
  tipPosition: MotionValue<string>;
  /** Motion opacity [0 | 1] for the leading glow dot (hidden at exact 0 / 1 or reduced motion). */
  tipOpacity: MotionValue<number>;
  /** Count of sequentially filled steps (0..thresholds.length), updating React only on boundary crossing. */
  filledCount: number;
}

/**
 * Computes strictly monotonic sequential step count from progress [0, 1].
 * A later step can never be filled while an earlier step is empty.
 */
export function getSequentialFilledCount(
  progress: number,
  thresholds: readonly number[],
  reducedMotion: boolean
): number {
  if (reducedMotion) return thresholds.length;
  const clamped = Math.min(1, Math.max(0, progress));
  let count = 0;
  for (let i = 0; i < thresholds.length; i += 1) {
    if (clamped >= thresholds[i]) {
      count = i + 1;
    } else {
      break;
    }
  }
  return count;
}

export function useScrollSteps({
  targetRef,
  thresholds,
  offset = ['start 85%', 'end 72%'],
  reducedMotion,
}: UseScrollStepsOptions): UseScrollStepsResult {
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset,
  });

  const smoothed = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 28,
    restDelta: 0.001,
  });

  const progress = useTransform(smoothed, (latest) =>
    reducedMotion ? 1 : Math.min(1, Math.max(0, latest))
  );

  const tipPosition = useTransform(
    progress,
    (v) => `${(Math.min(1, Math.max(0, v)) * 100).toFixed(2)}%`
  );

  const tipOpacity = useTransform<number, number>(progress, (v) =>
    !reducedMotion && v > 0.02 && v < 0.975 ? 1 : 0
  );

  const [filledCount, setFilledCount] = useState<number>(() =>
    reducedMotion ? thresholds.length : 0
  );

  // Sync cleanly on initial mount / hash jump / reduced-motion toggle without per-frame churn
  useEffect(() => {
    const initialCount = getSequentialFilledCount(
      scrollYProgress.get(),
      thresholds,
      reducedMotion
    );
    setFilledCount((prev) => (prev === initialCount ? prev : initialCount));
  }, [reducedMotion, scrollYProgress, thresholds]);

  useMotionValueEvent(progress, 'change', (latest) => {
    const nextCount = getSequentialFilledCount(latest, thresholds, reducedMotion);
    setFilledCount((prev) => (prev === nextCount ? prev : nextCount));
  });

  return {
    progress,
    tipPosition,
    tipOpacity,
    filledCount,
  };
}
