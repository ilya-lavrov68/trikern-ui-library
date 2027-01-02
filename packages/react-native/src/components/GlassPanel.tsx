import * as React from 'react'
import { View, StyleSheet, type ViewStyle } from 'react-native'
import { tokens } from '@trikern/tokens'
import { useColors } from '../theme'

/**
 * GlassPanel — the base matte-glass surface for React Native.
 *
 * RN has no CSS `backdrop-filter`, so true background blur requires a native
 * blur module (e.g. `expo-blur`). By default this renders the translucent,
 * frosted surface (the "glass" tint + large radius). Pass a
 * `blurRef` (a BlurView from expo-blur) to composite real blur behind it.
 */
export interface GlassPanelProps {
  children?: React.ReactNode
  /** Extra style. */
  style?: ViewStyle | ViewStyle[]
  /** Variant. */
  variant?: 'glass' | 'solid' | 'sunken'
  /** Optional BlurView element to render behind the glass (expo-blur). */
  blur?: React.ReactNode
  /** Padding preset. */
  padding?: keyof typeof padPreset
}

const padPreset: Record<string, number> = {
  none: 0,
  sm: tokens.spacing.sm,
  md: tokens.spacing.md,
  lg: tokens.spacing.lg,
}

export function GlassPanel({ children, style, variant = 'glass', blur, padding = 'md' }: GlassPanelProps) {
  const c = useColors()
  const bg =
    variant === 'glass'
      ? c.glass
      : variant === 'sunken'
        ? c.surfaceSunken
        : c.surfaceRaised

  // Glass is a separate theme: a translucent patch with blur + noise only —
  // NO border (no rim). Non-glass surfaces (solid/sunken) are differentiated
  // purely by tone — no hairline border, per the no-borders rule.

  return (
    <View style={[styles.container, { backgroundColor: bg, padding: padPreset[padding], borderRadius: tokens.radii['2xl'] }, style]}>
      {blur ? <View style={StyleSheet.absoluteFill}>{blur}</View> : null}
      <View style={StyleSheet.absoluteFill} pointerEvents="none" />
      {children}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
  },
})
