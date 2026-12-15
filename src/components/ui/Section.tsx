import { ReactNode } from 'react';
import { TextReveal } from '../MotionPrimitives';

export type SectionTone = 'ivory' | 'cream' | 'obsidian';

const TONE_CLASSES: Record<SectionTone, string> = {
  ivory: 'bg-[#FAF8F3] text-[#161513]',
  cream: 'bg-[#F2EDE2] text-[#161513]',
  obsidian: 'bg-[#0B0F0D] text-[#FAF8F3]',
};

export function Section({
  children,
  tone = 'ivory',
  grid = false,
  borderY = false,
  compact = false,
  id,
  className = '',
}: {
  children: ReactNode;
  tone?: SectionTone;
  grid?: boolean;
  borderY?: boolean;
  compact?: boolean;
  id?: string;
  className?: string;
}) {
  const borderClass = borderY
    ? tone === 'obsidian'
      ? 'border-y border-white/10'
      : 'border-y border-[#E6E0D4]'
    : '';
  const padClass = compact ? 'py-14 md:py-20' : 'py-20 md:py-28';
  const gridClass = grid ? 'bg-architectural-grid' : '';

  return (
    <section
      id={id}
      className={`relative ${TONE_CLASSES[tone]} ${borderClass} ${gridClass} ${padClass} ${className}`.trim()}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">{children}</div>
    </section>
  );
}

export function SectionHeader({
  eyebrow,
  beforeAccent,
  accent,
  afterAccent,
  intro,
  align = 'left',
  dark = false,
  tone = 'ivory',
  as = 'h2',
  immediate = false,
  className = '',
}: {
  eyebrow?: string;
  beforeAccent: string;
  accent?: string;
  afterAccent?: string;
  intro?: string;
  align?: 'left' | 'center';
  dark?: boolean;
  tone?: SectionTone;
  as?: 'h1' | 'h2' | 'h3';
  immediate?: boolean;
  className?: string;
}) {
  const alignClass = align === 'center' ? 'text-center mx-auto max-w-3xl' : 'max-w-2xl';
  const headingColor = dark ? 'text-[#FAF8F3]' : 'text-[#161513]';
  const eyebrowColor = dark
    ? 'text-[#D4B996]'
    : tone === 'cream'
    ? 'text-[#9A3F1F]'
    : 'text-[#66615A]';
  const accentColor = dark ? 'text-[#D4B996]' : 'text-[#B54D28]';
  const introColor = dark ? 'text-[#A3ABA7]' : 'text-[#66615A]';

  return (
    <div className={`${alignClass} ${className}`.trim()}>
      {eyebrow && (
        <span
          className={`font-mono text-xs uppercase tracking-[0.18em] font-medium block mb-3 ${eyebrowColor}`}
        >
          {eyebrow}
        </span>
      )}

      <TextReveal
        as={as}
        immediate={immediate}
        className={`${as === 'h1' ? 'font-display-hero' : 'font-section-h2'} ${headingColor} mb-4`}
      >
        {beforeAccent}
        {accent && (
          <>
            {' '}
            <span className={`font-serif italic font-normal ${accentColor} lg:whitespace-nowrap`}>
              {accent}
            </span>
          </>
        )}
        {afterAccent && ` ${afterAccent}`}
      </TextReveal>

      {intro && (
        <p className={`font-body-fluid ${introColor} ${align === 'center' ? 'mx-auto max-w-2xl' : ''}`}>
          {intro}
        </p>
      )}
    </div>
  );
}
