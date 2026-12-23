import { type ReactNode, type MouseEventHandler } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useReducedMotion } from '../MotionPrimitives';

type ElasticTone = 'lime' | 'glass-dark' | 'ink' | 'glass-light';

const TONE_CLASSES: Record<ElasticTone, string> = {
  lime:
    'bg-electricLime text-ink border border-electricLime hover:bg-pureWhite hover:border-pureWhite shadow-[0_12px_34px_-10px_rgba(215,243,106,0.48)] focus-visible:ring-electricLime focus-visible:ring-offset-ink',
  'glass-dark':
    'bg-white/[0.07] text-pureWhite border border-white/15 backdrop-blur-xl hover:bg-white/[0.12] hover:border-electricLime/50 hover:text-electricLime shadow-[0_12px_32px_-12px_rgba(0,0,0,0.5)] focus-visible:ring-electricLime focus-visible:ring-offset-ink',
  ink:
    'bg-ink text-pureWhite border border-ink hover:bg-electricLime hover:text-ink hover:border-ink shadow-[0_12px_28px_-10px_rgba(20,21,18,0.28)] focus-visible:ring-ink focus-visible:ring-offset-warmCanvas',
  'glass-light':
    'bg-white/80 text-ink border border-borderNeutral backdrop-blur-md hover:border-ink hover:bg-pureWhite focus-visible:ring-ink focus-visible:ring-offset-warmCanvas',
};

const BASE_CLASSES =
  'btn-shine-sweep group relative inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full font-display font-semibold tracking-[-0.01em] whitespace-nowrap transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 select-none';

function getMotionProps(reducedMotion: boolean) {
  if (reducedMotion) {
    return {};
  }
  return {
    whileHover: {
      scale: 1.03,
      rotate: [0, -1.5, 1.5, -0.5, 0],
      transition: {
        scale: { type: 'spring' as const, stiffness: 460, damping: 20 },
        rotate: { duration: 0.42, ease: 'easeOut' as const },
      },
    },
    whileTap: {
      scale: 0.96,
      transition: { type: 'spring' as const, stiffness: 520, damping: 18 },
    },
  };
}

interface SharedProps {
  children: ReactNode;
  tone?: ElasticTone;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_CLASSES: Record<'sm' | 'md' | 'lg', string> = {
  sm: 'px-4 py-2 text-xs sm:text-sm min-h-[44px]',
  md: 'px-6 py-3 text-sm min-h-[48px]',
  lg: 'px-7 py-3.5 text-sm sm:text-[15px] min-h-[50px]',
};

export function ElasticButton({
  children,
  tone = 'lime',
  size = 'md',
  className = '',
  type = 'button',
  disabled = false,
  onClick,
  ariaLabel,
}: SharedProps & {
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  ariaLabel?: string;
}) {
  const reducedMotion = useReducedMotion();
  const motionProps = disabled ? {} : getMotionProps(reducedMotion);

  return (
    <motion.button
      type={type}
      disabled={disabled}
      onClick={onClick}
      aria-label={ariaLabel}
      {...motionProps}
      className={`${BASE_CLASSES} ${SIZE_CLASSES[size]} ${TONE_CLASSES[tone]} disabled:cursor-not-allowed disabled:opacity-65 ${className}`}
    >
      {children}
    </motion.button>
  );
}

function getWrapperWidthClass(className: string): string {
  if (className.includes('sm:w-auto') && className.includes('w-full')) {
    return 'w-full sm:w-auto';
  }
  if (className.includes('w-full')) {
    return 'w-full';
  }
  return '';
}

export function ElasticLink({
  children,
  to,
  tone = 'lime',
  size = 'md',
  className = '',
  onClick,
}: SharedProps & {
  to: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
}) {
  const reducedMotion = useReducedMotion();
  const motionProps = getMotionProps(reducedMotion);
  const wrapperWidth = getWrapperWidthClass(className);

  return (
    <motion.span {...motionProps} className={`inline-flex ${wrapperWidth}`}>
      <Link
        to={to}
        onClick={onClick}
        className={`${BASE_CLASSES} ${SIZE_CLASSES[size]} ${TONE_CLASSES[tone]} ${className}`}
      >
        {children}
      </Link>
    </motion.span>
  );
}

export function ElasticAnchor({
  children,
  href,
  tone = 'lime',
  size = 'md',
  className = '',
  target,
  rel,
  onClick,
}: SharedProps & {
  href: string;
  target?: string;
  rel?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
}) {
  const reducedMotion = useReducedMotion();
  const motionProps = getMotionProps(reducedMotion);
  const wrapperWidth = getWrapperWidthClass(className);

  return (
    <motion.span {...motionProps} className={`inline-flex ${wrapperWidth}`}>
      <a
        href={href}
        target={target}
        rel={rel}
        onClick={onClick}
        className={`${BASE_CLASSES} ${SIZE_CLASSES[size]} ${TONE_CLASSES[tone]} ${className}`}
      >
        {children}
      </a>
    </motion.span>
  );
}
