import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { gradients, type GradientName } from '@trikern/tokens'
import { cn } from '../utils/cn'
import { gradientCss, type GradientDirection } from './Gradient'
import { Tooltip } from './Tooltip'

/**
 * IconTray — a connection/integration tray: a soft gradient rounded surface
 * holding a row of circular app-icon buttons. Matches the "Add connections"
 * brand reference (pastel gradient + circular icons + connect affordance).
 */

const trayVariant = cva(
  [
    'relative overflow-hidden rounded-[var(--radius-2xl)]',
    'p-[var(--tk-card-padding)] shadow-[var(--tk-shadow-md)]',
    'text-[color:var(--tk-text-inverse)]',
  ],
  {
    variants: {
      overlay: {
        glass: 'tk-glass',
        solid: '',
      },
    },
    defaultVariants: { overlay: 'solid' },
  },
)

export interface IconTrayProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof trayVariant> {
  name?: GradientName
  direction?: GradientDirection
  children?: React.ReactNode
}

export const IconTray = React.forwardRef<HTMLDivElement, IconTrayProps>(
  ({ className, overlay, name = 'pastel', direction = 'to-top-right', children, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(trayVariant({ overlay }), className)}
      style={{ backgroundImage: gradientCss(name, direction) }}
      {...props}
    >
      {children}
    </div>
  ),
)
IconTray.displayName = 'IconTray'

const itemVariant = cva(
  [
    'relative flex h-12 w-12 items-center justify-center rounded-full',
    'bg-[color:var(--tk-surface-base)]/15 backdrop-blur-sm',
    'text-[color:var(--tk-text-primary)] border border-[color:var(--tk-border-strong)]/30',
    'transition-[transform,box-shadow] duration-[var(--duration-base)] ease-[var(--ease-out)]',
    'hover:-translate-y-0.5 hover:shadow-[var(--tk-shadow-md)]',
    'focus-visible:outline-none focus-visible:shadow-[0_0_0_3px_var(--tk-focus-ring)]',
  ],
  {
    variants: {
      active: {
        true: 'ring-2 ring-[color:var(--tk-text-primary)] ring-offset-2 ring-offset-transparent',
        false: '',
      },
    },
    defaultVariants: { active: false },
  },
)

export interface IconTrayItemProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof itemVariant> {
  icon: React.ReactNode
  label: React.ReactNode
  /** Optional badge label shown on hover/active (e.g. "Connect ClickUp"). */
  badge?: React.ReactNode
}

export const IconTrayItem = React.forwardRef<HTMLButtonElement, IconTrayItemProps>(
  ({ className, active, icon, label, badge, ...props }, ref) => (
    <Tooltip content={badge ?? label} side="top">
      <button
        ref={ref}
        type="button"
        aria-label={typeof label === 'string' ? label : undefined}
        className={cn(itemVariant({ active }), className)}
        {...props}
      >
        {icon}
      </button>
    </Tooltip>
  ),
)
IconTrayItem.displayName = 'IconTrayItem'

export { gradients }
