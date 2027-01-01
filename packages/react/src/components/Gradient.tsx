import * as React from 'react'
import { gradients, type GradientName } from '@trikern/tokens'
import { cn } from '../utils/cn'

/**
 * Gradient — applies a soft brand gradient as a background.
 *
 * Direction defaults to diagonal. Use the helper `gradientCss` for raw CSS,
 * or wrap children with the `Gradient` component.
 */

export type GradientDirection = 'to-right' | 'to-left' | 'to-top' | 'to-bottom' | 'to-top-right' | 'to-bottom-right'

const dirMap: Record<GradientDirection, string> = {
  'to-right': '90deg',
  'to-left': '270deg',
  'to-top': '0deg',
  'to-bottom': '180deg',
  'to-top-right': '45deg',
  'to-bottom-right': '135deg',
}

/** Returns a CSS `background-image` string for a named gradient. */
export function gradientCss(name: GradientName, direction: GradientDirection = 'to-top-right'): string {
  const stops = gradients[name]
  const angle = dirMap[direction]
  return `linear-gradient(${angle}, ${stops.join(', ')})`
}

export interface GradientProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Named gradient from `@trikern/tokens`. */
  name?: GradientName
  direction?: GradientDirection
  /** Render as a wrapper with the gradient as background. */
  children?: React.ReactNode
}

export const Gradient = React.forwardRef<HTMLDivElement, GradientProps>(
  ({ className, name = 'brand', direction = 'to-top-right', children, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('relative overflow-hidden', className)}
      style={{ backgroundImage: gradientCss(name, direction) }}
      {...props}
    >
      {children}
    </div>
  ),
)
Gradient.displayName = 'Gradient'
