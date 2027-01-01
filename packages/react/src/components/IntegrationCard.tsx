import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../utils/cn'
import { Badge } from './Badge'
import { Button } from './Button'

/**
 * IntegrationCard — a connectable external service/tool card with icon,
 * title, description, status badge, and action button.
 */

export type IntegrationStatus = 'connected' | 'disconnected' | 'error' | 'beta'

const statusTone: Record<IntegrationStatus, 'success' | 'soft' | 'danger' | 'info'> = {
  connected: 'success',
  disconnected: 'soft',
  error: 'danger',
  beta: 'info',
}

const statusLabel: Record<IntegrationStatus, string> = {
  connected: 'Connected',
  disconnected: 'Not connected',
  error: 'Error',
  beta: 'Beta',
}

const cardVariant = cva(
  [
    'flex flex-col gap-4 rounded-[var(--tk-card-radius)] border p-5 transition-[transform,box-shadow] duration-[var(--duration-base)] ease-[var(--ease-out)]',
  ],
  {
    variants: {
      variant: {
        elevated: 'border-[color:var(--tk-card-border)] bg-[color:var(--tk-card-bg)] shadow-[var(--tk-shadow-sm)] hover:-translate-y-0.5 hover:shadow-[var(--tk-shadow-md)]',
        glass: 'tk-glass hover:-translate-y-0.5',
      },
    },
    defaultVariants: { variant: 'elevated' },
  },
)

export interface IntegrationCardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariant> {
  icon: React.ReactNode
  name: React.ReactNode
  description?: React.ReactNode
  status?: IntegrationStatus
  /** Custom action; defaults to a Connect/Manage button. */
  action?: React.ReactNode
  /** Optional thumbnail/banner at the top. */
  banner?: React.ReactNode
}

export const IntegrationCard = React.forwardRef<HTMLDivElement, IntegrationCardProps>(
  ({ className, variant, icon, name, description, status, action, banner, ...props }, ref) => (
    <div ref={ref} className={cn(cardVariant({ variant }), className)} {...props}>
      {banner && (
        <div className="-mx-5 -mt-5 mb-2 h-24 overflow-hidden border-b border-[color:var(--tk-border)]">
          {banner}
        </div>
      )}
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-md)] border border-[color:var(--tk-border)] bg-[color:var(--tk-surface-sunken)]/50">
          {icon}
        </div>
        <div className="flex flex-1 flex-col">
          <h3 className="text-sm font-semibold text-[color:var(--tk-text-primary)]">{name}</h3>
          {status && <Badge variant={statusTone[status]}>{statusLabel[status]}</Badge>}
        </div>
      </div>
      {description && (
        <p className="text-sm leading-relaxed text-[color:var(--tk-text-secondary)]">{description}</p>
      )}
      {action ?? (
        <Button
          variant={status === 'connected' ? 'ghost' : 'primary'}
          size="sm"
          className="mt-auto w-full justify-center"
        >
          {status === 'connected' ? 'Manage' : 'Connect'}
        </Button>
      )}
    </div>
  ),
)
IntegrationCard.displayName = 'IntegrationCard'

/**
 * IntegrationGrid — a responsive grid of IntegrationCards.
 */
export interface IntegrationGridProps extends React.HTMLAttributes<HTMLDivElement> {
  cols?: number | string
}

export const IntegrationGrid = React.forwardRef<HTMLDivElement, IntegrationGridProps>(
  ({ className, cols = 3, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('grid gap-4', `grid-cols-1 sm:grid-cols-2 lg:grid-cols-${cols}`, className)}
      {...props}
    />
  ),
)
IntegrationGrid.displayName = 'IntegrationGrid'
