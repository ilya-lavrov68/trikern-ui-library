import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../utils/cn'

/**
 * BigNumber — an oversized, bold metric display (balance, revenue, count).
 * Pair with a label and optional prefix/suffix/change. Matches the wallet
 * "extremely large bold balance number" reference.
 */

const bigNumberVariant = cva(
  [
    'font-display font-semibold tabular-nums tracking-tight',
    'leading-none text-[color:var(--tk-text-primary)]',
  ],
  {
    variants: {
      size: {
        md: 'text-4xl',
        lg: 'text-5xl',
        xl: 'text-6xl',
      },
      tone: {
        default: '',
        onGradient: 'text-[color:var(--tk-text-inverse)]',
      },
    },
    defaultVariants: { size: 'xl', tone: 'default' },
  },
)

export interface BigNumberProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title' | 'prefix'>, VariantProps<typeof bigNumberVariant> {
  value: React.ReactNode
  prefix?: React.ReactNode
  suffix?: React.ReactNode
  label?: React.ReactNode
  /** Optional change indicator. */
  change?: { value: React.ReactNode; positive?: boolean }
}

export const BigNumber = React.forwardRef<HTMLDivElement, BigNumberProps>(
  ({ className, size, tone, value, prefix, suffix, label, change, ...props }, ref) => (
    <div ref={ref} className={cn('flex flex-col gap-1', className)} {...props}>
      {label && <span className="text-xs font-medium text-[color:var(--tk-text-tertiary)]">{label}</span>}
      <div className="flex items-baseline gap-1">
        {prefix && <span className={cn(bigNumberVariant({ size, tone }), 'opacity-80')}>{prefix}</span>}
        <span className={bigNumberVariant({ size, tone })}>{value}</span>
        {suffix && <span className={cn(bigNumberVariant({ size, tone }), 'opacity-80')}>{suffix}</span>}
      </div>
      {change && (
        <span className={cn('text-sm font-semibold', change.positive ? 'text-[color:var(--tk-success)]' : 'text-[color:var(--tk-danger)]')}>
          {change.value}
        </span>
      )}
    </div>
  ),
)
BigNumber.displayName = 'BigNumber'

export { bigNumberVariant }
