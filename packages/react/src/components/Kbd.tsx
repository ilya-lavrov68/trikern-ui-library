import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../utils/cn'

/**
 * Kbd — a keyboard key indicator (e.g. "⌘K").
 */
const kbdVariants = cva(
  [
    'inline-flex items-center justify-center min-w-[1.5rem] rounded-[var(--radius-xs)]',
    'border border-[color:var(--tk-border)] bg-[color:var(--tk-surface-raised)]',
    'font-mono text-[0.75rem] font-medium text-[color:var(--tk-text-secondary)]',
    'shadow-[var(--tk-shadow-xs)]',
    '[box-shadow:inset_0_-1px_0_rgb(0_0_0_/_0.04)]',
  ],
  {
    variants: {
      size: {
        sm: 'px-1.5 py-0.5 text-[0.6875rem]',
        md: 'px-2 py-1',
      },
    },
    defaultVariants: { size: 'md' },
  },
)

export interface KbdProps
  extends React.HTMLAttributes<HTMLElement>,
    VariantProps<typeof kbdVariants> {}

export const Kbd = React.forwardRef<HTMLElement, KbdProps>(
  ({ className, size, ...props }, ref) => (
    <kbd ref={ref} className={cn(kbdVariants({ size }), className)} {...props} />
  ),
)
Kbd.displayName = 'Kbd'

export { kbdVariants }
