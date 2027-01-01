import * as React from 'react'
import { cn } from '../utils/cn'

/**
 * EmptyState — shown when there is no content to display.
 */
export interface EmptyStateProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Optional icon/illustration node (e.g. a Solar icon). */
  icon?: React.ReactNode
  title: React.ReactNode
  description?: React.ReactNode
  /** Optional action (e.g. a Button) to prompt the user. */
  action?: React.ReactNode
}

export const EmptyState = React.forwardRef<HTMLDivElement, EmptyStateProps>(
  ({ className, icon, title, description, action, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'flex flex-col items-center justify-center gap-3 rounded-[var(--radius-xl)] border border-dashed border-[color:var(--tk-border)] bg-[color:var(--tk-surface-raised)]/50 p-10 text-center',
        className,
      )}
      {...props}
    >
      {icon && (
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[color:var(--tk-primary-soft)] text-[color:var(--tk-primary)]">
          {icon}
        </div>
      )}
      <div className="flex flex-col gap-1">
        <h3 className="font-display text-base font-semibold text-[color:var(--tk-text-primary)]">
          {title}
        </h3>
        {description && (
          <p className="mx-auto max-w-sm text-sm text-[color:var(--tk-text-secondary)]">
            {description}
          </p>
        )}
      </div>
      {action && <div className="mt-1">{action}</div>}
    </div>
  ),
)
EmptyState.displayName = 'EmptyState'
