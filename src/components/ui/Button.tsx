import { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Loader2 } from 'lucide-react';

export type ButtonVariant = 'primary' | 'secondary' | 'secondary-dark' | 'tertiary';
export type ButtonSize = 'sm' | 'md' | 'lg';
export type ButtonArrow = 'none' | 'right' | 'external';

interface BaseProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  arrow?: ButtonArrow;
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  className?: string;
  to?: string;
  href?: string;
  target?: string;
  rel?: string;
}

type ButtonProps = BaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseProps | 'children'>;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'rounded-full bg-[#B54D28] hover:bg-[#9A3F1F] active:bg-[#873619] text-[#FAF8F3] shadow-[0_10px_28px_-8px_rgba(181,77,40,0.45)] focus-visible:ring-[#B54D28] focus-visible:ring-offset-[#FAF8F3]',
  secondary:
    'rounded-full bg-white hover:bg-[#F2EDE2] active:bg-[#EAE3D5] border border-[#E6E0D4] hover:border-[#161513]/30 text-[#161513] focus-visible:ring-[#B54D28] focus-visible:ring-offset-[#FAF8F3]',
  'secondary-dark':
    'rounded-full bg-white/[0.06] hover:bg-white/[0.12] active:bg-white/[0.16] border border-white/20 text-[#FAF8F3] focus-visible:ring-[#D4B996] focus-visible:ring-offset-[#0B0F0D]',
  tertiary:
    'rounded-lg bg-transparent text-[#B54D28] hover:text-[#9A3F1F] active:text-[#873619] px-1 underline-offset-4 hover:underline focus-visible:ring-[#B54D28] focus-visible:ring-offset-[#FAF8F3]',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'min-h-[44px] px-4 py-2 text-sm',
  md: 'min-h-[44px] sm:min-h-[46px] px-5 py-2.5 text-sm sm:text-base',
  lg: 'min-h-[48px] px-7 py-3.5 text-base',
};

const TERTIARY_SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'min-h-[44px] py-2 text-sm',
  md: 'min-h-[44px] py-2 text-sm sm:text-base',
  lg: 'min-h-[48px] py-2.5 text-base',
};

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  arrow = 'none',
  loading = false,
  disabled = false,
  fullWidth = false,
  className = '',
  to,
  href,
  target,
  rel,
  type = 'button',
  ...rest
}: ButtonProps) {
  const isDisabled = disabled || loading;
  const sizeClass = variant === 'tertiary' ? TERTIARY_SIZE_CLASSES[size] : SIZE_CLASSES[size];

  const classes = [
    'group inline-flex items-center justify-center gap-2 font-semibold transition-all duration-200',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
    isDisabled ? 'opacity-60 cursor-not-allowed pointer-events-none' : 'active:scale-[0.98]',
    fullWidth ? 'w-full' : '',
    VARIANT_CLASSES[variant],
    sizeClass,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const icon = loading ? (
    <Loader2 className="w-4 h-4 animate-spin shrink-0" strokeWidth={1.75} aria-hidden="true" />
  ) : arrow === 'right' ? (
    <ArrowRight
      className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
      strokeWidth={1.75}
      aria-hidden="true"
    />
  ) : arrow === 'external' ? (
    <ArrowUpRight
      className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      strokeWidth={1.75}
      aria-hidden="true"
    />
  ) : null;

  if (to && !isDisabled) {
    return (
      <Link to={to} className={classes}>
        <span>{children}</span>
        {icon}
      </Link>
    );
  }

  if (href && !isDisabled) {
    const resolvedTarget = target ?? (href.startsWith('http') ? '_blank' : undefined);
    const resolvedRel = rel ?? (resolvedTarget === '_blank' ? 'noreferrer' : undefined);
    return (
      <a href={href} target={resolvedTarget} rel={resolvedRel} className={classes}>
        <span>{children}</span>
        {icon}
      </a>
    );
  }

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      className={classes}
      {...rest}
    >
      <span>{children}</span>
      {icon}
    </button>
  );
}
