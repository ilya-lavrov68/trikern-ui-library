import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../utils/cn'

/**
 * Badge / Tag / Chip / Status — small label for status, categories,
 * counts, and pills of information.
 */
const badgeVariants = cva(
  [
    'inline-flex items-center gap-1.5 whitespace-nowrap rounded-[var(--radius-pill)]',
    'px-3 py-1 text-xs font-medium leading-none',
    'transition-colors duration-[var(--duration-fast)] ease-[var(--ease-out)]',
  ],
  {
    variants: {
      variant: {
        /** Neutral tonal fill. */
        outline: 'bg-[color:var(--tk-surface-container-high)] text-[color:var(--tk-text-secondary)]',
        /** Neutral soft fill. */
        soft: 'bg-[color:var(--tk-surface-container-low)] text-[color:var(--tk-text-secondary)]',
        /** Monochrome strong fill (no brand blue). */
        primary: 'bg-[color:var(--tk-surface-container-highest)] text-[color:var(--tk-text-primary)]',
        success:
          'bg-[color:var(--tk-success-soft)] text-[color:var(--tk-success-soft-text)]',
        warning:
          'bg-[color:var(--tk-warning-soft)] text-[color:var(--tk-warning-soft-text)]',
        danger:
          'bg-[color:var(--tk-danger-soft)] text-[color:var(--tk-danger-soft-text)]',
        info: 'bg-[color:var(--tk-surface-container-highest)] text-[color:var(--tk-text-primary)]',
        /** Matte glass surface. */
        glass: 'tk-glass text-[color:var(--tk-text-primary)]',
      },
      size: {
        sm: 'px-2 py-0.5 text-[0.6875rem]',
        md: 'px-3 py-1 text-xs',
        lg: 'px-3.5 py-1.5 text-[0.8125rem]',
      },
    },
    defaultVariants: {
      variant: 'soft',
      size: 'md',
    },
  },
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant, size, ...props }, ref) => (
    <span
      ref={ref}
      className={cn(badgeVariants({ variant, size }), className)}
      {...props}
    />
  ),
)
Badge.displayName = 'Badge'

export { badgeVariants }

/**
 * A small status dot + label combination, e.g. "Online", "Processing".
 * `tone` controls the dot colour; the text uses the matching soft colour.
 */
export interface StatusIndicatorProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: 'neutral' | 'primary' | 'success' | 'warning' | 'danger' | 'info'
  /** Optional animated pulse for "live" states. */
  pulse?: boolean
  children?: React.ReactNode
}

const statusTone: Record<NonNullable<StatusIndicatorProps['tone']>, string> = {
  neutral: 'bg-[color:var(--tk-text-tertiary)]',
  primary: 'bg-[color:var(--tk-text-primary)]',
  success: 'bg-[color:var(--tk-success)]',
  warning: 'bg-[color:var(--tk-warning)]',
  danger: 'bg-[color:var(--tk-danger)]',
  info: 'bg-[color:var(--tk-text-primary)]',
}

export function StatusIndicator({
  tone = 'neutral',
  pulse,
  children,
  className,
}: StatusIndicatorProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 text-xs font-medium text-[color:var(--tk-text-secondary)]',
        className,
      )}
    >
      <span className="relative flex h-2 w-2">
        {pulse && (
          <span
            aria-hidden
            className={cn(
              'absolute inline-flex h-full w-full animate-ping rounded-full opacity-60',
              statusTone[tone],
            )}
          />
        )}
        <span
          aria-hidden
          className={cn(
            'relative inline-flex h-2 w-2 rounded-full',
            statusTone[tone],
          )}
        />
      </span>
      {children}
    </span>
  )
}
