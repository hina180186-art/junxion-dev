interface BrandLogoProps {
  variant?: 'dark' | 'light';
  className?: string;
}

/**
 * Official JUNXION minimalist geometric wordmark SVG.
 * Renders wordmark ONLY (no sub-label) on a fully transparent canvas:
 * - variant="dark" uses #0B0F0D letters (for #FAF8F3 light navbar)
 * - variant="light" uses #FAF8F3 letters (for #0B0F0D dark footer)
 * - Signature split-waist X with #C81E1E Signal Crimson upper-right diagonal slash extending above cap-height.
 */
export function BrandLogo({
  variant = 'dark',
  className = 'h-6 w-auto',
}: BrandLogoProps) {
  const ink = variant === 'dark' ? '#0B0F0D' : '#FAF8F3';

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 344 62"
      fill="none"
      role="img"
      aria-label="JUNXION"
      className={className}
    >
      {/* J: wide extended curve rising smoothly on the right vertical */}
      <path
        d="M41.5 21H48.2V40.4C48.2 48.3 43.1 52.5 33.4 52.5H18.8C10.9 52.5 7.4 48.2 7.4 42.6V40.6H14.1V42.2C14.1 45.2 16 46.8 20.1 46.8H33C39.2 46.8 41.5 44.5 41.5 39.6V21Z"
        fill={ink}
      />

      {/* U: wide extended geometric bowl */}
      <path
        d="M56.2 21H62.9V39.6C62.9 44.5 65.8 46.8 71.5 46.8H84.4C90.1 46.8 93 44.5 93 39.6V21H99.7V40.2C99.7 48.3 94.3 52.5 85 52.5H70.9C61.6 52.5 56.2 48.3 56.2 40.2V21Z"
        fill={ink}
      />

      {/* N (left): wide extended diagonal */}
      <path
        d="M108.5 52.5V21H115.6L143.4 44.3V21H150.1V52.5H143L115.2 29.2V52.5H108.5Z"
        fill={ink}
      />

      {/* X: upper-left diagonal meeting the horizontal waist split */}
      <path d="M157 21H167.2L187 34.8H175.6L157 21Z" fill={ink} />

      {/* X: lower inverted-V base below the horizontal waist split */}
      <path
        d="M155.2 52.5L173.4 38.2H187.8L207.2 52.5H196.4L180.7 40.9L165.4 52.5H155.2Z"
        fill={ink}
      />

      {/* X: Signal Crimson (#C81E1E) upper-right slash extending above cap-height with flat horizontal cut */}
      <path d="M174.8 34.8L199.4 7.5H211.6L187 34.8H174.8Z" fill="#C81E1E" />

      {/* I: crisp vertical stem matching stroke weight */}
      <rect x="216.5" y="21" width="6.7" height="31.5" fill={ink} />

      {/* O: wide rounded geometric stadium */}
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M247.4 21H267.6C276.4 21 282.4 25.3 282.4 33V40.5C282.4 48.2 276.4 52.5 267.6 52.5H247.4C238.6 52.5 232.6 48.2 232.6 40.5V33C232.6 25.3 238.6 21 247.4 21ZM248.2 26.8C241.8 26.8 239.3 29.2 239.3 33.6V39.9C239.3 44.3 241.8 46.7 248.2 46.7H266.8C273.2 46.7 275.7 44.3 275.7 39.9V33.6C275.7 29.2 273.2 26.8 266.8 26.8H248.2Z"
        fill={ink}
      />

      {/* N (right): matches left N */}
      <path
        d="M291 52.5V21H298.1L325.9 44.3V21H332.6V52.5H325.5L297.7 29.2V52.5H291Z"
        fill={ink}
      />
    </svg>
  );
}
