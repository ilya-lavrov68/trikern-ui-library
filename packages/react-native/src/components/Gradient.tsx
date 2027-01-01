import * as React from 'react'
import { View, StyleSheet, type ViewStyle } from 'react-native'
import { gradients, type GradientName } from '@trikern/tokens'
import { LinearGradient } from './LinearGradient'

/**
 * Gradient — applies a soft brand gradient as a background surface.
 * Wraps the dependency-free `LinearGradient` helper and reads the same named
 * gradient tokens as the web package (`@trikern/tokens` `gradients`).
 */

export type GradientDirection = 'to-right' | 'to-left' | 'to-top' | 'to-bottom' | 'to-top-right' | 'to-bottom-right'

const dirAngle: Record<GradientDirection, number> = {
  'to-right': 90,
  'to-left': 270,
  'to-top': 0,
  'to-bottom': 180,
  'to-top-right': 45,
  'to-bottom-right': 135,
}

export interface GradientProps {
  /** Named gradient from `@trikern/tokens`. */
  name?: GradientName
  direction?: GradientDirection
  style?: ViewStyle
  children?: React.ReactNode
}

export function Gradient({ name = 'brand', direction = 'to-top-right', style, children }: GradientProps) {
  return (
    <LinearGradient colors={gradients[name]} angle={dirAngle[direction]} style={[styles.base, style]}>
      {children}
    </LinearGradient>
  )
}

const styles = StyleSheet.create({
  base: {
    borderRadius: 16,
  },
})

export { gradients }
