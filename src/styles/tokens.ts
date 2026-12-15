/**
 * Centralized design tokens for JUNXION Digital Studio.
 * Synchronized with src/index.css custom properties and tailwind.config.js.
 */
export const TOKENS = {
  colors: {
    ivory: '#FAF8F3',
    cream: '#F2EDE2',
    surface: '#FFFFFF',
    border: '#E6E0D4',
    obsidian: '#0B0F0D',
    obsidianCard: '#111614',
    terracotta: '#B54D28',
    terracottaHover: '#9A3F1F',
    emerald: '#123C2D',
    champagne: '#D4B996',
    crimson: '#C81E1E',
    sage: '#E6F0EC',
    ink: '#161513',
    mutedInk: '#66615A',
    darkInk: '#FAF8F3',
    darkMuted: '#A3ABA7',
  },
  radius: {
    control: '12px',
    card: '20px',
    cardLg: '24px',
    pill: '9999px',
  },
  shadows: {
    card: '0 14px 36px -14px rgba(22, 21, 19, 0.06)',
    cardHover: '0 22px 50px -16px rgba(22, 21, 19, 0.12)',
    floating: '0 28px 70px -18px rgba(11, 15, 13, 0.22)',
    primaryCta: '0 10px 28px -8px rgba(181, 77, 40, 0.45)',
  },
  gradients: {
    heroAmbient:
      'radial-gradient(ellipse at 18% 42%, rgba(181, 77, 40, 0.11), transparent 52%), radial-gradient(ellipse at 82% 28%, rgba(18, 60, 45, 0.12), transparent 56%)',
    darkObsidianAmbient:
      'radial-gradient(60% 70% at 22% 18%, rgba(18, 60, 45, 0.55), transparent 65%), radial-gradient(60% 70% at 82% 84%, rgba(181, 77, 40, 0.42), transparent 65%)',
  },
  spacing: {
    sectionY: 'py-20 md:py-28',
    sectionCompactY: 'py-14 md:py-20',
    containerX: 'max-w-7xl mx-auto px-5 sm:px-8',
  },
} as const;
