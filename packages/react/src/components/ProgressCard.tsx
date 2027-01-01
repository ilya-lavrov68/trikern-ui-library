import * as React from 'react'
import { cn } from '../utils/cn'

/**
 * ProgressCard — an onboarding card showing a title, description and a
 * progress percentage with a track. Matches the "Getting started (4%)"
 * brand reference.
 */

export interface ProgressCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  title?: React.ReactNode
  description?: React.ReactNode
  /** 0–100. */
  value: number
  /** Optional action element. */
  action?: React.ReactNode
}

export const ProgressCard = React.forwardRef<HTMLDivElement, ProgressCardProps>(
  ({ className, title, description, value, action, children, ...props }, ref) => {
    const pct = Math.max(0, Math.min(100, value))
    return (
      <div
        ref={ref}
        className={cn(
          'rounded-[var(--tk-card-radius)] border border-[color:var(--tk-card-border)] bg-[color:var(--tk-card-bg)] p-[var(--tk-card-padding)] shadow-[var(--tk-shadow-sm)]',
          className,
        )}
        {...props}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-col gap-1">
            {title && <h3 className="font-display text-base font-semibold text-[color:var(--tk-text-primary)]">{title}</h3>}
            {description && <p className="text-sm text-[color:var(--tk-text-secondary)]">{description}</p>}
          </div>
          <span className="shrink-0 font-display text-2xl font-semibold tabular-nums text-[color:var(--tk-primary)]">
            {Math.round(pct)}%
          </span>
        </div>
        <div className="mt-4 h-2 w-full overflow-hidden rounded-[var(--radius-pill)] bg-[color:var(--tk-surface-sunken)]">
          <div
            className="h-full rounded-[var(--radius-pill)] bg-[color:var(--tk-primary)] transition-[width] duration-[var(--duration-slow)] ease-[var(--ease-out)]"
            style={{ width: `${pct}%` }}
          />
        </div>
        {children}
        {action && <div className="mt-4">{action}</div>}
      </div>
    )
  },
)
ProgressCard.displayName = 'ProgressCard'
