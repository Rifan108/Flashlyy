import logoDark from '../assets/images/flashlyy-logo-dark.webp';
import logoLight from '../assets/images/flashlyy-logo-light.webp';

interface BrandLogoProps {
  variant?: 'dark' | 'light';
  className?: string;
}

/**
 * Renders the original FLASHLYY logo lockup preserving exact proportions (608x299).
 */
export function BrandLogo({ variant = 'dark', className = 'h-12 w-auto' }: BrandLogoProps) {
  return (
    <img
      src={variant === 'light' ? logoLight : logoDark}
      alt="FLASHLYY — Photography & Videography"
      width={608}
      height={299}
      decoding="async"
      draggable={false}
      className={`select-none object-contain ${className}`}
    />
  );
}
