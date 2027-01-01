import * as React from 'react'
import { cn } from '../utils/cn'

/**
 * SegmentedControl — a compact, full-width segmented selector with a
 * sliding active highlight. Uses radiogroup semantics.
 */
export interface SegmentedControlProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange'> {
  options: Array<{ value: string; label: React.ReactNode; disabled?: boolean }>
  value: string
  onValueChange: (value: string) => void
  size?: 'sm' | 'md' | 'lg'
}

export const SegmentedControl = React.forwardRef<HTMLDivElement, SegmentedControlProps>(
  ({ className, options, value, onValueChange, size = 'md', ...props }, ref) => (
    <div
      ref={ref}
      role="radiogroup"
      className={cn(
        'inline-flex items-center gap-0.5 rounded-[var(--radius-lg)] p-1',
        'bg-[color:var(--tk-surface-sunken)] border border-[color:var(--tk-border)]',
        className,
      )}
      {...props}
    >
      {options.map((opt) => {
        const active = opt.value === value
        return (
          <button
            key={opt.value}
            type="button"
            role="radio"
            aria-checked={active}
            disabled={opt.disabled}
            onClick={() => onValueChange(opt.value)}
            className={cn(
              'relative flex-1 inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-[var(--radius-md)] font-medium transition-all duration-[var(--duration-base)] ease-[var(--ease-out)]',
              size === 'sm' && 'px-2.5 py-1 text-xs',
              size === 'md' && 'px-3.5 py-1.5 text-sm',
              size === 'lg' && 'px-5 py-2 text-[0.875rem]',
              active
                ? 'bg-[color:var(--tk-surface-raised)] text-[color:var(--tk-text-primary)] shadow-[var(--tk-shadow-sm)]'
                : 'text-[color:var(--tk-text-secondary)] hover:text-[color:var(--tk-text-primary)]',
              'focus-visible:outline-none focus-visible:shadow-[0_0_0_3px_var(--tk-focus-ring)]',
              'disabled:pointer-events-none disabled:opacity-[0.45]',
            )}
          >
            {opt.label}
          </button>
        )
      })}
    </div>
  ),
)
SegmentedControl.displayName = 'SegmentedControl'
