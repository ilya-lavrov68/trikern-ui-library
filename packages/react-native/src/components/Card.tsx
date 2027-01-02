import * as React from 'react'
import { View, StyleSheet, type ViewStyle } from 'react-native'
import { tokens } from '@trikern/tokens'
import { useColors } from '../theme'

/**
 * Card — a surface container. The reference has NO borders/rims: elements
 * are separated by tone (surface-container steps), not hairlines. Glass
 * stays a separate theme (blur + noise, no rim).
 */
export interface CardProps {
  children?: React.ReactNode
  variant?: 'elevated' | 'raised' | 'sunken' | 'glass'
  style?: ViewStyle
  padding?: keyof typeof padPreset
}

const padPreset = {
  none: 0,
  sm: tokens.spacing.sm,
  md: tokens.spacing.md,
  lg: tokens.spacing.lg,
}

export function Card({ children, variant = 'elevated', style, padding = 'md' }: CardProps) {
  const c = useColors()
  const bg =
    variant === 'glass'
      ? c.glass
      : variant === 'sunken'
        ? c.surfaceContainerLow
        : variant === 'raised'
          ? c.surfaceContainerHigh
          : c.surfaceContainerHighest

  return (
    <View
      style={[
        styles.base,
        variant === 'glass' && { borderWidth: 0 },
        {
          backgroundColor: bg,
          borderRadius: tokens.radii['2xl'],
          padding: padPreset[padding],
        },
        style,
      ]}
    >
      {children}
    </View>
  )
}

const styles = StyleSheet.create({
  base: {
    // soft elevation shadow (tonal separation, no rim)
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
})
