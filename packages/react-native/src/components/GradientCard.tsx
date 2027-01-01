import * as React from 'react'
import { View, StyleSheet, type ViewStyle } from 'react-native'
import { tokens, gradients, type GradientName } from '@trikern/tokens'
import { useColors } from '../theme'
import { LinearGradient } from './LinearGradient'
import type { GradientDirection } from './Gradient'

/**
 * GradientCard — a card whose surface is a soft brand gradient. Used for
 * promotional blocks, AI headers and highlighted feature cards. Mirrors the
 * web `GradientCard`; `overlay` adds a glass tint over the gradient.
 */

const dirAngle: Record<GradientDirection, number> = {
  'to-right': 90,
  'to-left': 270,
  'to-top': 0,
  'to-bottom': 180,
  'to-top-right': 45,
  'to-bottom-right': 135,
}

export interface GradientCardProps {
  name?: GradientName
  direction?: GradientDirection
  /** `solid` keeps the pure gradient; `glass` adds a matte-glass overlay. */
  overlay?: 'solid' | 'glass'
  style?: ViewStyle
  children?: React.ReactNode
}

export function GradientCard({
  name = 'brand',
  direction = 'to-top-right',
  overlay = 'solid',
  style,
  children,
}: GradientCardProps) {
  const c = useColors()
  return (
    <View style={[styles.base, { borderColor: c.border }, style]}>
      <LinearGradient colors={gradients[name]} angle={dirAngle[direction]} style={styles.fill}>
        {overlay === 'glass' ? <View style={[styles.fill, styles.glass]} pointerEvents="none" /> : null}
        {children}
      </LinearGradient>
    </View>
  )
}

const styles = StyleSheet.create({
  base: {
    borderRadius: tokens.radii['2xl'],
    borderWidth: 1,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
    overflow: 'hidden',
  },
  fill: {
    ...StyleSheet.absoluteFillObject,
  },
  glass: {
    backgroundColor: 'rgba(255,255,255,0.16)',
  },
})
