'use client';

import React, { useCallback, useRef, useState } from 'react';

export interface ElasticCounterProps {
  initialValue?: number;
  step?: number;
  formatValue?: (value: number) => string;
  onChange?: (value: number) => void;
  ariaLabel: string;
  icon?: React.ReactNode;
  className?: string;
}

let sharedNumberFormat: Intl.NumberFormat | null = null;
function defaultFormat(value: number): string {
  if (typeof Intl === 'undefined') return String(value);
  sharedNumberFormat ??= new Intl.NumberFormat('fa-IR');
  return sharedNumberFormat.format(value);
}

/**
 * A clickable number that increments and bounces elastically on every press.
 * Consecutive quick clicks cleanly restart the keyframes because the class is
 * removed, layout is flushed with `offsetWidth`, then the class is re-added.
 */
export function ElasticCounter({
  initialValue = 0,
  step = 1,
  formatValue = defaultFormat,
  onChange,
  ariaLabel,
  icon,
  className = '',
}: ElasticCounterProps) {
  const [value, setValue] = useState(initialValue);
  const currentValueRef = useRef(initialValue);
  const valueNodeRef = useRef<HTMLSpanElement>(null);

  const handleClick = useCallback(() => {
    const node = valueNodeRef.current;
    if (node) {
      node.classList.remove('is-bumping');
      // Force a synchronous style/layout flush so rapid clicks restart the animation from 0%.
      void node.offsetWidth;
      node.classList.add('is-bumping');
    }

    const next = currentValueRef.current + step;
    currentValueRef.current = next;
    setValue(next);
    onChange?.(next);
  }, [onChange, step]);

  return (
    <button
      type="button"
      aria-label={ariaLabel}
      className={`elastic-counter${className ? ` ${className}` : ''}`}
      onClick={handleClick}
    >
      {icon ? (
        <span className="elastic-counter__icon" aria-hidden="true">
          {icon}
        </span>
      ) : null}
      <span ref={valueNodeRef} className="elastic-counter__value" aria-live="polite" aria-atomic="true">
        {formatValue(value)}
      </span>
    </button>
  );
}
