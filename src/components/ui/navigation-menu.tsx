'use client';

import * as React from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

/**
 * NavigationMenu — RTL-first dropdown navigation.
 *
 * - Triggers are real `<button>`s with `aria-expanded` / `aria-controls`.
 * - The panel is anchored with `inset-inline-start` (`start-0`) under the
 *   open trigger and slides/fades in (200ms, disabled on reduced motion).
 * - Keyboard: Enter/Space toggles, Arrow keys move between triggers
 *   (in RTL, ArrowLeft = next), Home/End jump, Escape closes the panel
 *   and returns focus to its trigger. Tabbing out or clicking outside
 *   also closes it.
 *
 * @example
 * ```tsx
 * <NavigationMenu>
 *   <NavigationMenuList>
 *     <NavigationMenuItem value="products">
 *       <NavigationMenuTrigger>محصولات</NavigationMenuTrigger>
 *       <NavigationMenuContent>
 *         <NavigationMenuLink href="/products/pouches/">پاکت‌ها</NavigationMenuLink>
 *         <NavigationMenuLink href="/products/sleeves/">شرینک اسلیو</NavigationMenuLink>
 *       </NavigationMenuContent>
 *     </NavigationMenuItem>
 *   </NavigationMenuList>
 * </NavigationMenu>
 * ```
 */

interface NavigationMenuContextValue {
  openValue: string | null;
  setOpenValue: (value: string | null) => void;
  registerTrigger: (value: string, el: HTMLButtonElement | null) => void;
  focusTrigger: (value: string) => void;
  moveTriggerFocus: (value: string, delta: 1 | -1) => void;
  focusBoundaryTrigger: (boundary: 'first' | 'last') => void;
}

const NavigationMenuContext = React.createContext<NavigationMenuContextValue | null>(null);

interface NavigationMenuItemContextValue {
  value: string;
}

const NavigationMenuItemContext =
  React.createContext<NavigationMenuItemContextValue | null>(null);

function useNavigationMenu() {
  const ctx = React.useContext(NavigationMenuContext);
  if (!ctx) throw new Error('NavigationMenu components must be used inside <NavigationMenu>.');
  return ctx;
}

function useNavigationMenuItem() {
  const ctx = React.useContext(NavigationMenuItemContext);
  if (!ctx)
    throw new Error('NavigationMenuTrigger/Content must be used inside <NavigationMenuItem>.');
  return ctx;
}

export interface NavigationMenuProps
  extends Omit<React.HTMLAttributes<HTMLElement>, 'onSelect'> {
  /** Accessible name of the nav landmark. */
  'aria-label'?: string;
}

export function NavigationMenu({
  className,
  'aria-label': ariaLabel = 'منوی اصلی',
  children,
  onKeyDown,
  onBlur,
  ...props
}: NavigationMenuProps) {
  const [openValue, setOpenValue] = React.useState<string | null>(null);
  const triggersRef = React.useRef(new Map<string, HTMLButtonElement>());
  const rootRef = React.useRef<HTMLElement>(null);

  const registerTrigger = React.useCallback(
    (value: string, el: HTMLButtonElement | null) => {
      if (el) triggersRef.current.set(value, el);
      else triggersRef.current.delete(value);
    },
    [],
  );

  const focusTrigger = React.useCallback((value: string) => {
    triggersRef.current.get(value)?.focus();
  }, []);

  const moveTriggerFocus = React.useCallback(
    (value: string, delta: 1 | -1) => {
      const values = [...triggersRef.current.keys()];
      const index = values.indexOf(value);
      if (index < 0 || values.length === 0) return;
      const next = values[(index + delta + values.length) % values.length];
      triggersRef.current.get(next)?.focus();
      // Keep the open panel following focus while arrow-navigating.
      setOpenValue((current) => (current ? next : current));
    },
    [],
  );

  const focusBoundaryTrigger = React.useCallback(
    (boundary: 'first' | 'last') => {
      const values = [...triggersRef.current.keys()];
      if (values.length === 0) return;
      const target = boundary === 'first' ? values[0] : values[values.length - 1];
      triggersRef.current.get(target)?.focus();
      setOpenValue((current) => (current ? target : current));
    },
    [],
  );

  // Close on outside pointer-down while a panel is open.
  React.useEffect(() => {
    if (!openValue) return;
    const onPointerDown = (event: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpenValue(null);
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [openValue]);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key === 'Escape' && openValue) {
      event.preventDefault();
      const triggerValue = openValue;
      setOpenValue(null);
      focusTrigger(triggerValue);
    }
    onKeyDown?.(event);
  };

  const handleBlur = (event: React.FocusEvent<HTMLElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setOpenValue(null);
    }
    onBlur?.(event);
  };

  const contextValue = React.useMemo<NavigationMenuContextValue>(
    () => ({
      openValue,
      setOpenValue,
      registerTrigger,
      focusTrigger,
      moveTriggerFocus,
      focusBoundaryTrigger,
    }),
    [openValue, registerTrigger, focusTrigger, moveTriggerFocus, focusBoundaryTrigger],
  );

  return (
    <NavigationMenuContext.Provider value={contextValue}>
      <nav
        ref={rootRef}
        aria-label={ariaLabel}
        className={cn('relative', className)}
        onKeyDown={handleKeyDown}
        onBlur={handleBlur}
        {...props}
      >
        {children}
      </nav>
    </NavigationMenuContext.Provider>
  );
}

export function NavigationMenuList({
  className,
  ...props
}: React.HTMLAttributes<HTMLUListElement>) {
  return <ul className={cn('flex items-center gap-1', className)} {...props} />;
}

export interface NavigationMenuItemProps extends React.HTMLAttributes<HTMLLIElement> {
  /** Stable id linking trigger ↔ panel. Auto-generated when omitted. */
  value?: string;
}

export function NavigationMenuItem({
  value: valueProp,
  className,
  children,
  onMouseEnter,
  ...props
}: NavigationMenuItemProps) {
  const autoValue = React.useId().replace(/:/g, '');
  const value = valueProp ?? autoValue;
  const { setOpenValue } = useNavigationMenu();

  return (
    <NavigationMenuItemContext.Provider value={{ value }}>
      <li
        className={cn('relative', className)}
        onMouseEnter={(event) => {
          setOpenValue(value);
          onMouseEnter?.(event);
        }}
        {...props}
      >
        {children}
      </li>
    </NavigationMenuItemContext.Provider>
  );
}

export type NavigationMenuTriggerProps = React.ButtonHTMLAttributes<HTMLButtonElement>;

export const NavigationMenuTrigger = React.forwardRef<
  HTMLButtonElement,
  NavigationMenuTriggerProps
>(function NavigationMenuTrigger({ className, children, onClick, onKeyDown, ...props }, ref) {
  const { value } = useNavigationMenuItem();
  const { openValue, setOpenValue, registerTrigger, moveTriggerFocus, focusBoundaryTrigger } =
    useNavigationMenu();
  const open = openValue === value;

  const handleRef = (el: HTMLButtonElement | null) => {
    registerTrigger(value, el);
    if (typeof ref === 'function') ref(el);
    else if (ref) (ref as React.MutableRefObject<HTMLButtonElement | null>).current = el;
  };

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    // Hover already opened the panel (mouseenter on the item), so a mouse
    // click landing on the open trigger must not immediately close it.
    // Keyboard activation (detail === 0) toggles as usual.
    if (!(open && event.detail > 0)) {
      setOpenValue(open ? null : value);
    }
    onClick?.(event);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    // RTL: content flows right→left, so ArrowLeft moves to the NEXT
    // trigger and ArrowRight to the previous one.
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      moveTriggerFocus(value, 1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      moveTriggerFocus(value, -1);
    } else if (event.key === 'Home') {
      event.preventDefault();
      focusBoundaryTrigger('first');
    } else if (event.key === 'End') {
      event.preventDefault();
      focusBoundaryTrigger('last');
    }
    onKeyDown?.(event);
  };

  return (
    <button
      ref={handleRef}
      type="button"
      id={`${value}-trigger`}
      data-nav-trigger={value}
      aria-expanded={open}
      aria-controls={`${value}-panel`}
      aria-haspopup="true"
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      className={cn(
        'inline-flex min-h-10 items-center gap-1.5 rounded-md px-3 py-2 text-sm font-medium',
        'text-foreground transition-colors duration-200 motion-reduce:transition-none',
        'hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40',
        open && 'text-primary',
        className,
      )}
      {...props}
    >
      {children}
      <ChevronDown
        aria-hidden="true"
        className={cn(
          'h-4 w-4 shrink-0 transition-transform duration-200 motion-reduce:transition-none',
          open && 'rotate-180',
        )}
      />
    </button>
  );
});

export interface NavigationMenuContentProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Panel edge aligned to the trigger. Defaults to inline-start. */
  align?: 'start' | 'end';
}

export function NavigationMenuContent({
  className,
  children,
  align = 'start',
  ...props
}: NavigationMenuContentProps) {
  const { value } = useNavigationMenuItem();
  const { openValue } = useNavigationMenu();
  const open = openValue === value;
  const [shown, setShown] = React.useState(false);

  React.useEffect(() => {
    if (!open) {
      setShown(false);
      return;
    }
    const frame = requestAnimationFrame(() => setShown(true));
    return () => cancelAnimationFrame(frame);
  }, [open]);

  if (!open) return null;

  return (
    <div
      className={cn('absolute top-full z-50 pt-2', align === 'start' ? 'start-0' : 'end-0')}
      {...props}
    >
      <div
        id={`${value}-panel`}
        role="region"
        aria-labelledby={`${value}-trigger`}
        className={cn(
          'min-w-56 overflow-hidden rounded-lg border border-border bg-background shadow-lg',
          'transition-[opacity,transform] duration-200 motion-reduce:transition-none',
          shown ? 'translate-y-0 opacity-100' : 'translate-y-1 opacity-0',
          className,
        )}
      >
        <div className="grid gap-1 p-2">{children}</div>
      </div>
    </div>
  );
}

export type NavigationMenuLinkProps = React.AnchorHTMLAttributes<HTMLAnchorElement>;

export const NavigationMenuLink = React.forwardRef<HTMLAnchorElement, NavigationMenuLinkProps>(
  function NavigationMenuLink({ className, ...props }, ref) {
    return (
      <a
        ref={ref}
        className={cn(
          'flex items-center gap-2 rounded-md px-3 py-2 text-sm leading-6 text-foreground',
          'transition-colors duration-200 motion-reduce:transition-none',
          'hover:bg-primary/5 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40',
          className,
        )}
        {...props}
      />
    );
  },
);
