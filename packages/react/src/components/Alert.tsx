import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../utils/cn'

/**
 * Alert / Callout / Banner — a prominent message surface.
 */
const alertVariants = cva(
  [
    'flex items-start gap-3 rounded-[var(--radius-lg)] border p-4',
    'text-sm leading-relaxed',
  ],
  {
    variants: {
      variant: {
        info: 'border-[color:var(--tk-info)] bg-[color:var(--tk-info-soft)] text-[color:var(--tk-info-soft-text)]',
        success:
          'border-[color:var(--tk-success)] bg-[color:var(--tk-success-soft)] text-[color:var(--tk-success-soft-text)]',
        warning:
          'border-[color:var(--tk-warning)] bg-[color:var(--tk-warning-soft)] text-[color:var(--tk-warning-soft-text)]',
        danger:
          'border-[color:var(--tk-danger)] bg-[color:var(--tk-danger-soft)] text-[color:var(--tk-danger-soft-text)]',
      },
    },
    defaultVariants: { variant: 'info' },
  },
)

export interface AlertProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'>,
    VariantProps<typeof alertVariants> {
  /** Title shown above the body text. */
  title?: React.ReactNode
  /** Optional dismiss trigger (rendered on the right). */
  onDismiss?: () => void
  dismissLabel?: string
}

export const Alert = React.forwardRef<HTMLDivElement, AlertProps>(
  ({ className, variant, title, onDismiss, dismissLabel = 'Dismiss', children, ...props }, ref) => (
    <div
      ref={ref}
      role={variant === 'danger' || variant === 'warning' ? 'alert' : 'status'}
      className={cn(alertVariants({ variant }), className)}
      {...props}
    >
      {title && (
        <p className="font-display font-semibold leading-snug">{title}</p>
      )}
      <div className={cn('flex-1', title && 'pt-0.5')}>{children}</div>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          aria-label={dismissLabel}
          className="shrink-0 rounded-[var(--radius-xs)] p-1 text-current opacity-60 transition-opacity hover:opacity-100 focus-visible:outline-none focus-visible:shadow-[0_0_0_3px_var(--tk-focus-ring)]"
        >
          <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" aria-hidden="true">
            <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
      )}
    </div>
  ),
)
Alert.displayName = 'Alert'

export { alertVariants }
