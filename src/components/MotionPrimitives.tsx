import { ReactNode, RefObject, useSyncExternalStore } from 'react';
import { motion, useReducedMotion, useScroll } from 'framer-motion';

export const JUNXION_EASE = [0.22, 1, 0.36, 1] as const;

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

function getFinePointerServerSnapshot(): boolean {
  return false;
}

/**
 * Enables desktop-only cursor tilt only on fine-pointer viewports >= 1024px.
 * Automatically disabled on touch screens (< 1024px) and under prefers-reduced-motion.
 */
export function useDesktopFinePointer(): boolean {
  const prefersReduced = useReducedMotion();
  const fineWide = useSyncExternalStore(
    subscribeFinePointer,
    getFinePointerSnapshot,
    getFinePointerServerSnapshot
  );
  return !prefersReduced && fineWide;
}

/**
 * Lightweight Framer Motion elevation reveal safe on mobile and desktop.
 */
export function FadeUp({
  children,
  delay = 0,
  immediate = false,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  immediate?: boolean;
  className?: string;
}) {
  if (immediate) {
    return (
      <motion.div
        initial={{ opacity: 0.94, y: 12 }}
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
      initial={{ opacity: 0.92, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.42, delay, ease: JUNXION_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Masked editorial headline reveal padded cleanly (`pt-1 pb-3`) so tall Fraunces italic
 * ascenders and descenders never clip.
 */
export function SplitHeadline({
  as = 'h2',
  lines,
  children,
  immediate = false,
  className = '',
}: {
  as?: 'h1' | 'h2';
  lines?: ReactNode[];
  children?: ReactNode;
  immediate?: boolean;
  className?: string;
}) {
  const Tag = as;
  const content = lines ?? [children];

  return (
    <Tag className={className}>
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
              viewport={{ once: true, amount: 0.1 }}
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
 * Framer Motion `useScroll` horizontal progress line for the 4-step Process section.
 */
export function ProcessScrollBar({ targetRef }: { targetRef: RefObject<HTMLElement | null> }) {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['start 82%', 'end 62%'],
  });

  if (prefersReduced) {
    return <div className="h-[2px] w-full bg-[#B54D28]" />;
  }

  return (
    <motion.div
      style={{ scaleX: scrollYProgress, transformOrigin: 'left center' }}
      className="h-[2px] w-full bg-[#B54D28]"
    />
  );
}
