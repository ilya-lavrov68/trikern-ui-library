import * as React from 'react'
import { View, StyleSheet, type ViewStyle } from 'react-native'
import { tokens } from '@trikern/tokens'
import { useColors } from '../theme'

/**
 * Card — a raised surface with optional glass variant.
 */
export interface CardProps {
  children?: React.ReactNode
  variant?: 'elevated' | 'glass' | 'sunken'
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
    variant === 'glass' ? c.glass : variant === 'sunken' ? c.surfaceSunken : c.surfaceRaised

  return (
    <View
      style={[
        styles.base,
        {
          backgroundColor: bg,
          borderColor: c.border,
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
    borderWidth: 1,
    // soft elevation shadow
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
})
