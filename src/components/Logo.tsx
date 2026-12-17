import { BrandLogo } from './BrandLogo';

interface LogoProps {
  variant?: 'dark' | 'light';
  className?: string;
}

export function Logo({ variant = 'dark', className = 'h-6 w-auto' }: LogoProps) {
  return <BrandLogo variant={variant} className={className} />;
}
