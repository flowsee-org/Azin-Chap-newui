import React from 'react';
import { withBasePath } from '@/lib/assets';

interface BrandIconProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  /** Brand slug from the bundled Iranian brand-icons library (e.g. "kalleh", "pegah", "zar"). */
  name: string;
  /** "color" (default) or "mono" variant. Color logos are greyscaled by client-strip CSS and revealed on hover. */
  variant?: 'color' | 'mono';
}

/**
 * Renders a brand logo from the locally-bundled Iranian brand-icons library
 * (public/brand-icons/*.svg, sourced from the Vibe Club brand-icons collection).
 *
 * Rendered as a plain <img> (not inline SVG) so the existing client-logo CSS
 * keeps working unchanged: `.client-strip-logo` greyscale + hover-to-color,
 * and `.niaar-brand-logo img` sizing with object-fit: contain for wide marks.
 * Bundling locally (instead of fetching at runtime) keeps the always-visible
 * client marquee fast and free of an external-network dependency.
 */
export function BrandIcon({ name, variant = 'color', ...props }: BrandIconProps) {
  const file = variant === 'mono' ? `${name}-mono.svg` : `${name}.svg`;
  return (
    <img
      src={withBasePath(`/brand-icons/${file}`)}
      loading="lazy"
      decoding="async"
      {...props}
    />
  );
}