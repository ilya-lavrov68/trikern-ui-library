import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../utils/cn'

/**
 * Card — the Trikern surface container for grouping content.
 *
 * The reference has NO borders/rims: elements are separated by tone
 * (MD3 surface-container steps), not by hairlines. Card variants use
 * tonal surfaces + shadow; glass stays a separate theme (blur + noise,
 * no rim, no highlight).
 */
const cardVariants = cva(
  [
    'relative flex flex-col rounded-[var(--tk-card-radius)]',
    'transition-[transform,box-shadow,background-color] duration-[var(--duration-base)] ease-[var(--ease-out)]',
  ],
  {
    variants: {
      variant: {
        /** Strongest tonal step — primary grouping surface. */
        elevated:
          'bg-[color:var(--tk-surface-container-highest)] shadow-[var(--tk-shadow-md)]',
        /** Mid tonal step. */
        raised: 'bg-[color:var(--tk-surface-container-high)] shadow-[var(--tk-shadow-xs)]',
        /** Low tonal step, inset feel. */
        sunken: 'bg-[color:var(--tk-surface-container-low)]',
        /** Lowest tonal step — near the page surface. */
        low: 'bg-[color:var(--tk-surface-container-lowest)]',
        /** Matte glass surface (separate theme — blur + noise, no rim). */
        glass: 'tk-glass',
        /** Glass that responds to hover for link-like cards. */
        'glass-interactive':
          'tk-glass hover:-translate-y-0.5 hover:shadow-[var(--tk-shadow-lg)] cursor-pointer',
        /** Solid surface that lifts on hover. */
        interactive:
          'bg-[color:var(--tk-surface-container-highest)] shadow-[var(--tk-shadow-sm)] hover:-translate-y-0.5 hover:shadow-[var(--tk-shadow-lg)] cursor-pointer',
      },
      padding: {
        none: 'p-0',
        sm: 'p-4',
        md: 'p-[var(--tk-card-padding)]',
        lg: 'p-8',
        xl: 'p-10',
      },
    },
    defaultVariants: {
      variant: 'elevated',
      padding: 'md',
    },
  },
)

export interface CardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariants> {}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant, padding, ...props }, ref) => (
    <div ref={ref} className={cn(cardVariants({ variant, padding }), className)} {...props} />
  ),
)
Card.displayName = 'Card'

export { cardVariants }

/** Card header — title/description area at the top of a card. */
export function CardHeader({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn('flex flex-col gap-1.5 p-[var(--tk-card-padding)] pb-0', className)}
      {...props}
    />
  )
}

export function CardTitle({
  className,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={cn('font-display text-lg font-semibold leading-tight text-[color:var(--tk-text-primary)]', className)}
      {...props}
    />
  )
}

export function CardDescription({
  className,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={cn('text-sm leading-snug text-[color:var(--tk-text-secondary)]', className)}
      {...props}
    />
  )
}

/** Card body — holds the main content. */
export function CardBody({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('p-[var(--tk-card-padding)] pt-4', className)} {...props} />
}

/** Card footer — actions area at the bottom. */
export function CardFooter({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'flex items-center gap-2 p-[var(--tk-card-padding)] pt-4',
        className,
      )}
      {...props}
    />
  )
}
