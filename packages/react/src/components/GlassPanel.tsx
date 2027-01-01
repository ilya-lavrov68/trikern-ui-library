import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../utils/cn'

/**
 * GlassPanel — the signature Trikern surface.
 *
 * Flat matte glass = backdrop blur + a subtle noise texture (see
 * `.tk-glass` in trikern.css). Noise is mandatory: it is what makes the
 * surface read as frosted/matte instead of glossy.
 */

const glassPanelVariants = cva('tk-glass text-[color:var(--tk-text-primary)]', {
  variants: {
    /** Blur strength / background opacity. */
    strength: {
      soft: 'tk-glass--soft',
      default: '',
      strong: 'tk-glass--strong',
    },
    /** Corner radius. Trikern defaults to large, generous radii. */
    radius: {
      sm: 'rounded-[var(--radius-md)]',
      md: 'rounded-[var(--radius-lg)]',
      lg: 'rounded-[var(--radius-xl)]',
      xl: 'rounded-[var(--radius-2xl)]',
      pill: 'rounded-[var(--radius-pill)]',
    },
    /** Elevation. */
    elevation: {
      none: 'shadow-none',
      sm: 'shadow-[var(--tk-shadow-sm)]',
      md: 'shadow-[var(--tk-shadow-md)]',
      lg: 'shadow-[var(--tk-shadow-lg)]',
      glass: 'shadow-[var(--tk-shadow-glass)]',
    },
    padding: {
      none: 'p-0',
      sm: 'p-4',
      md: 'p-6',
      lg: 'p-8',
      xl: 'p-10',
    },
  },
  defaultVariants: {
    strength: 'default',
    radius: 'lg',
    elevation: 'glass',
    padding: 'md',
  },
})

export interface GlassPanelProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof glassPanelVariants> {
  /** Render as a different element (e.g. 'section', 'aside'). */
  as?: React.ElementType
}

export const GlassPanel = React.forwardRef<HTMLDivElement, GlassPanelProps>(
  ({ as: Tag = 'div', className, strength, radius, elevation, padding, ...props }, ref) => (
    <Tag
      ref={ref}
      className={cn(glassPanelVariants({ strength, radius, elevation, padding }), className)}
      {...props}
    />
  ),
)
GlassPanel.displayName = 'GlassPanel'

export { glassPanelVariants }
