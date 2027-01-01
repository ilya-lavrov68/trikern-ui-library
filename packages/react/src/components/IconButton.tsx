import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../utils/cn'
import { Icon, type IconProps } from './Icon'

/**
 * IconButton — icon-only button with a label for a11y.
 * Uses a generous touch target by default (md = 2.75rem) so it is
 * comfortable on mobile as well as desktop.
 */
const iconButtonVariants = cva(
  [
    'inline-flex items-center justify-center rounded-[var(--radius-lg)]',
    'transition-[background-color,color,box-shadow] duration-[var(--duration-fast)] ease-[var(--ease-out)]',
    'focus-visible:outline-none focus-visible:shadow-[0_0_0_3px_var(--tk-focus-ring)]',
    'disabled:pointer-events-none disabled:opacity-[0.45]',
  ],
  {
    variants: {
      variant: {
        ghost: 'text-[color:var(--tk-text-secondary)] hover:bg-[color:var(--tk-primary-soft)] hover:text-[color:var(--tk-primary-soft-text)] active:bg-[color:var(--tk-primary-soft)]',
        soft: 'bg-[color:var(--tk-primary-soft)] text-[color:var(--tk-primary-soft-text)] hover:bg-[color:var(--tk-primary-soft)]/70 active:bg-[color:var(--tk-primary-soft)]/60',
        outline: 'border border-[color:var(--tk-border-strong)] text-[color:var(--tk-text-primary)] hover:bg-[color:var(--tk-surface-raised)] active:bg-[color:var(--tk-surface-sunken)]',
        glass: 'tk-glass text-[color:var(--tk-text-primary)] hover:bg-[color:var(--tk-glass-bg-strong)] active:bg-[color:var(--tk-glass-bg-strong)]',
        destructive: 'text-[color:var(--tk-danger)] hover:bg-[color:var(--tk-danger-soft)] active:bg-[color:var(--tk-danger-soft)]',
      },
      size: {
        sm: 'h-9 w-9',
        md: 'h-[var(--tk-btn-height-md)] w-[var(--tk-btn-height-md)]',
        lg: 'h-[var(--tk-btn-height-lg)] w-[var(--tk-btn-height-lg)]',
      },
    },
    defaultVariants: {
      variant: 'ghost',
      size: 'md',
    },
  },
)

export interface IconButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'children'>,
    VariantProps<typeof iconButtonVariants> {
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>
  /** Accessible label required for icon-only buttons. */
  label: string
  iconSize?: number
}

export const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ className, variant, size, icon, label, iconSize, ...props }, ref) => (
    <button
      ref={ref}
      type="button"
      aria-label={label}
      className={cn(iconButtonVariants({ variant, size }), className)}
      {...props}
    >
      <Icon icon={icon} label={label} size={iconSize ?? 20} />
    </button>
  ),
)
IconButton.displayName = 'IconButton'

export { iconButtonVariants }

/** Anchor variant of IconButton for links that look like buttons. */
export interface IconButtonLinkProps
  extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'children'>,
    VariantProps<typeof iconButtonVariants> {
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>
  label: string
  iconSize?: number
}

export const IconButtonLink = React.forwardRef<HTMLAnchorElement, IconButtonLinkProps>(
  ({ className, variant, size, icon, label, iconSize, ...props }, ref) => (
    <a
      ref={ref}
      aria-label={label}
      className={cn(iconButtonVariants({ variant, size }), className)}
      {...props}
    >
      <Icon icon={icon} label={label} size={iconSize ?? 20} />
    </a>
  ),
)
IconButtonLink.displayName = 'IconButtonLink'

export type { IconProps }
