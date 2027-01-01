import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../utils/cn'
import { Badge } from './Badge'

/**
 * AssetRow — a compact asset/stock row: leading icon, name + symbol, and
 * amount with a change badge. Matches the wallet "Stocks" list reference.
 */

const assetRowVariant = cva(
  [
    'flex items-center gap-3 rounded-[var(--radius-lg)] px-3 py-2.5',
    'transition-colors duration-[var(--duration-fast)]',
    'hover:bg-[color:var(--tk-surface-sunken)]/50',
  ],
  { variants: {} },
)

export interface AssetRowProps extends React.HTMLAttributes<HTMLDivElement> {
  icon?: React.ReactNode
  name: React.ReactNode
  symbol?: React.ReactNode
  amount: React.ReactNode
  /** Percentage change; positive renders green, negative red. */
  change?: number
}

export const AssetRow = React.forwardRef<HTMLDivElement, AssetRowProps>(
  ({ className, icon, name, symbol, amount, change, ...props }, ref) => {
    const positive = (change ?? 0) >= 0
    return (
      <div ref={ref} className={cn(assetRowVariant(), className)} {...props}>
        {icon && (
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[color:var(--tk-surface-sunken)]/60 text-[color:var(--tk-text-secondary)]">
            {icon}
          </span>
        )}
        <div className="flex flex-1 flex-col min-w-0">
          <span className="text-sm font-medium text-[color:var(--tk-text-primary)] truncate">{name}</span>
          {symbol && <span className="text-xs text-[color:var(--tk-text-tertiary)]">{symbol}</span>}
        </div>
        <div className="flex flex-col items-end gap-0.5">
          <span className="text-sm font-semibold tabular-nums text-[color:var(--tk-text-primary)]">{amount}</span>
          {change != null && (
            <Badge variant={positive ? 'success' : 'danger'} className="!px-1.5 !py-0 text-[0.625rem]">
              {positive ? '+' : ''}{change}%
            </Badge>
          )}
        </div>
      </div>
    )
  },
)
AssetRow.displayName = 'AssetRow'

export { assetRowVariant, type VariantProps }
