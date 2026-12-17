interface BrandLogoProps {
  variant?: 'dark' | 'light';
  className?: string;
}

/**
 * Official JUNXION. minimalist geometric wordmark rendered cleanly from
 * /images/junxion-logo.png (transparent alpha PNG, zero red strokes).
 * - variant="dark" displays the solid Ink mark on light surfaces (#F4F1E9 / #FFFFFF)
 * - variant="light" inverts cleanly to pure white on dark surfaces (#141512)
 */
export function BrandLogo({
  variant = 'dark',
  className = 'h-6 w-auto',
}: BrandLogoProps) {
  return (
    <img
      src="/images/junxion-logo.png"
      alt="JUNXION."
      width={691}
      height={102}
      decoding="async"
      className={`object-contain select-none ${
        variant === 'light' ? 'brightness-0 invert' : 'brightness-0 opacity-95'
      } ${className}`}
    />
  );
}
