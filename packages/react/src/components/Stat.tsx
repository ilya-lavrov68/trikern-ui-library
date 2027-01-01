import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../utils/cn'

/**
 * Stat / Metric / KPI card — a headline number with optional label,
 * trend, and subtitle. The number animates count-up on mount.
 */
const statVariants = cva(
  [
    'rounded-[var(--tk-card-radius)] border bg-[color:var(--tk-card-bg)] p-[var(--tk-card-padding)]',
    'transition-[transform,box-shadow] duration-[var(--duration-base)] ease-[var(--ease-out)]',
  ],
  {
    variants: {
      variant: {
        default: 'border-[color:var(--tk-card-border)] shadow-[var(--tk-shadow-sm)]',
        glass: 'tk-glass',
        'glass-interactive': 'tk-glass hover:-translate-y-0.5 hover:shadow-[var(--tk-shadow-lg)]',
      },
    },
    defaultVariants: { variant: 'default' },
  },
)

export interface StatProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof statVariants> {
  label: React.ReactNode
  /** The headline value (animates from 0 on mount). */
  value: number
  /** Decimal places to display. */
  decimals?: number
  /** Optional prefix/suffix (e.g. "$", "%", "ms"). */
  prefix?: string
  suffix?: string
  /** Optional trend indicator (e.g. "+12%" or "-3%"). */
  trend?: { value: React.ReactNode; positive?: boolean }
  /** Optional subtitle below the value. */
  sublabel?: React.ReactNode
}

export const Stat = React.forwardRef<HTMLDivElement, StatProps>(
  (
    { className, variant, label, value, decimals = 0, prefix, suffix, trend, sublabel, ...props },
    ref,
  ) => (
    <div ref={ref} className={cn(statVariants({ variant }), className)} {...props}>
      <p className="text-xs font-medium text-[color:var(--tk-text-tertiary)]">{label}</p>
      <div className="mt-2 flex items-baseline gap-1">
        <AnimatedNumber value={value} decimals={decimals} prefix={prefix} suffix={suffix} />
        {trend && (
          <span
            className={cn(
              'ml-auto inline-flex items-center gap-0.5 rounded-[var(--radius-pill)] px-1.5 py-0.5 text-xs font-semibold',
              trend.positive
                ? 'bg-[color:var(--tk-success-soft)] text-[color:var(--tk-success-soft-text)]'
                : 'bg-[color:var(--tk-danger-soft)] text-[color:var(--tk-danger-soft-text)]',
            )}
          >
            {trend.value}
          </span>
        )}
      </div>
      {sublabel && (
        <p className="mt-1.5 text-xs text-[color:var(--tk-text-secondary)]">{sublabel}</p>
      )}
    </div>
  ),
)
Stat.displayName = 'Stat'

export { statVariants }

/** Counts up from 0 to `value` using requestAnimationFrame. */
function AnimatedNumber({
  value,
  decimals,
  prefix,
  suffix,
}: {
  value: number
  decimals: number
  prefix?: string
  suffix?: string
}) {
  const [display, setDisplay] = React.useState(0)
  const rafRef = React.useRef<number | null>(null)

  React.useEffect(() => {
    const reduce =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      setDisplay(value)
      return
    }
    const duration = 700
    const start = performance.now()
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration)
      // easeOutExpo
      const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t)
      setDisplay(value * eased)
      if (t < 1) {
        rafRef.current = requestAnimationFrame(tick)
      }
    }
    rafRef.current = requestAnimationFrame(tick)
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [value])

  const formatted = display.toLocaleString(undefined, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })

  return (
    <span className="font-display text-2xl font-semibold tabular-nums text-[color:var(--tk-text-primary)]">
      {prefix}
      {formatted}
      {suffix}
    </span>
  )
}
