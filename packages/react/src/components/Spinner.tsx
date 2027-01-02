import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../utils/cn'

/**
 * Spinner — a lightweight rotating ring. Pure CSS, no JS animation loop.
 * Respects reduced motion (the global stylesheet collapses durations).
 */
const spinnerVariants = cva(
  [
    'inline-block rounded-full border-[color:var(--tk-surface-container-highest)]',
    'border-t-[color:var(--tk-text-primary)]',
    'animate-[tk-spin_0.8s_linear_infinite]',
  ],
  {
    variants: {
      size: {
        sm: 'h-3.5 w-3.5 border-[1.5px]',
        md: 'h-4 w-4 border-[2px]',
        lg: 'h-6 w-6 border-[2.5px]',
      },
    },
    defaultVariants: { size: 'md' },
  },
)

export interface SpinnerProps
  extends React.SVGAttributes<SVGSVGElement>,
    VariantProps<typeof spinnerVariants> {}

export const Spinner = React.forwardRef<SVGSVGElement, SpinnerProps>(
  ({ className, size, ...props }, ref) => (
    <svg
      ref={ref}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn(spinnerVariants({ size }), className)}
      {...props}
    />
  ),
)
Spinner.displayName = 'Spinner'

export { spinnerVariants }
