import * as React from 'react'
import { cn } from '../utils/cn'

/**
 * Radio — single-choice selection within a group.
 * Use RadioGroup to group them with proper a11y (role=radiogroup).
 */

export interface RadioGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Name shared by all radios in the group. */
  name: string
  /** Currently selected value. */
  value: string
  onValueChange: (value: string) => void
}

export function RadioGroup({
  className,
  name,
  value,
  onValueChange,
  children,
  ...props
}: RadioGroupProps) {
  return (
    <div
      role="radiogroup"
      aria-label={(props['aria-label'] as string) ?? undefined}
      className={cn('flex flex-col gap-2.5', className)}
      {...props}
    >
      {React.Children.map(children, (child) =>
        React.isValidElement<RadioProps>(child)
          ? React.cloneElement(child, { name, checked: child.props.value === value, onCheckedChange: (v: boolean) => { if (v) onValueChange(child.props.value) } })
          : child,
      )}
    </div>
  )
}

export interface RadioProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'size' | 'value'> {
  /** Value this radio represents within its group. */
  value: string
  /** Controlled checked state (injected by RadioGroup when used in a group). */
  checked?: boolean
  onCheckedChange?: (checked: boolean) => void
  /** Optional label rendered alongside. */
  label?: React.ReactNode
}

export const Radio = React.forwardRef<HTMLInputElement, RadioProps>(
  ({ className, value, checked, onCheckedChange, label, id, ...props }, ref) => {
    const isChecked = checked ?? false
    const autoId = React.useId()
    const inputId = id ?? autoId
    return (
      <span className="inline-flex items-center gap-2.5">
        <input
          ref={ref}
          id={inputId}
          type="radio"
          className="peer absolute sr-only"
          value={value}
          checked={isChecked}
          onChange={(e) => onCheckedChange?.(e.target.checked)}
          {...props}
        />
        <span
          className={cn(
            'pointer-events-none inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full',
            'transition-[background-color] duration-[var(--duration-fast)] ease-[var(--ease-out)]',
            isChecked
              ? 'bg-[color:var(--tk-text-primary)]'
              : 'bg-[color:var(--tk-surface-container-high)]',
            'peer-focus-visible:shadow-[0_0_0_3px_var(--tk-focus-ring)]',
            className,
          )}
        >
          <span
            aria-hidden
            className={cn(
              'h-2.5 w-2.5 rounded-full bg-[color:var(--tk-surface-inverse)] transition-[transform,opacity] duration-[var(--duration-fast)] ease-[var(--ease-spring)]',
              !isChecked && 'scale-0 opacity-0',
            )}
          />
        </span>
        {label && (
          <label htmlFor={inputId} className="text-sm text-[color:var(--tk-text-primary)]">
            {label}
          </label>
        )}
      </span>
    )
  },
)
Radio.displayName = 'Radio'
