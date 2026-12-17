/**
 * Centralized JUNXION Playful Precision Design Tokens.
 * Strictly follows the seven-color brand palette and three approved fonts.
 */
export const TOKENS = {
  colors: {
    ink: '#141512',
    warmCanvas: '#F4F1E9',
    electricLime: '#D7F36A',
    pureWhite: '#FFFFFF',
    softGraphite: '#272922',
    mutedStone: '#A9A99F',
    borderNeutral: '#DDDAD0',
  },
  radius: {
    control: '12px',
    card: '20px',
    cardLg: '24px',
    pill: '9999px',
  },
  shadows: {
    card: '0 14px 36px -14px rgba(20, 21, 18, 0.06)',
    cardHover: '0 22px 50px -16px rgba(20, 21, 18, 0.12)',
    floating: '0 28px 70px -18px rgba(20, 21, 18, 0.24)',
  },
  spacing: {
    sectionY: 'py-20 md:py-28',
    sectionCompactY: 'py-14 md:py-20',
    containerX: 'max-w-7xl mx-auto px-5 sm:px-8',
  },
} as const;
