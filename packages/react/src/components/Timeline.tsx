import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../utils/cn'
import { StatusIndicator } from './Badge'

/**
 * Timeline — a vertical activity feed with timestamps and status markers.
 */

export interface TimelineItemData {
  id: string
  /** Title / headline of the event. */
  title: React.ReactNode
  /** Optional description or meta. */
  description?: React.ReactNode
  /** Optional timestamp. */
  time?: React.ReactNode
  /** Optional status tone. */
  status?: 'success' | 'warning' | 'danger' | 'info' | 'neutral'
  /** Leading avatar or icon. */
  icon?: React.ReactNode
}

const timelineVariant = cva('flex flex-col gap-1', { variants: {} })

export interface TimelineProps extends React.HTMLAttributes<HTMLDivElement> {}

export const Timeline = React.forwardRef<HTMLDivElement, TimelineProps>(
  ({ className, children, ...props }, ref) => (
    <div ref={ref} className={cn(timelineVariant(), className)} {...props}>
      {children}
    </div>
  ),
)
Timeline.displayName = 'Timeline'

const itemVariant = cva(
  'relative flex gap-3 pl-7',
  { variants: {} },
)

export interface TimelineItemProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof itemVariant> {
  item: TimelineItemData
}

export const TimelineItem = React.forwardRef<HTMLDivElement, TimelineItemProps>(
  ({ className, item, ...props }, ref) => (
    <div ref={ref} className={cn(itemVariant(), 'pb-5', className)} {...props}>
      {/* connector line */}
      <span
        className="absolute left-[11px] top-5 h-[calc(100%_-_1.25rem)] w-px bg-[color:var(--tk-border)]"
        aria-hidden
      />
      {/* marker */}
      <span className="absolute left-0 top-1 z-10 flex h-[22px] w-[22px] items-center justify-center rounded-full border border-[color:var(--tk-border)] bg-[color:var(--tk-surface-raised)] text-[color:var(--tk-text-secondary)]">
        {item.icon ?? (
          <span className="h-2 w-2 rounded-full bg-[color:var(--tk-primary)]" />
        )}
      </span>
      <div className="flex flex-1 flex-col gap-0.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-sm font-semibold text-[color:var(--tk-text-primary)]">{item.title}</span>
          {item.time && <span className="text-xs text-[color:var(--tk-text-tertiary)]">{item.time}</span>}
        </div>
        {item.description && (
          <p className="text-sm text-[color:var(--tk-text-secondary)]">{item.description}</p>
        )}
        {item.status && <StatusIndicator tone={item.status}>{item.status}</StatusIndicator>}
      </div>
    </div>
  ),
)
TimelineItem.displayName = 'TimelineItem'
