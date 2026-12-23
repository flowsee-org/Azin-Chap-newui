'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

/**
 * Dock — macOS-style magnification dock.
 *
 * Each icon scales with a cosine falloff from the pointer:
 *
 *   factor(d) = (cos(π · d / range) + 1) / 2        (d = distance to icon center)
 *   size      = baseSize + (maxSize - baseSize) · factor(d)
 *
 * Icons also lift (`translateY`) and internally scale as they grow.
 * Sizes are lerped toward their targets with `requestAnimationFrame`
 * for a smooth glide, and settle back to `baseSize` on mouse-leave.
 * Keyboard focus magnifies the focused icon; `prefers-reduced-motion`
 * disables magnification entirely.
 *
 * @example
 * ```tsx
 * <Dock
 *   className="fixed bottom-4 inset-x-0 mx-auto w-fit"
 *   items={[
 *     { id: 'home', label: 'خانه', icon: <Home className="h-full w-full" />, active: true },
 *     { id: 'search', label: 'جستجو', icon: <Search className="h-full w-full" /> },
 *   ]}
 * />
 * ```
 */

export interface DockItemData {
  id: string;
  /** Tooltip + accessible name (Persian). */
  label: string;
  /** Icon node; sized by the dock via CSS transform, so `h-full w-full` works best. */
  icon: React.ReactNode;
  /** Shows the active dot indicator under the icon. */
  active?: boolean;
  href?: string;
  /** Anchor target for `href` items (e.g. `_blank` for external links). */
  target?: string;
  /** Anchor `rel` for `href` items. */
  rel?: string;
  /** Download the `href` target instead of navigating to it. */
  download?: boolean;
  onClick?: (event: React.MouseEvent) => void;
}

export interface DockProps {
  items: DockItemData[];
  /** Resting icon size in px. Default 48. */
  baseSize?: number;
  /** Size of the icon directly under the pointer. Default 80. */
  maxSize?: number;
  /** Falloff range in px from an icon center. Default 120. */
  range?: number;
  /** Extra upward lift in px at full magnification. Default 10. */
  lift?: number;
  'aria-label'?: string;
  className?: string;
}

export function Dock({
  items,
  baseSize = 48,
  maxSize = 80,
  range = 120,
  lift = 10,
  'aria-label': ariaLabel = 'داک برنامه‌ها',
  className,
}: DockProps) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const buttonRefs = React.useRef<Array<HTMLElement | null>>([]);
  const innerRefs = React.useRef<Array<HTMLElement | null>>([]);
  const centersRef = React.useRef<number[]>([]);
  const sizesRef = React.useRef<number[]>(items.map(() => baseSize));
  const mouseXRef = React.useRef<number | null>(null);
  const focusedRef = React.useRef<number | null>(null);
  const reducedMotionRef = React.useRef(false);
  const rafRef = React.useRef<number | null>(null);
  const [restWidth, setRestWidth] = React.useState<number | undefined>(undefined);

  React.useEffect(() => {
    reducedMotionRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  // Lock the container to its resting width so magnification does not
  // re-center the dock (and shift icon centers) in the layout.
  React.useEffect(() => {
    const el = containerRef.current;
    if (el) setRestWidth(Math.round(el.getBoundingClientRect().width));
  }, [items.length, baseSize]);

  // Icon centers are measured at rest (before magnification shifts layout).
  const measureCenters = React.useCallback(() => {
    centersRef.current = buttonRefs.current.map((el) => (el ? el.offsetLeft + baseSize / 2 : 0));
  }, [baseSize]);

  const targetFor = React.useCallback(
    (index: number) => {
      if (reducedMotionRef.current) return baseSize;
      if (focusedRef.current === index) return maxSize;
      const mouseX = mouseXRef.current;
      if (mouseX == null) return baseSize;
      const containerLeft = containerRef.current?.getBoundingClientRect().left ?? 0;
      const center = centersRef.current[index];
      if (center == null) return baseSize;
      const distance = Math.abs(mouseX - containerLeft - center);
      if (distance >= range) return baseSize;
      const factor = (Math.cos((distance / range) * Math.PI) + 1) / 2;
      return baseSize + (maxSize - baseSize) * factor;
    },
    [baseSize, maxSize, range],
  );

  const tick = React.useCallback(() => {
    let settled = true;
    sizesRef.current = sizesRef.current.map((current, index) => {
      const target = targetFor(index);
      const next = current + (target - current) * 0.18;
      if (Math.abs(target - next) > 0.1) settled = false;
      const size = Math.abs(target - next) <= 0.1 ? target : next;
      const el = buttonRefs.current[index];
      if (el) {
        el.style.width = `${size}px`;
        el.style.height = `${size}px`;
      }
      const inner = innerRefs.current[index];
      if (inner) {
        const factor = maxSize > baseSize ? (size - baseSize) / (maxSize - baseSize) : 0;
        inner.style.transform = `translateY(${-lift * factor}px)`;
      }
      return size;
    });
    if (!settled || mouseXRef.current != null || focusedRef.current != null) {
      rafRef.current = requestAnimationFrame(tick);
    } else {
      rafRef.current = null;
    }
  }, [targetFor, baseSize, maxSize, lift]);

  const startLoop = React.useCallback(() => {
    if (rafRef.current == null) rafRef.current = requestAnimationFrame(tick);
  }, [tick]);

  React.useEffect(() => {
    const onResize = () => measureCenters();
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('resize', onResize);
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
    };
  }, [measureCenters]);

  const handleMouseEnter = () => {
    measureCenters();
  };

  const handleMouseMove = (event: React.MouseEvent) => {
    mouseXRef.current = event.clientX;
    startLoop();
  };

  const handleMouseLeave = () => {
    mouseXRef.current = null;
    startLoop();
  };

  const handleFocus = (event: React.FocusEvent) => {
    const index = Number((event.target as HTMLElement).dataset.dockIndex ?? -1);
    focusedRef.current = index >= 0 ? index : null;
    measureCenters();
    startLoop();
  };

  const handleBlur = (event: React.FocusEvent) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      focusedRef.current = null;
      startLoop();
    }
  };

  return (
    <div
      ref={containerRef}
      role="navigation"
      aria-label={ariaLabel}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onFocus={handleFocus}
      onBlur={handleBlur}
      style={{ width: restWidth }}
      className={cn(
        'relative inline-flex items-end justify-center gap-2 rounded-2xl border border-border bg-background/80 px-3 pb-1.5 pt-2 shadow-lg backdrop-blur-md',
        className,
      )}
    >
      {items.map((item, index) => {
        const commonProps = {
          'aria-label': item.label,
          'data-dock-index': index,
          onClick: item.onClick,
          className: cn(
            'group/dock-item relative flex items-end justify-center rounded-[28%] text-foreground',
            'transition-colors duration-200 motion-reduce:transition-none',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40',
          ),
          style: { width: baseSize, height: baseSize },
        } as const;

        const iconNode = (
          <>
            <span
              ref={(el) => {
                innerRefs.current[index] = el;
              }}
              aria-hidden="true"
              className="pointer-events-none flex h-full w-full origin-bottom-center items-center justify-center will-change-transform"
            >
              {item.icon}
            </span>
            <span
              aria-hidden="true"
              className={cn(
                'pointer-events-none absolute bottom-full start-1/2 mb-3 -translate-x-1/2 whitespace-nowrap rounded-md bg-foreground px-2 py-1 text-xs leading-5 text-background',
                'opacity-0 transition-opacity duration-200 motion-reduce:transition-none',
                'group-hover/dock-item:opacity-100 group-focus-within/dock-item:opacity-100',
              )}
            >
              {item.label}
            </span>
          </>
        );

        return (
          <div key={item.id} className="group/dock-item flex flex-col items-center">
            {item.href ? (
              <a
                {...commonProps}
                href={item.href}
                target={item.target}
                rel={item.rel}
                download={item.download || undefined}
                aria-current={item.active ? 'page' : undefined}
                ref={(el) => {
                  buttonRefs.current[index] = el;
                }}
              >
                {iconNode}
              </a>
            ) : (
              <button
                {...commonProps}
                type="button"
                ref={(el) => {
                  buttonRefs.current[index] = el;
                }}
              >
                {iconNode}
              </button>
            )}
            <span
              aria-hidden="true"
              className={cn(
                'mt-1 h-1 w-1 rounded-full bg-foreground transition-opacity duration-200 motion-reduce:transition-none',
                item.active ? 'opacity-100' : 'opacity-0',
              )}
            />
          </div>
        );
      })}
    </div>
  );
}

export default Dock;
