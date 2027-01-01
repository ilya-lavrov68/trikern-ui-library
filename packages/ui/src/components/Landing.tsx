import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../utils/cn'
import { Button } from './Button'

/**
 * Landing blocks — Hero, Bento, and CTA for marketing / landing pages.
 */

/**
 * Hero — a large headline + subtext + primary/secondary actions.
 */
const heroVariant = cva(
  [
    'flex flex-col items-start gap-5 py-12 text-center sm:py-16',
    'mx-auto max-w-3xl',
  ],
  {
    variants: {
      align: {
        center: 'items-center',
        left: 'items-start text-left',
      },
    },
    defaultVariants: { align: 'center' },
  },
)

export interface HeroProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title: React.ReactNode
  subtitle?: React.ReactNode
  primaryAction?: React.ReactNode
  secondaryAction?: React.ReactNode
  align?: VariantProps<typeof heroVariant>['align']
}

export const Hero = React.forwardRef<HTMLDivElement, HeroProps>(
  ({ className, title, subtitle, primaryAction, secondaryAction, align, ...props }, ref) => (
    <div ref={ref} className={cn(heroVariant({ align }), className)} {...props}>
      <h1 className="font-display text-4xl font-semibold tracking-tight text-[color:var(--tk-text-primary)] sm:text-5xl">
        {title}
      </h1>
      {subtitle && (
        <p className="max-w-xl text-lg leading-relaxed text-[color:var(--tk-text-secondary)]">
          {subtitle}
        </p>
      )}
      {(primaryAction || secondaryAction) && (
        <div className={cn('flex flex-wrap items-center justify-center gap-2', align === 'left' && 'justify-start')}>
          {primaryAction}
          {secondaryAction}
        </div>
      )}
    </div>
  ),
)
Hero.displayName = 'Hero'

/**
 * Bento — a grid of feature cells with varied emphasis.
 */
const bentoCellVariant = cva(
  [
    'flex flex-col gap-2 rounded-[var(--tk-card-radius)] border p-5',
    'bg-[color:var(--tk-card-bg)] border-[color:var(--tk-card-border)] shadow-[var(--tk-shadow-sm)]',
  ],
  {
    variants: {
      emphasis: {
        featured: 'tk-glass lg:col-span-2 lg:row-span-1',
        standard: '',
        accent: 'bg-gradient-to-br from-[color:var(--tk-primary)] to-[color:var(--tk-primary-active)] text-[color:var(--tk-primary-text)] border-0 shadow-[var(--tk-shadow-lg)]',
      },
    },
    defaultVariants: { emphasis: 'standard' },
  },
)

export interface BentoProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Grid column count. */
  cols?: number
}

export const Bento = React.forwardRef<HTMLDivElement, BentoProps>(
  ({ className, cols = 3, ...props }, ref) => (
    <div ref={ref} className={cn('grid gap-4', `grid-cols-1 sm:grid-cols-2 lg:grid-cols-${cols}`, className)} {...props} />
  ),
)
Bento.displayName = 'Bento'

export interface BentoCellProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'>,
    VariantProps<typeof bentoCellVariant> {
  title: React.ReactNode
  description?: React.ReactNode
  icon?: React.ReactNode
  action?: React.ReactNode
}

export const BentoCell = React.forwardRef<HTMLDivElement, BentoCellProps>(
  ({ className, emphasis, title, description, icon, action, ...props }, ref) => (
    <div ref={ref} className={cn(bentoCellVariant({ emphasis }), className)} {...props}>
      <div className="flex items-center gap-2">
        {icon && <span className="text-[color:var(--tk-primary)]">{icon}</span>}
        <h3 className="font-display text-sm font-semibold text-[color:var(--tk-text-primary)]">{title}</h3>
      </div>
      {description && (
        <p className="text-sm leading-relaxed text-[color:var(--tk-text-secondary)]">{description}</p>
      )}
      {action && <div className="mt-auto pt-2">{action}</div>}
    </div>
  ),
)
BentoCell.displayName = 'BentoCell'

/**
 * CTA — a call-to-action band.
 */
const ctaVariant = cva(
  [
    'flex flex-col items-center gap-4 rounded-[var(--tk-overlay-radius)] p-8 text-center sm:p-12',
  ],
  {
    variants: {
      variant: {
        brand: 'bg-gradient-to-br from-[color:var(--tk-primary)] to-[color:var(--tk-primary-active)] text-[color:var(--tk-primary-text)] shadow-[var(--tk-shadow-lg)]',
        glass: 'tk-glass text-center',
      },
    },
    defaultVariants: { variant: 'brand' },
  },
)

export interface CTAProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title">, VariantProps<typeof ctaVariant> {
  title: React.ReactNode
  description?: React.ReactNode
  /** Primary button. */
  primaryAction?: React.ReactNode
  secondaryAction?: React.ReactNode
}

export const CTA = React.forwardRef<HTMLDivElement, CTAProps>(
  ({ className, variant, title, description, primaryAction, secondaryAction, ...props }, ref) => (
    <div ref={ref} className={cn(ctaVariant({ variant }), className)} {...props}>
      <h2 className="font-display text-2xl font-semibold sm:text-3xl">{title}</h2>
      {description && <p className="max-w-xl text-[color:var(--tk-text-secondary)]">{description}</p>}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {primaryAction ?? (
          <Button variant={variant === 'brand' ? 'secondary' : 'solid'}>Get started</Button>
        )}
        {secondaryAction}
      </div>
    </div>
  ),
)
CTA.displayName = 'CTA'
