import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../utils/cn'
import { Button } from './Button'

/**
 * PromoCard — a promotional / announcement card with a media area (image or
 * mini-chart) on one side and text + action on the other. Matches the wallet
 * announcement card and marketing content-card references.
 */

const promoVariant = cva(
  [
    'flex overflow-hidden rounded-[var(--tk-card-radius)] border border-[color:var(--tk-card-border)]',
    'bg-[color:var(--tk-card-bg)] shadow-[var(--tk-shadow-sm)]',
    'transition-[transform,box-shadow] duration-[var(--duration-base)] ease-[var(--ease-out)]',
    'hover:-translate-y-0.5 hover:shadow-[var(--tk-shadow-md)]',
  ],
  {
    variants: {
      layout: {
        row: 'flex-row',
        column: 'flex-col',
      },
      tone: {
        default: '',
        glass: 'tk-glass',
      },
    },
    defaultVariants: { layout: 'row', tone: 'default' },
  },
)

export interface PromoCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'>, VariantProps<typeof promoVariant> {
  /** Media area: image, chart, or abstract graphic. */
  media?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  /** Optional action button/element. */
  action?: React.ReactNode
}

export const PromoCard = React.forwardRef<HTMLDivElement, PromoCardProps>(
  ({ className, layout, tone, media, title, description, action, children, ...props }, ref) => (
    <div ref={ref} className={cn(promoVariant({ layout, tone }), className)} {...props}>
      {media && (
        <div className={cn('relative shrink-0 overflow-hidden', layout === 'row' ? 'w-32 sm:w-40' : 'h-44')}>
          {media}
        </div>
      )}
      <div className={cn('flex flex-1 flex-col justify-center gap-1 p-[var(--tk-card-padding)]')}>
        {title && <h3 className="font-display text-base font-semibold text-[color:var(--tk-text-primary)]">{title}</h3>}
        {description && <p className="text-sm text-[color:var(--tk-text-secondary)]">{description}</p>}
        {children}
        {action && <div className="mt-2">{action ?? <Button variant="soft" size="sm">Learn more</Button>}</div>}
      </div>
    </div>
  ),
)
PromoCard.displayName = 'PromoCard'

export { promoVariant }
