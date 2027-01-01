import * as React from 'react'
import { View, Text, StyleSheet, type ViewStyle, type TextStyle } from 'react-native'
import { tokens } from '@trikern/tokens'
import { useColors } from '../theme'

/**
 * ProgressCard — an onboarding-style progress block: a large percentage figure
 * with a soft track and a filled bar. Matches the light onboarding reference
 * ("4%" progress panel). RN has no SVG by default, so the track is linear
 * (a circular variant can be layered with react-native-svg if available).
 */
export interface ProgressCardProps {
  /** 0–100 */
  value: number
  title?: React.ReactNode
  description?: React.ReactNode
  style?: ViewStyle
}

export function ProgressCard({ value, title, description, style }: ProgressCardProps) {
  const c = useColors()
  const pct = Math.max(0, Math.min(100, value))

  return (
    <View
      style={[
        styles.base,
        { backgroundColor: c.glass, borderColor: c.border, borderRadius: tokens.radii['2xl'] },
        style,
      ]}
    >
      <View style={styles.head}>
        <Text style={[styles.value, { color: c.primary }]}>{Math.round(pct)}%</Text>
        {title && <Text style={[styles.title, { color: c.textPrimary }]}>{title}</Text>}
      </View>
      {description && <Text style={[styles.desc, { color: c.textSecondary }]}>{description}</Text>}
      <View style={[styles.track, { backgroundColor: c.surfaceSunken }]}>
        <View style={[styles.fill, { width: `${pct}%`, backgroundColor: c.primary }]} />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  base: {
    padding: tokens.spacing.lg,
    borderWidth: 1,
    gap: tokens.spacing.sm,
  },
  head: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: tokens.spacing.sm,
  },
  value: {
    fontSize: 40,
    fontWeight: tokens.typography.weight.bold,
    letterSpacing: -1,
  },
  title: {
    fontSize: tokens.typography.size.md,
    fontWeight: tokens.typography.weight.semibold,
  },
  desc: {
    fontSize: tokens.typography.size.sm,
  },
  track: {
    height: 8,
    borderRadius: tokens.radii.pill,
    overflow: 'hidden',
    marginTop: 4,
  },
  fill: {
    height: '100%',
    borderRadius: tokens.radii.pill,
  },
})
