import * as React from 'react'
import { cn } from '../utils/cn'

/**
 * Icon — Keyline Icons wrapper.
 *
 * Uses the `fill` style (solid, monochrome), ideal for the dark-minimal
 * monochrome surface theme. Icons are imported from their per-icon path so
 * only the used icon is bundled (tree-shaking friendly):
 *
 *   import { Home } from '@keyline-icons/react/fill'
 *   <Icon icon={Home} size={20} label="Home" />
 *
 * Keyline icons take the colour of the surrounding text via `currentColor`.
 */

export type IconStyle = 'fill' | 'stroke' | 'two-tone' | 'duotone'

export interface IconProps extends React.SVGProps<SVGSVGElement> {
  /** The Keyline icon component to render. */
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>
  /** Visual size in px (or a Tailwind class via `className`). Defaults to 20. */
  size?: number
  /** Accessible label. Omit for decorative icons. */
  label?: string
}

export function Icon({ icon: KeylineIcon, size = 20, label, className, ...props }: IconProps) {
  const decorative = !label
  return (
    <KeylineIcon
      width={size}
      height={size}
      aria-hidden={decorative || undefined}
      role={label ? 'img' : undefined}
      aria-label={label}
      focusable="false"
      className={cn('shrink-0', className)}
      {...props}
    />
  )
}
