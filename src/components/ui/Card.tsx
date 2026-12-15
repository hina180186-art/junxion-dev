import { ReactNode } from 'react';

export type CardSurface = 'white' | 'cream' | 'ivory' | 'obsidian' | 'dashed';

const SURFACE_CLASSES: Record<CardSurface, string> = {
  white: 'bg-white border border-[#E6E0D4] text-[#161513] shadow-[0_14px_36px_-14px_rgba(22,21,19,0.06)]',
  cream: 'bg-[#F2EDE2] border border-[#E6E0D4] text-[#161513]',
  ivory: 'bg-[#FAF8F3] border border-[#E6E0D4] text-[#161513]',
  obsidian: 'bg-[#0B0F0D] border border-white/10 text-[#FAF8F3]',
  dashed:
    'bg-[#F2EDE2]/60 border border-dashed border-[#B54D28]/55 text-[#161513]',
};

export function Card({
  children,
  surface = 'white',
  interactive = false,
  className = '',
}: {
  children: ReactNode;
  surface?: CardSurface;
  interactive?: boolean;
  className?: string;
}) {
  const hoverClasses = interactive
    ? 'transition-all duration-200 hover:-translate-y-1 hover:border-[#B54D28]/45 hover:shadow-[0_22px_50px_-16px_rgba(22,21,19,0.12)]'
    : '';

  return (
    <div
      className={`rounded-[20px] ${SURFACE_CLASSES[surface]} ${hoverClasses} ${className}`.trim()}
    >
      {children}
    </div>
  );
}

export type ChipVariant = 'neutral' | 'cream' | 'sage' | 'terracotta' | 'dark';

const CHIP_CLASSES: Record<ChipVariant, string> = {
  neutral: 'bg-white border border-[#E6E0D4] text-[#161513]',
  cream: 'bg-[#F2EDE2] border border-[#E6E0D4] text-[#161513]',
  sage: 'bg-[#E6F0EC] border border-[#123C2D]/15 text-[#123C2D]',
  terracotta: 'bg-[#B54D28] border border-[#B54D28] text-[#FAF8F3]',
  dark: 'bg-white/[0.06] border border-white/15 text-[#D4B996]',
};

export function Chip({
  children,
  variant = 'neutral',
  dot = false,
  className = '',
}: {
  children: ReactNode;
  variant?: ChipVariant;
  dot?: boolean;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 px-3 py-1 rounded-full font-mono text-xs uppercase tracking-[0.14em] font-medium whitespace-normal sm:whitespace-nowrap max-w-full ${CHIP_CLASSES[variant]} ${className}`.trim()}
    >
      {dot && <span className="w-1.5 h-1.5 rounded-full bg-[#C81E1E] shrink-0" aria-hidden="true" />}
      <span>{children}</span>
    </span>
  );
}
