import * as React from 'react';
import { cn } from '@/lib/utils';

/**
 * Input — RTL-first text field with start/end addons and inline error.
 *
 * - Logical properties only (ps/pe), so addons flip correctly in RTL/LTR.
 * - `type="tel" | "email"` (or the `ltr` prop) renders the value LTR
 *   while the surrounding form stays RTL.
 * - Font size is 16px on iOS (`@supports` guard) to prevent Safari
 *   focus-zoom; `text-sm` elsewhere.
 *
 * @example
 * ```tsx
 * <Field label="ایمیل" hint="برای ارسال پیش‌فاکتور استفاده می‌شود" htmlFor="email">
 *   <Input id="email" type="email" placeholder="name@example.com"
 *     startAddon={<Mail className="h-4 w-4" aria-hidden="true" />} />
 * </Field>
 * ```
 */

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** Icon/text pinned to the inline-start side (right in RTL). */
  startAddon?: React.ReactNode;
  /** Icon/text pinned to the inline-end side (left in RTL). */
  endAddon?: React.ReactNode;
  /** Error message; renders a mild red border + `text-xs` message below. */
  error?: string;
  /** Force LTR value alignment (auto-enabled for `type="tel" | "email"`). */
  ltr?: boolean;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(function Input(
  {
    className,
    startAddon,
    endAddon,
    error,
    ltr,
    dir,
    id,
    type = 'text',
    disabled,
    'aria-describedby': describedByProp,
    ...props
  },
  ref,
) {
  const autoId = React.useId().replace(/:/g, '');
  const inputId = id ?? autoId;
  const errorId = `${inputId}-error`;
  const isLtr = dir ? dir === 'ltr' : ltr === true || type === 'email' || type === 'tel';
  const describedBy =
    [describedByProp, error ? errorId : undefined].filter(Boolean).join(' ') || undefined;

  return (
    <div className="w-full">
      <div
        className={cn(
          'flex h-10 items-center rounded-md border bg-background text-foreground',
          'transition-[border-color,box-shadow] duration-200 motion-reduce:transition-none',
          error
            ? 'border-destructive/60 focus-within:ring-2 focus-within:ring-destructive/20'
            : 'border-border hover:border-foreground/30 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/25',
          disabled && 'opacity-60',
          className,
        )}
      >
        {startAddon ? (
          <span className="flex shrink-0 items-center ps-3 text-muted-foreground">{startAddon}</span>
        ) : null}
        <input
          ref={ref}
          id={inputId}
          type={type}
          dir={dir ?? (isLtr ? 'ltr' : undefined)}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={cn(
            'h-full w-full min-w-0 flex-1 bg-transparent text-foreground outline-none',
            'placeholder:text-muted-foreground',
            startAddon ? 'ps-1' : 'ps-3',
            endAddon ? 'pe-1' : 'pe-3',
            // >=16px on iOS prevents Safari focus-zoom; text-sm elsewhere.
            'text-sm [@supports(-webkit-touch-callout:none)]:text-base',
          )}
          {...props}
        />
        {endAddon ? (
          <span className="flex shrink-0 items-center pe-3 text-muted-foreground">{endAddon}</span>
        ) : null}
      </div>
      {error ? (
        <p id={errorId} role="alert" className="mt-1.5 text-xs leading-5 text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
});

export interface FieldProps {
  /** Visible label text (Persian). */
  label?: string;
  /** Helper text shown under the field; hidden while an error is present. */
  hint?: string;
  /** Error forwarded to the child `Input` (border + message + ARIA wiring). */
  error?: string;
  /** Shows a `*` marker next to the label. Pair with `required` on the input. */
  required?: boolean;
  /** `id` of the child input; derived from the child when omitted. */
  htmlFor?: string;
  className?: string;
  children: React.ReactNode;
}

/** Wraps a label + control + hint/error in a consistent vertical rhythm. */
export function Field({ label, hint, error, required, htmlFor, className, children }: FieldProps) {
  const childProps = React.isValidElement(children)
    ? (children.props as InputProps)
    : undefined;
  const labelFor = htmlFor ?? childProps?.id;
  const hintId = labelFor ? `${labelFor}-hint` : undefined;

  let control = children;
  if (React.isValidElement(children)) {
    const existingDescribedBy = childProps?.['aria-describedby'];
    const mergedDescribedBy =
      [existingDescribedBy, hint && !error ? hintId : undefined].filter(Boolean).join(' ') ||
      undefined;
    control = React.cloneElement(children as React.ReactElement<InputProps>, {
      ...(error ? { error } : {}),
      ...(mergedDescribedBy ? { 'aria-describedby': mergedDescribedBy } : {}),
    });
  }

  return (
    <div className={cn('flex w-full flex-col gap-1.5', className)}>
      {label ? (
        <label htmlFor={labelFor} className="text-sm font-medium leading-6 text-foreground">
          {label}
          {required ? (
            <span aria-hidden="true" className="ms-1 text-destructive">
              *
            </span>
          ) : null}
        </label>
      ) : null}
      {control}
      {hint && !error ? (
        <p id={hintId} className="text-xs leading-5 text-muted-foreground">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export { Input };
export default Input;
