import * as React from 'react'
import { cn } from '../utils/cn'

/**
 * Slider — a range input for continuous values.
 * Styled via a native <input type="range"> so it is keyboard + a11y ready.
 * The track fill is a CSS gradient that stops at the current value.
 */

export interface SliderProps extends React.InputHTMLAttributes<HTMLInputElement> {
  /** Show the current value as a label to the right. */
  showValue?: boolean
}

export const Slider = React.forwardRef<HTMLInputElement, SliderProps>(
  ({ className, value, showValue, min, max, ...props }, ref) => {
    const val = Number(value)
    const minN = Number(min ?? 0)
    const maxN = Number(max ?? 100)
    const safeMax = maxN || 100
    const pct = ((val - minN) / (safeMax - minN)) * 100
    return (
      <div className="relative flex w-full items-center gap-3">
        <input
          ref={ref}
          type="range"
          className={cn('tk-range', className)}
          value={value}
          min={min}
          max={max}
          aria-label={(props['aria-label'] as string) ?? undefined}
          style={
            {
              backgroundImage: `linear-gradient(to right, var(--tk-text-primary) 0%, var(--tk-text-primary) ${pct}%, var(--tk-surface-container-high) ${pct}%, var(--tk-surface-container-high) 100%)`,
              accentColor: 'var(--tk-text-primary)',
            } as React.CSSProperties
          }
          {...props}
        />
        {showValue && (
          <span className="w-12 shrink-0 text-right text-sm font-medium tabular-nums text-[color:var(--tk-text-secondary)]">
            {val}
          </span>
        )}
      </div>
    )
  },
)
Slider.displayName = 'Slider'
