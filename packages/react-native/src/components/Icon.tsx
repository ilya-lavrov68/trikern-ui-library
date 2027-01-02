import * as React from 'react'
import { View, type ViewStyle, type StyleProp } from 'react-native'

/**
 * Icon — Keyline Icons wrapper for React Native.
 *
 * Uses the `fill` style (solid, monochrome) which suits the dark-minimal
 * monochrome surface theme. Icons are imported from their per-icon path so
 * only the used icon is bundled:
 *
 *   import { Home } from '@keyline-icons/react-native/fill'
 *   <Icon icon={Home} size={20} label="Home" />
 *
 * A native view has no CSS `currentColor`, so colour is passed via the
 * `color` prop (defaults to the theme's text colour via useColors).
 */
import { useColors } from '../theme'

export interface IconProps {
  /** The Keyline icon component to render (from a /fill entry). */
  icon: React.ComponentType<{ size?: number; color?: string }>
  /** Visual size in px. Defaults to 20. */
  size?: number
  /** Colour. Defaults to the theme's text-primary. */
  color?: string
  /** Accessible label. Omit for decorative icons. */
  label?: string
  /** Extra style on the wrapping view. */
  style?: StyleProp<ViewStyle>
}

export function Icon({ icon: IconCmp, size = 20, color, label, style }: IconProps) {
  const c = useColors()
  const tint = color ?? c.textPrimary
  return (
    <View style={style} accessibilityRole="image" accessibilityLabel={label}>
      <IconCmp size={size} color={tint} />
    </View>
  )
}
