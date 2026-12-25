import React from 'react';

type LoadingDotsSize = 'sm' | 'md' | 'lg';

interface LoadingDotsProps {
  /** Accessible status text announced to screen readers. */
  label?: string;
  size?: LoadingDotsSize;
  /** `inherit` lets the dots take the surrounding text color (e.g. inside a filled button). */
  tone?: 'accent' | 'inherit';
  className?: string;
}

const DOTS = [0, 1, 2, 3, 4];

export function LoadingDots({
  label = 'در حال بارگذاری…',
  size = 'md',
  tone = 'accent',
  className = '',
}: LoadingDotsProps) {
  return (
    <span
      className={`loading-dots loading-dots--${size} loading-dots--${tone}${className ? ` ${className}` : ''}`}
      role="status"
      aria-live="polite"
    >
      <span className="loading-dots__row" aria-hidden="true">
        {DOTS.map((index) => (
          <span
            key={index}
            className="loading-dots__dot"
            style={{ '--loading-dot-index': index } as React.CSSProperties}
          />
        ))}
      </span>
      <span className="sr-only">{label}</span>
    </span>
  );
}
