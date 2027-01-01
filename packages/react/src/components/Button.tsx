import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../utils/cn'
import { Icon } from './Icon'
import { Spinner } from './Spinner'

/**
 * Button — large, generous touch targets with Trikern's micro-interactions.
 * Variants range from the matte-glass `soft` to solid `primary` and `destructive`.
 */
const buttonVariants = cva(
  [
    'inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium',
    'rounded-[var(--tk-btn-radius)] px-[var(--tk-btn-padding-x)]',
    'transition-[background-color,box-shadow,border-color,opacity] duration-[var(--duration-fast)] ease-[var(--ease-out)]',
    'focus-visible:outline-none focus-visible:shadow-[0_0_0_3px_var(--tk-focus-ring)]',
    'disabled:pointer-events-none disabled:opacity-[0.45]',
    'select-none [&_svg]:pointer-events-none',
  ],
  {
    variants: {
      variant: {
        /** Solid brand blue. */
        primary: [
          'bg-[color:var(--tk-primary)] text-[color:var(--tk-primary-text)] shadow-[var(--tk-shadow-sm)]',
          'hover:bg-[color:var(--tk-primary-hover)] active:bg-[color:var(--tk-primary-active)]',
        ],
        /** Solid ink surface. */
        secondary: [
          'bg-[color:var(--tk-surface-raised)] text-[color:var(--tk-text-primary)] border border-[color:var(--tk-border-strong)] shadow-[var(--tk-shadow-xs)]',
          'hover:bg-[color:var(--tk-surface-sunken)] active:bg-[color:var(--tk-surface-sunken)]',
        ],
        /** Solid brand blue, full-strength emphasis for single primary actions. */
        solid: [
          'bg-[color:var(--tk-primary)] text-[color:var(--tk-primary-text)] shadow-[var(--tk-shadow-md)]',
          'hover:bg-[color:var(--tk-primary-hover)] active:bg-[color:var(--tk-primary-active)]',
        ],
        /** Transparent, hover reveals a soft tint. */
        ghost: [
          'bg-transparent text-[color:var(--tk-text-primary)]',
          'hover:bg-[color:var(--tk-primary-soft)] active:bg-[color:var(--tk-primary-soft)]',
        ],
        /** Subtle tinted fill. */
        soft: [
          'bg-[color:var(--tk-primary-soft)] text-[color:var(--tk-primary-soft-text)]',
          'hover:bg-[color:var(--tk-primary-soft)]/70 active:bg-[color:var(--tk-primary-soft)]/60',
        ],
        /** Transparent with a clear border. */
        outline: [
          'bg-transparent text-[color:var(--tk-text-primary)] border border-[color:var(--tk-border-strong)]',
          'hover:bg-[color:var(--tk-surface-raised)] active:bg-[color:var(--tk-surface-sunken)]',
        ],
        destructive: [
          'bg-[color:var(--tk-danger)] text-white shadow-[var(--tk-shadow-sm)]',
          'hover:bg-[color:var(--tk-danger-hover)] active:bg-[color:var(--tk-danger)]',
        ],
        'outline-destructive': [
          'bg-transparent text-[color:var(--tk-danger)] border border-[color:var(--tk-danger)]',
          'hover:bg-[color:var(--tk-danger-soft)] active:bg-[color:var(--tk-danger-soft)]',
        ],
        /** Matte-glass surface for floating / overlaid actions. */
        glass: [
          'tk-glass text-[color:var(--tk-text-primary)]',
          'hover:bg-[color:var(--tk-glass-bg-strong)] active:bg-[color:var(--tk-glass-bg-strong)]',
        ],
      },
      size: {
        sm: 'h-[var(--tk-btn-height-sm)] text-sm px-3',
        md: 'h-[var(--tk-btn-height-md)] text-[0.9375rem]',
        lg: 'h-[var(--tk-btn-height-lg)] text-base px-7',
        icon: 'h-[var(--tk-btn-height-md)] w-[var(--tk-btn-height-md)] px-0',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  },
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  /** Stretch to fill the parent's width. */
  fullWidth?: boolean
  /** Show a loading spinner and disable interaction. */
  loading?: boolean
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      fullWidth,
      loading,
      disabled,
      children,
      ...props
    },
    ref,
  ) => (
    <button
      ref={ref}
      className={cn(
        buttonVariants({ variant, size }),
        fullWidth && 'w-full',
        className,
      )}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading && <Spinner aria-hidden className="h-4 w-4" />}
      {children}
    </button>
  ),
)
Button.displayName = 'Button'

export { buttonVariants }

/**
 * A button that renders as a link or anchor while keeping Button styling.
 * Usage: `<ButtonLink href="/docs">Docs</ButtonLink>`
 */
export interface ButtonLinkProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement>,
    VariantProps<typeof buttonVariants> {
  fullWidth?: boolean
  target?: string
  rel?: string
}

export const ButtonLink = React.forwardRef<HTMLAnchorElement, ButtonLinkProps>(
  ({ className, variant, size, fullWidth, ...props }, ref) => (
    <a
      ref={ref}
      className={cn(buttonVariants({ variant, size }), fullWidth && 'w-full', className)}
      {...props}
    />
  ),
)
ButtonLink.displayName = 'ButtonLink'

/** Render a Solar icon inside a Button without extra markup. */
export function ButtonIcon({
  icon,
  label,
  size,
  className,
}: {
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>
  label: string
  size?: number
  className?: string
}) {
  return <Icon icon={icon} label={label} size={size ?? 18} className={className} />
}
