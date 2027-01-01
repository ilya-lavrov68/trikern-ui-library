import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../utils/cn'

/**
 * Rating — a star (or other symbol) rating, read-only or interactive.
 */

const ratingVariant = cva(
  [
    'inline-flex items-center gap-0.5',
    'focus-visible:outline-none focus-visible:shadow-[0_0_0_3px_var(--tk-focus-ring)] rounded-[var(--radius-sm)]',
  ],
  {
    variants: {
      size: {
        sm: 'text-sm',
        md: 'text-base',
        lg: 'text-2xl',
      },
      readOnly: {
        true: 'cursor-default',
        false: 'cursor-pointer',
      },
    },
    defaultVariants: { size: 'md', readOnly: false },
  },
)

export interface RatingProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange'> {
  /** Current value (0–max). */
  value: number
  /** Maximum number of stars. */
  max?: number
  /** Interactive vs display-only. */
  readOnly?: boolean
  /** Value change callback. */
  onChange?: (value: number) => void
  /** Symbol component or char used for a star. */
  icon?: React.ReactNode
  size?: VariantProps<typeof ratingVariant>['size']
}

const Star = ({ filled }: { filled: boolean }) => (
  <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" aria-hidden="true">
    <path
      d="M8 2l1.8 3.7 4.1.6-3 2.9.7 4.1L8 11.5 4.4 13.3l.7-4.1-3-2.9 4.1-.6L8 2z"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinejoin="round"
    />
  </svg>
)

export const Rating = React.forwardRef<HTMLDivElement, RatingProps>(
  ({ className, value, max = 5, readOnly, onChange, icon, size, ...props }, ref) => {
    const [hover, setHover] = React.useState(0)
    const display = hover || value

    return (
      <div
        ref={ref}
        role={readOnly ? undefined : 'radiogroup'}
        aria-label={readOnly ? 'Rating' : 'Rate this'}
        className={cn(ratingVariant({ size, readOnly }), 'text-[color:var(--tk-warning)]', className)}
        {...props}
      >
        {Array.from({ length: max }).map((_, i) => {
          const filled = i < display
          const StarCmp = icon ?? <Star filled={filled} />
          return readOnly ? (
            <span key={i} className="inline-flex">
              {StarCmp}
            </span>
          ) : (
            <button
              key={i}
              type="button"
              role="radio"
              aria-checked={i === value}
              aria-label={`${i + 1} star`}
              tabIndex={i === value ? 0 : -1}
              onMouseEnter={() => setHover(i + 1)}
              onMouseLeave={() => setHover(0)}
              onClick={() => onChange?.(i + 1)}
              className="inline-flex transition-transform duration-[var(--duration-fast)] hover:scale-110"
            >
              {StarCmp}
            </button>
          )
        })}
        <span className="ml-1.5 text-xs font-medium tabular-nums text-[color:var(--tk-text-secondary)]">
          {value.toFixed(1)}
        </span>
      </div>
    )
  },
)
Rating.displayName = 'Rating'
