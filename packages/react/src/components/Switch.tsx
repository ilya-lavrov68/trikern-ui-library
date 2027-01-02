import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../utils/cn'

/**
 * Switch — a toggle for a single on/off setting.
 * Keyboard accessible: a real <button>, aria-checked, focus ring.
 */
const switchVariants = cva(
  [
    'relative inline-flex shrink-0 items-center rounded-full',
    'transition-colors duration-[var(--duration-base)] ease-[var(--ease-out)]',
    'focus-visible:outline-none focus-visible:shadow-[0_0_0_3px_var(--tk-focus-ring)]',
    'disabled:pointer-events-none disabled:opacity-[0.45]',
    // Monochrome: checked = inverse surface, unchecked = tonal container (no border).
    'data-[state=checked]:bg-[color:var(--tk-surface-inverse)]',
    'data-[state=unchecked]:bg-[color:var(--tk-surface-container-high)]',
  ],
  {
    variants: {
      size: {
        md: 'h-11 w-11',
        lg: 'h-13 w-13',
      },
    },
    defaultVariants: { size: 'md' },
  },
)

/** Per-size thumb sizing + travel distance. */
const thumbConfig: Record<'md' | 'lg', string> = {
  md: 'h-5 w-5 data-[state=checked]:translate-x-[1.25rem]',
  lg: 'h-6 w-6 data-[state=checked]:translate-x-[1.5rem]',
}

export interface SwitchProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'onChange'> {
  checked: boolean
  defaultChecked?: boolean
  onCheckedChange: (checked: boolean) => void
  size?: VariantProps<typeof switchVariants>['size']
  /** Optional label rendered alongside. */
  label?: React.ReactNode
}

export const Switch = React.forwardRef<HTMLButtonElement, SwitchProps>(
  ({ className, checked, onCheckedChange, size, label, id, ...props }, ref) => {
    const labelId = React.useId()
    return (
      <span className="inline-flex items-center gap-2.5">
        <button
          ref={ref}
          type="button"
          role="switch"
          id={id}
          aria-checked={checked}
          aria-labelledby={label ? labelId : undefined}
          data-state={checked ? 'checked' : 'unchecked'}
          className={cn(switchVariants({ size }), className)}
          onClick={() => onCheckedChange(!checked)}
          {...props}
        >
          <span
            className={cn(
              'ml-0.5 inline-flex items-center justify-center rounded-full bg-[color:var(--tk-surface-raised)] shadow-sm transition-transform duration-[var(--duration-base)] ease-[var(--ease-spring)]',
              thumbConfig[size ?? 'md'],
            )}
          />
        </button>
        {label && (
          <span id={labelId} className="text-sm text-[color:var(--tk-text-secondary)]">
            {label}
          </span>
        )}
      </span>
    )
  },
)
Switch.displayName = 'Switch'

export { switchVariants }
