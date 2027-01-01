import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../utils/cn'
import { StatusIndicator } from './Badge'

/**
 * Kanban — a lane-based task board. Compose with KanbanLane and KanbanCard.
 */

export interface KanbanCardData {
  id: string
  title: React.ReactNode
  description?: React.ReactNode
  tags?: React.ReactNode
  priority?: 'low' | 'medium' | 'high'
  assignee?: React.ReactNode
}

export interface KanbanLaneData {
  id: string
  title: React.ReactNode
  cards: KanbanCardData[]
}

const kanbanVariant = cva('flex gap-4 overflow-x-auto pb-2', {
  variants: {},
})

export interface KanbanProps extends React.HTMLAttributes<HTMLDivElement> {}

export const Kanban = React.forwardRef<HTMLDivElement, KanbanProps>(
  ({ className, children, ...props }, ref) => (
    <div ref={ref} className={cn(kanbanVariant(), className)} {...props}>
      {children}
    </div>
  ),
)
Kanban.displayName = 'Kanban'

const laneVariant = cva(
  [
    'flex w-72 shrink-0 flex-col rounded-[var(--radius-xl)] border bg-[color:var(--tk-surface-sunken)]/40',
  ],
  {
    variants: {
      variant: {
        default: 'border-[color:var(--tk-border)]',
        glass: 'tk-glass',
      },
    },
    defaultVariants: { variant: 'default' },
  },
)

export interface KanbanLaneProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title">, VariantProps<typeof laneVariant> {
  title: React.ReactNode
  count?: number
  children: React.ReactNode
}

export const KanbanLane = React.forwardRef<HTMLDivElement, KanbanLaneProps>(
  ({ className, variant, title, count, children, ...props }, ref) => (
    <div ref={ref} className={cn(laneVariant({ variant }), 'p-3', className)} {...props}>
      <div className="mb-3 flex items-center justify-between">
        <span className="text-sm font-semibold text-[color:var(--tk-text-primary)]">{title}</span>
        {count !== undefined && (
          <span className="rounded-[var(--radius-pill)] bg-[color:var(--tk-surface-raised)] px-2 py-0.5 text-xs font-medium text-[color:var(--tk-text-secondary)]">
            {count}
          </span>
        )}
      </div>
      <div className="flex flex-col gap-2">{children}</div>
    </div>
  ),
)
KanbanLane.displayName = 'KanbanLane'

const priorityTone: Record<NonNullable<KanbanCardData['priority']>, 'success' | 'warning' | 'danger'> = {
  low: 'success',
  medium: 'warning',
  high: 'danger',
}

const cardVariant = cva(
  [
    'rounded-[var(--radius-lg)] border bg-[color:var(--tk-surface-raised)] p-3 shadow-[var(--tk-shadow-xs)]',
    'transition-[transform,box-shadow] duration-[var(--duration-fast)] ease-[var(--ease-out)]',
    'hover:-translate-y-0.5 hover:shadow-[var(--tk-shadow-md)]',
  ],
  {
    variants: {
      interactive: {
        true: 'cursor-pointer',
        false: '',
      },
    },
    defaultVariants: { interactive: true },
  },
)

export interface KanbanCardProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof cardVariant> {
  card: KanbanCardData
}

export const KanbanCard = React.forwardRef<HTMLDivElement, KanbanCardProps>(
  ({ className, interactive, card, ...props }, ref) => (
    <div ref={ref} className={cn(cardVariant({ interactive }), 'border-[color:var(--tk-border)]', className)} {...props}>
      <div className="flex items-center justify-between gap-2">
        <h4 className="text-sm font-semibold text-[color:var(--tk-text-primary)]">{card.title}</h4>
        {card.priority && (
          <StatusIndicator tone={priorityTone[card.priority]}>{card.priority}</StatusIndicator>
        )}
      </div>
      {card.description && (
        <p className="mt-1 text-xs leading-snug text-[color:var(--tk-text-secondary)]">
          {card.description}
        </p>
      )}
      {(card.tags || card.assignee) && (
        <div className="mt-2 flex items-center justify-between">
          {card.tags && <div className="flex flex-wrap gap-1">{card.tags}</div>}
          {card.assignee}
        </div>
      )}
    </div>
  ),
)
KanbanCard.displayName = 'KanbanCard'
