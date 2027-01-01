import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../utils/cn'

/**
 * Tooltip — lightweight, dependency-free tooltip.
 * Shows on hover and keyboard focus, hides on blur/escape.
 * The trigger keeps its own behaviour; the tooltip is purely additive.
 */

const tooltipContentVariants = cva(
  [
    'pointer-events-none z-[var(--tk-z-tooltip)]',
    'rounded-[var(--radius-sm)] border px-2.5 py-1.5 text-xs font-medium',
    'bg-[color:var(--tk-surface-raised)] text-[color:var(--tk-text-primary)]',
    'border-[color:var(--tk-border)] shadow-[var(--tk-shadow-md)]',
    'transition-opacity duration-[var(--duration-fast)] ease-[var(--ease-out)]',
    'opacity-0',
  ],
  {
    variants: {
      side: {
        top: 'bottom-[calc(100%+0.5rem)] left-1/2 -translate-x-1/2',
        right: 'left-[calc(100%+0.5rem)] top-1/2 -translate-y-1/2',
        bottom: 'top-[calc(100%+0.5rem)] left-1/2 -translate-x-1/2',
        left: 'right-[calc(100%+0.5rem)] top-1/2 -translate-y-1/2',
      },
    },
    defaultVariants: { side: 'top' },
  },
)

export interface TooltipProps {
  /** The trigger element/element. */
  children: React.ReactElement<React.HTMLAttributes<HTMLElement>>
  /** Tooltip text. */
  content: React.ReactNode
  side?: VariantProps<typeof tooltipContentVariants>['side']
  /** Disable showing on hover (still focusable). */
  disabled?: boolean
}

export function Tooltip({ children, content, side, disabled }: TooltipProps) {
  const id = React.useId()
  const [open, setOpen] = React.useState(false)

  const trigger = React.cloneElement(children, {
    'aria-describedby': id,
    onMouseEnter: (e: React.MouseEvent<HTMLElement>) => {
      if (!disabled) setOpen(true)
      children.props.onMouseEnter?.(e as React.MouseEvent<HTMLElement>)
    },
    onMouseLeave: (e: React.MouseEvent<HTMLElement>) => {
      setOpen(false)
      children.props.onMouseLeave?.(e as React.MouseEvent<HTMLElement>)
    },
    onFocus: (e: React.FocusEvent<HTMLElement>) => {
      if (!disabled) setOpen(true)
      children.props.onFocus?.(e as React.FocusEvent<HTMLElement>)
    },
    onBlur: (e: React.FocusEvent<HTMLElement>) => {
      setOpen(false)
      children.props.onBlur?.(e as React.FocusEvent<HTMLElement>)
    },
  })

  return (
    <span className="relative inline-flex">
      {trigger}
      <span
        id={id}
        role="tooltip"
        aria-hidden={!open}
        className={cn(
          tooltipContentVariants({ side }),
          'absolute w-max max-w-[16rem]',
          open && 'opacity-100',
        )}
      >
        {content}
      </span>
    </span>
  )
}
