import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../utils/cn'
import { Badge, StatusIndicator } from './Badge'

/**
 * Wallet — a balance card with primary actions (History / Replenish /
 * Withdraw), reference-driven from the fintech/wallet references.
 */

const walletVariant = cva(
  [
    'relative overflow-hidden rounded-[var(--tk-card-radius)] p-[var(--tk-card-padding)]',
    'text-[color:var(--tk-text-inverse)]',
  ],
  {
    variants: {
      variant: {
        brand: 'bg-gradient-to-br from-[color:var(--tk-primary)] to-[color:var(--tk-primary-active)] shadow-[var(--tk-shadow-lg)]',
        glass: 'tk-glass text-[color:var(--tk-text-primary)]',
      },
    },
    defaultVariants: { variant: 'brand' },
  },
)

export interface WalletProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof walletVariant> {
  balance: React.ReactNode
  currency?: string
  label?: React.ReactNode
  /** Optional change indicator. */
  change?: { value: React.ReactNode; positive?: boolean }
}

export const Wallet = React.forwardRef<HTMLDivElement, WalletProps>(
  ({ className, variant, balance, currency, label = 'Total balance', change, ...props }, ref) => (
    <div ref={ref} className={cn(walletVariant({ variant }), className)} {...props}>
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium opacity-80">{label}</span>
        {change && (
          <Badge
            variant={change.positive ? 'success' : 'danger'}
            className={variant === 'brand' ? '!bg-white/20 !text-white border-0' : ''}
          >
            {change.value}
          </Badge>
        )}
      </div>
      <div className="mt-2 flex items-baseline gap-1">
        <span className="font-display text-3xl font-semibold tabular-nums">{currency}</span>
        <span className="font-display text-3xl font-semibold tabular-nums">{balance}</span>
      </div>
    </div>
  ),
)
Wallet.displayName = 'Wallet'

export { walletVariant }

export interface WalletActionsProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Custom actions; defaults to History / Replenish / Withdraw. */
  children?: React.ReactNode
}

export const WalletActions = React.forwardRef<HTMLDivElement, WalletActionsProps>(
  ({ className, children, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'mt-4 grid grid-cols-3 gap-2',
        className,
      )}
      {...props}
    >
      {children ?? (
        <>
          <WalletAction label="History" />
          <WalletAction label="Replenish" variant="soft" />
          <WalletAction label="Withdraw" variant="outline" />
        </>
      )}
    </div>
  ),
)
WalletActions.displayName = 'WalletActions'

const actionVariant = cva(
  [
    'flex flex-col items-center gap-1 rounded-[var(--radius-md)] py-2.5 text-center text-xs font-medium',
    'transition-colors duration-[var(--duration-fast)]',
  ],
  {
    variants: {
      variant: {
        solid: 'bg-white/20 text-white hover:bg-white/30',
        soft: 'bg-white/15 text-white hover:bg-white/25',
        outline: 'border border-white/30 text-white hover:bg-white/15',
      },
    },
    defaultVariants: { variant: 'solid' },
  },
)

function WalletAction({
  label,
  variant = 'solid',
}: {
  label: string
  variant?: 'solid' | 'soft' | 'outline'
}) {
  return (
    <button type="button" className={cn(actionVariant({ variant }))}>
      {label}
    </button>
  )
}

/**
 * TransactionRow — a single line in a wallet/history list.
 */
export interface TransactionRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  title: React.ReactNode
  description?: React.ReactNode
  amount: React.ReactNode
  positive?: boolean
  status?: 'success' | 'processing' | 'pending'
  time?: React.ReactNode
}

export const TransactionRow = React.forwardRef<HTMLDivElement, TransactionRowProps>(
  ({ className, title, description, amount, positive, status, time, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'flex items-center gap-3 rounded-[var(--radius-md)] p-2.5 transition-colors hover:bg-[color:var(--tk-surface-sunken)]/40',
        className,
      )}
      {...props}
    >
      <div className="flex flex-1 flex-col">
        <span className="text-sm font-medium text-[color:var(--tk-text-primary)]">{title}</span>
        {description && (
          <span className="text-xs text-[color:var(--tk-text-tertiary)]">{description}</span>
        )}
      </div>
      {status && <StatusIndicator tone={status === 'success' ? 'success' : status === 'pending' ? 'warning' : 'info'} pulse={status === 'processing'} />}
      <div className="flex flex-col items-end">
        <span className={cn('text-sm font-semibold tabular-nums', positive ? 'text-[color:var(--tk-success)]' : 'text-[color:var(--tk-text-primary)]')}>
          {amount}
        </span>
        {time && <span className="text-xs text-[color:var(--tk-text-tertiary)]">{time}</span>}
      </div>
    </div>
  ),
)
TransactionRow.displayName = 'TransactionRow'
