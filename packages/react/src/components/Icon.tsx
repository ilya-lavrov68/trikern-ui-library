import * as React from 'react'
import { cn } from '../utils/cn'

/**
 * Solar Icons wrapper.
 *
 * Solar ships three families we use:
 *   - `linear`      — the default for regular UI
 *   - `bold-duotone`— for special menus and accents
 *   - `line-duotone`— for special menus and accents
 *
 * Icons are imported per-icon from the subpath exports so consumers only
 * bundle what they use (tree-shaking friendly).
 */

export type IconStyle = 'linear' | 'bold-duotone' | 'line-duotone'

export interface IconProps extends React.SVGProps<SVGSVGElement> {
  /** The Solar icon component to render. */
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>
  /** Visual size in px (or a Tailwind class via `className`). Defaults to 20. */
  size?: number
  /** Accessible label. Omit for decorative icons. */
  label?: string
}

export function Icon({ icon: SolarIcon, size = 20, label, className, ...props }: IconProps) {
  const decorative = !label
  return (
    <SolarIcon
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
