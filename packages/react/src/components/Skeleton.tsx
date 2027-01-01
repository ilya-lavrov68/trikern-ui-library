import * as React from 'react'
import { cn } from '../utils/cn'

/**
 * Skeleton — shimmering placeholder for loading content.
 * The shimmer is a CSS gradient animation; no JS.
 */
export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Render as a circle (e.g. for avatars). */
  circle?: boolean
}

export const Skeleton = React.forwardRef<HTMLDivElement, SkeletonProps>(
  ({ className, circle, ...props }, ref) => (
    <div
      ref={ref}
      role="status"
      aria-busy="true"
      aria-label="Loading"
      className={cn(
        'animate-[tk-shimmer_1.6s_ease-in-out_infinite] rounded-[var(--radius-sm)]',
        'bg-gradient-to-r from-[color:var(--tk-border)] via-[color:var(--tk-border-strong)]/40 to-[color:var(--tk-border)]',
        '[background-size:200%_100%]',
        circle ? 'aspect-square rounded-full' : 'h-4 w-full',
        className,
      )}
      {...props}
    />
  ),
)
Skeleton.displayName = 'Skeleton'
