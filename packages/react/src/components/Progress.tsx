import * as React from 'react'
import { cn } from '../utils/cn'

/**
 * Progress — linear and circular progress indicators.
 * Values are clamped to 0–100. Pure CSS transitions; no animation loops.
 */

type ProgressTone = 'primary' | 'success' | 'warning' | 'danger'

const toneColor: Record<ProgressTone, string> = {
  // Monochrome: primary fill is the strong text/inverse tone (no brand blue).
  primary: 'var(--tk-text-primary)',
  success: 'var(--tk-success)',
  warning: 'var(--tk-warning)',
  danger: 'var(--tk-danger)',
}

export interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Current progress value, 0–100. */
  value: number
  /** Show the numeric value to the right of the track. */
  showValue?: boolean
  /** Thickness of the track. */
  thickness?: 'thin' | 'default' | 'thick'
  tone?: ProgressTone
}

const thicknessClass: Record<NonNullable<ProgressProps['thickness']>, string> = {
  thin: 'h-1.5',
  default: 'h-2.5',
  thick: 'h-3.5',
}

export const Progress = React.forwardRef<HTMLDivElement, ProgressProps>(
  (
    { className, value, showValue, thickness = 'default', tone = 'primary', ...props },
    ref,
  ) => {
    const clamped = Math.max(0, Math.min(100, value))
    return (
      <div ref={ref} className={cn('flex items-center gap-2', className)} {...props}>
        <div
          role="progressbar"
          aria-valuenow={Math.round(clamped)}
          aria-valuemin={0}
          aria-valuemax={100}
          className={cn(
            'relative h-full w-full overflow-hidden rounded-full bg-[color:var(--tk-surface-sunken)]',
            thicknessClass[thickness],
          )}
        >
          <div
            className="h-full rounded-full"
            style={{
              width: `${clamped}%`,
              backgroundColor: toneColor[tone],
              transition: 'width var(--duration-slow) var(--ease-out)',
            }}
          />
        </div>
        {showValue && (
          <span className="w-10 text-right text-xs font-medium tabular-nums text-[color:var(--tk-text-secondary)]">
            {Math.round(clamped)}%
          </span>
        )}
      </div>
    )
  },
)
Progress.displayName = 'Progress'

export interface CircularProgressProps
  extends React.HTMLAttributes<HTMLDivElement> {
  /** Current progress value, 0–100. */
  value: number
  /** Size in px. */
  size?: number
  /** Stroke width of the ring. */
  strokeWidth?: number
  /** Show the numeric value in the center. */
  showValue?: boolean
  tone?: ProgressTone
}

export function CircularProgress({
  value,
  size = 56,
  strokeWidth = 6,
  tone = 'primary',
  showValue,
  className,
  ...props
}: CircularProgressProps) {
  const clamped = Math.max(0, Math.min(100, value))
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (clamped / 100) * circumference

  return (
    <div
      className={cn('relative inline-flex items-center justify-center', className)}
      style={{ width: size, height: size }}
      role="progressbar"
      aria-valuenow={Math.round(clamped)}
      aria-valuemin={0}
      aria-valuemax={100}
      {...props}
    >
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={strokeWidth}
          stroke="var(--tk-surface-sunken)"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={strokeWidth}
          stroke={toneColor[tone]}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset var(--duration-slow) var(--ease-out)' }}
        />
      </svg>
      {showValue && (
        <span className="absolute text-sm font-semibold tabular-nums text-[color:var(--tk-text-primary)]">
          {Math.round(clamped)}
        </span>
      )}
    </div>
  )
}
