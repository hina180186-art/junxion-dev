interface LogoProps {
  variant?: 'dark' | 'light';
  showStudioLabel?: boolean;
  className?: string;
}

/**
 * Official JUNXION geometric wordmark SVG matched directly to Minimalist JUNXION Logo:
 * Transparent canvas, bold geometric sans letterforms (`variant="dark"` #161513 / `"light"` #FAF8F3),
 * and Signal Crimson (#C81E1E) upper-right X waist + diagonal stroke.
 */
export function Logo({
  variant = 'dark',
  showStudioLabel = false,
  className = 'h-6 w-auto',
}: LogoProps) {
  const ink = variant === 'dark' ? '#161513' : '#FAF8F3';
  const labelColor = variant === 'dark' ? 'text-[#66615A]' : 'text-[#A3ABA7]';

  const wordmark = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 338 64"
      fill="none"
      role="img"
      aria-label="JUNXION"
      className={className}
    >
      {/* J */}
      <path
        d="M42 22H48.2V40.8C48.2 48.2 43.4 52 34.4 52H19.4C12.2 52 9.6 48.1 9.6 43.6V41H15.8V42.6C15.8 45.2 17.5 46.4 21.4 46.4H33.8C39.6 46.4 42 44.3 42 39.6V22Z"
        fill={ink}
      />

      {/* U */}
      <path
        d="M55.5 22H61.7V39.8C61.7 44.3 64.4 46.4 69.8 46.4H83.2C88.6 46.4 91.3 44.3 91.3 39.8V22H97.5V40.5C97.5 48.2 92.4 52 83.8 52H69.2C60.6 52 55.5 48.2 55.5 40.5V22Z"
        fill={ink}
      />

      {/* N (left) */}
      <path
        d="M105.5 52V22H112.1L139.2 44.3V22H145.4V52H138.8L111.7 29.7V52H105.5Z"
        fill={ink}
      />

      {/* X base strokes: top-left -> bottom-right (\) + lower-left leg (/) with clean separation seam */}
      <path d="M152 22H161.2L204.4 52H195.2L152 22Z" fill={ink} />
      <path d="M151 52L169.4 38.6H178.2L160.2 52H151Z" fill={ink} />

      {/* X Signature Signal Crimson horizontal waist & sweeping top-right stroke */}
      <path
        d="M167.2 35.6L173.4 30.8H184.6L199.6 10.5H211.2L192.4 35.6H167.2Z"
        fill="#C81E1E"
      />

      {/* I */}
      <rect x="213.5" y="22" width="6.2" height="30" fill={ink} />

      {/* O */}
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M242.5 22H262.5C270.8 22 276.6 26 276.6 33.4V40.6C276.6 48 270.8 52 262.5 52H242.5C234.2 52 228.4 48 228.4 40.6V33.4C228.4 26 234.2 22 242.5 22ZM243.4 27.5C237.4 27.5 234.6 29.7 234.6 33.9V40.1C234.6 44.3 237.4 46.5 243.4 46.5H261.6C267.6 46.5 270.4 44.3 270.4 40.1V33.9C270.4 29.7 267.6 27.5 261.6 27.5H243.4Z"
        fill={ink}
      />

      {/* N (right) */}
      <path
        d="M284.5 52V22H291.1L318.2 44.3V22H324.4V52H317.8L290.7 29.7V52H284.5Z"
        fill={ink}
      />
    </svg>
  );

  if (!showStudioLabel) {
    return wordmark;
  }

  return (
    <span className="inline-flex items-center gap-2.5">
      {wordmark}
      <span
        className={`font-mono text-xs leading-[1.1] uppercase tracking-[0.14em] ${labelColor}`}
      >
        DIGITAL
        <br />
        STUDIO
      </span>
    </span>
  );
}
