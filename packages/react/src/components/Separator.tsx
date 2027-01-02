import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../utils/cn'

/**
 * Separator — a thin divider between content, or between groups.
 */
const separatorVariants = cva('shrink-0 bg-[color:var(--tk-surface-container-highest)]', {
  variants: {
    orientation: {
      horizontal: 'h-px w-full',
      vertical: 'h-full w-px',
    },
  },
  defaultVariants: { orientation: 'horizontal' },
})

export interface SeparatorProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof separatorVariants> {
  /** Centered label between two segments (renders a flex row). */
  label?: React.ReactNode
}

export const Separator = React.forwardRef<HTMLDivElement, SeparatorProps>(
  ({ className, orientation, label, ...props }, ref) => {
    if (label !== undefined) {
      return (
        <div
          ref={ref}
          role="separator"
          className={cn(
            'flex items-center gap-3',
            orientation === 'vertical' && 'flex-col',
            className,
          )}
          {...props}
        >
          <span className={cn(separatorVariants({ orientation }), 'max-w-[40%]')} />
          <span className="text-xs text-[color:var(--tk-text-tertiary)]">{label}</span>
          <span className={cn(separatorVariants({ orientation }), 'max-w-[40%]')} />
        </div>
      )
    }
    return (
      <div
        ref={ref}
        role="separator"
        aria-orientation={orientation ?? undefined}
        className={cn(separatorVariants({ orientation }), className)}
        {...props}
      />
    )
  },
)
Separator.displayName = 'Separator'

export { separatorVariants }
