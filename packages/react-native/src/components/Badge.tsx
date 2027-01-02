import * as React from 'react'
import { View, Text, StyleSheet, type ViewStyle, type TextStyle } from 'react-native'
import { tokens } from '@trikern/tokens'
import { useColors } from '../theme'

/**
 * Badge — a small label. Tone maps to the status palette.
 */
export type BadgeTone = 'neutral' | 'primary' | 'success' | 'warning' | 'danger' | 'info'

export interface BadgeProps {
  children?: React.ReactNode
  tone?: BadgeTone
  style?: ViewStyle
  textStyle?: TextStyle
}

const toneBg: Record<BadgeTone, (c: ReturnType<typeof useColors>) => string> = {
  neutral: (c) => c.surfaceSunken,
  primary: (c) => c.surfaceContainerHighest,
  success: (c) => c.success,
  warning: (c) => c.warning,
  danger: (c) => c.danger,
  info: (c) => c.surfaceContainerHighest,
}

const toneFg: Record<BadgeTone, (c: ReturnType<typeof useColors>) => string> = {
  neutral: (c) => c.textSecondary,
  primary: (c) => c.textPrimary,
  success: (c) => c.textOnPrimary,
  warning: (c) => c.textOnPrimary,
  danger: (c) => c.textOnPrimary,
  info: (c) => c.textPrimary,
}

export function Badge({ children, tone = 'neutral', style, textStyle }: BadgeProps) {
  const c = useColors()
  return (
    <View style={[styles.base, { backgroundColor: toneBg[tone](c) }, style]}>
      <Text style={[styles.text, { color: toneFg[tone](c) }, textStyle]}>{children}</Text>
    </View>
  )
}

/**
 * StatusIndicator — a coloured dot, optionally pulsing for "live" states.
 */
export interface StatusIndicatorProps {
  tone?: BadgeTone
  pulse?: boolean
  label?: string
}

export function StatusIndicator({ tone = 'neutral', pulse, label }: StatusIndicatorProps) {
  const c = useColors()
  const color = (toneBg[tone](c) === c.surfaceSunken ? c.textSecondary : toneBg[tone](c))
  return (
    <View style={styles.row} accessibilityLabel={label}>
      <View
        style={[
          styles.dot,
          { backgroundColor: color },
          pulse && styles.pulse,
        ]}
      />
      {label ? <Text style={[styles.text, { color: c.textSecondary }]}>{label}</Text> : null}
    </View>
  )
}

const styles = StyleSheet.create({
  base: {
    alignSelf: 'flex-start',
    paddingHorizontal: tokens.spacing.xs,
    paddingVertical: 2,
    borderRadius: tokens.radii.pill,
  },
  text: {
    fontSize: tokens.typography.size.xs,
    fontWeight: tokens.typography.weight.semibold,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: tokens.spacing.xs,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  pulse: {
    // simple opacity pulse; for a real pulse use Animated
  },
})
