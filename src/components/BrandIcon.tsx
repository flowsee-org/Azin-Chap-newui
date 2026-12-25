import React from 'react';
import { withBasePath } from '@/lib/assets';

interface BrandIconProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  /** Brand slug from the bundled Iranian brand-icons library (e.g. "kalleh", "pegah", "zar"). */
  name: string;
  /** "color" (default) or "mono" variant. Client strip shows full-color logos at all times. */
  variant?: 'color' | 'mono';
}

/**
 * Renders a brand logo from the locally-bundled Iranian brand-icons library
 * (public/brand-icons/*.svg, sourced from the Vibe Club brand-icons collection).
 *
 * Rendered as a plain <img> (not inline SVG) so the client-logo CSS can size it
 * consistently with the bundled PNG logos via object-fit: contain.
 * Bundling locally (instead of fetching at runtime) keeps the always-visible
 * client marquee fast and free of an external-network dependency.
 */
export function BrandIcon({ name, variant = 'color', alt, ...props }: BrandIconProps) {
  const file = variant === 'mono' ? `${name}-mono.svg` : `${name}.svg`;
  return (
    <img
      src={withBasePath(`/brand-icons/${file}`)}
      alt={alt ?? name}
      loading="lazy"
      decoding="async"
      {...props}
    />
  );
}