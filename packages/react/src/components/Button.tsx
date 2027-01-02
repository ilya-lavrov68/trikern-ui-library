import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../utils/cn'
import { Icon } from './Icon'
import { Spinner } from './Spinner'

/**
 * Button — Material 3 tonal buttons, monochrome.
 *
 * Variants follow MD3: Filled / FilledTonal / Elevated / Outlined / Text,
 * plus Trikern's glass and destructive. Surfaces are monochrome tonal
 * patches (no brand colour, no gradient). Buttons are deliberately square
 * (small radius) with generous touch targets.
 *
 * Press feedback is colour-only — buttons never translate on :active.
 */
const buttonVariants = cva(
  [
    'inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium',
    'rounded-[var(--tk-btn-radius)] px-[var(--tk-btn-padding-x)]',
    'transition-[background-color,box-shadow,border-color,opacity] duration-[var(--duration-fast)] ease-[var(--ease-emphasized)]',
    'focus-visible:outline-none focus-visible:shadow-[0_0_0_3px_var(--tk-focus-ring)]',
    'disabled:pointer-events-none disabled:opacity-[0.45]',
    'select-none [&_svg]:pointer-events-none [&_svg]:shrink-0',
  ],
  {
    variants: {
      variant: {
        /** MD3 Filled — solid inverse surface, highest emphasis. */
        filled: [
          'bg-[color:var(--tk-btn-filled-bg)] text-[color:var(--tk-btn-filled-text)] shadow-[var(--tk-shadow-sm)]',
          'hover:bg-[color:var(--tk-btn-filled-hover)] active:bg-[color:var(--tk-btn-filled-hover)]',
        ],
        /** MD3 FilledTonal — softer fill, secondary emphasis. */
        'filled-tonal': [
          'bg-[color:var(--tk-btn-tonal-bg)] text-[color:var(--tk-btn-tonal-text)]',
          'hover:bg-[color:var(--tk-btn-tonal-hover)] active:bg-[color:var(--tk-btn-tonal-hover)]',
        ],
        /** MD3 Elevated — raised surface with shadow. */
        elevated: [
          'bg-[color:var(--tk-btn-elevated-bg)] text-[color:var(--tk-btn-elevated-text)] shadow-[var(--tk-shadow-xs)]',
          'hover:bg-[color:var(--tk-btn-elevated-hover)] active:bg-[color:var(--tk-btn-elevated-hover)]',
        ],
        /** MD3 Outlined — transparent with a clear border. */
        outlined: [
          'bg-transparent text-[color:var(--tk-btn-outlined-text)] border border-[color:var(--tk-btn-outlined-border)]',
          'hover:bg-[color:var(--tk-btn-outlined-hover)] active:bg-[color:var(--tk-btn-outlined-hover)]',
        ],
        /** MD3 Text — transparent, text only. */
        text: [
          'bg-transparent text-[color:var(--tk-btn-text-text)]',
          'hover:bg-[color:var(--tk-btn-text-hover)] active:bg-[color:var(--tk-btn-text-hover)]',
        ],
        /** Trikern ghost — transparent, subtle hover tint (keeps prior name). */
        ghost: [
          'bg-transparent text-[color:var(--tk-btn-text-text)]',
          'hover:bg-[color:var(--tk-btn-text-hover)] active:bg-[color:var(--tk-btn-text-hover)]',
        ],
        /** Trikern soft — monochrome tinted fill (keeps prior name). */
        soft: [
          'bg-[color:var(--tk-btn-soft-bg)] text-[color:var(--tk-btn-soft-text)]',
          'hover:bg-[color:var(--tk-btn-soft-hover)] active:bg-[color:var(--tk-btn-soft-hover)]',
        ],
        /** Deprecated alias — maps to outlined (back-compat). */
        outline: 'bg-transparent text-[color:var(--tk-btn-outlined-text)] border border-[color:var(--tk-btn-outlined-border)] hover:bg-[color:var(--tk-btn-outlined-hover)] active:bg-[color:var(--tk-btn-outlined-hover)]',
        /** Destructive — solid danger surface. */
        destructive: [
          'bg-[color:var(--tk-danger)] text-white shadow-[var(--tk-shadow-sm)]',
          'hover:bg-[color:var(--tk-danger-hover)] active:bg-[color:var(--tk-danger)]',
        ],
        /** Destructive, transparent with danger border. */
        'outline-destructive': [
          'bg-transparent text-[color:var(--tk-danger)] border border-[color:var(--tk-danger)]',
          'hover:bg-[color:var(--tk-danger-soft)] active:bg-[color:var(--tk-danger-soft)]',
        ],
        /** Matte-glass surface for floating / overlaid actions. */
        glass: [
          'tk-glass text-[color:var(--tk-btn-glass-text)]',
          'hover:bg-[color:var(--tk-glass-bg-strong)] active:bg-[color:var(--tk-glass-bg-strong)]',
        ],
        /** Deprecated aliases — map to MD3 variants (back-compat). */
        primary: 'bg-[color:var(--tk-btn-filled-bg)] text-[color:var(--tk-btn-filled-text)] hover:bg-[color:var(--tk-btn-filled-hover)] active:bg-[color:var(--tk-btn-filled-hover)] shadow-[var(--tk-shadow-sm)]',
        secondary: 'bg-[color:var(--tk-btn-elevated-bg)] text-[color:var(--tk-btn-elevated-text)] shadow-[var(--tk-shadow-xs)] hover:bg-[color:var(--tk-btn-elevated-hover)] active:bg-[color:var(--tk-btn-elevated-hover)]',
        solid: 'bg-[color:var(--tk-btn-tonal-bg)] text-[color:var(--tk-btn-tonal-text)] hover:bg-[color:var(--tk-btn-tonal-hover)] active:bg-[color:var(--tk-btn-tonal-hover)]',
      },
      size: {
        sm: 'h-[var(--tk-btn-height-sm)] text-sm px-3',
        md: 'h-[var(--tk-btn-height-md)] text-[0.9375rem]',
        lg: 'h-[var(--tk-btn-height-lg)] text-base px-7',
        icon: 'h-[var(--tk-btn-height-md)] w-[var(--tk-btn-height-md)] px-0',
      },
    },
    defaultVariants: {
      variant: 'filled',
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
