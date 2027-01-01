import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../utils/cn'

/**
 * Checkbox — a selectable control for yes/no choices.
 * Renders a real <input type="checkbox"> visually hidden, for full
 * keyboard + screen-reader support.
 */
const checkboxVariants = cva(
  [
    'inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-[var(--radius-sm)]',
    'border-2 transition-[color,background-color,border-color] duration-[var(--duration-fast)] ease-[var(--ease-out)]',
    'focus-visible:outline-none focus-visible:shadow-[0_0_0_3px_var(--tk-focus-ring)]',
    'disabled:pointer-events-none disabled:opacity-[0.45]',
  ],
  {
    variants: {
      state: {
        checked: 'border-[color:var(--tk-primary)] bg-[color:var(--tk-primary)] text-white',
        unchecked: 'border-[color:var(--tk-border-strong)] bg-transparent text-transparent',
      },
    },
    defaultVariants: { state: 'unchecked' },
  },
)

export interface CheckboxProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'size'> {
  checked: boolean
  defaultChecked?: boolean
  onCheckedChange: (checked: boolean) => void
  /** Optional label rendered alongside. */
  label?: React.ReactNode
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, checked, onCheckedChange, label, id, ...props }, ref) => {
    const autoId = React.useId()
    const inputId = id ?? autoId
    return (
      <span className="inline-flex items-center gap-2.5">
        <input
          ref={ref}
          id={inputId}
          type="checkbox"
          className="peer absolute sr-only"
          checked={checked}
          onChange={(e) => onCheckedChange(e.target.checked)}
          {...props}
        />
        <span
          className={cn(
            checkboxVariants({ state: checked ? 'checked' : 'unchecked' }),
            'pointer-events-none peer-focus-visible:shadow-[0_0_0_3px_var(--tk-focus-ring)]',
            className,
          )}
        >
          {/* Check mark — shown when checked */}
          <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" aria-hidden="true">
            <path
              d="M3 8.5l3.5 3.5L13 4.5"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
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
Checkbox.displayName = 'Checkbox'

export { checkboxVariants }
