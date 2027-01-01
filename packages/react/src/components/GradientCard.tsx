import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { gradients, type GradientName } from '@trikern/tokens'
import { cn } from '../utils/cn'
import { gradientCss, type GradientDirection } from './Gradient'

/**
 * GradientCard — a card whose surface is a soft brand gradient.
 * Used for promotional blocks, AI headers and highlighted feature cards.
 */

const gradientCardVariant = cva(
  [
    'relative overflow-hidden rounded-[var(--tk-card-radius)]',
    'border shadow-[var(--tk-shadow-md)]',
    'text-[color:var(--tk-text-inverse)]',
  ],
  {
    variants: {
      /** Solid or glass overlay on top of the gradient. */
      overlay: {
        solid: '',
        glass: 'tk-glass',
      },
    },
    defaultVariants: { overlay: 'solid' },
  },
)

export interface GradientCardProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof gradientCardVariant> {
  name?: GradientName
  direction?: GradientDirection
  children?: React.ReactNode
}

export const GradientCard = React.forwardRef<HTMLDivElement, GradientCardProps>(
  ({ className, overlay, name = 'brand', direction = 'to-top-right', children, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(gradientCardVariant({ overlay }), className)}
      style={{ backgroundImage: gradientCss(name, direction) }}
      {...props}
    >
      {children}
    </div>
  ),
)
GradientCard.displayName = 'GradientCard'

export { gradients }
