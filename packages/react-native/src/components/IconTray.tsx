import * as React from 'react'
import { View, Text, Pressable, StyleSheet, type ViewStyle } from 'react-native'
import { tokens, gradients, type GradientName } from '@trikern/tokens'
import { LinearGradient } from './LinearGradient'
import type { GradientDirection } from './Gradient'

/**
 * IconTray — a connection/integration tray: a soft gradient rounded surface
 * holding a row of circular app-icon buttons. Matches the "Add connections"
 * brand reference (pastel gradient + circular icons + connect affordance).
 */

const dirAngle: Record<GradientDirection, number> = {
  'to-right': 90,
  'to-left': 270,
  'to-top': 0,
  'to-bottom': 180,
  'to-top-right': 45,
  'to-bottom-right': 135,
}

export interface IconTrayProps {
  name?: GradientName
  direction?: GradientDirection
  style?: ViewStyle
  children?: React.ReactNode
}

export function IconTray({ name = 'pastel', direction = 'to-top-right', style, children }: IconTrayProps) {
  return (
    <LinearGradient colors={gradients[name]} angle={dirAngle[direction]} style={[styles.base, style]}>
      {children}
    </LinearGradient>
  )
}

export interface IconTrayItemProps {
  icon: React.ReactNode
  label: React.ReactNode
  /** Optional badge label (e.g. "Connect ClickUp") shown as a caption. */
  badge?: React.ReactNode
  active?: boolean
  onPress?: () => void
  style?: ViewStyle
}

export function IconTrayItem({ icon, label, badge, active, onPress, style }: IconTrayItemProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityLabel={typeof label === 'string' ? label : undefined}
      accessibilityRole="button"
      style={[styles.item, active && styles.active, style]}
    >
      <View style={styles.iconWrap}>{icon}</View>
      {badge ? <Text style={styles.badge}>{badge}</Text> : null}
    </Pressable>
  )
}

const styles = StyleSheet.create({
  base: {
    borderRadius: tokens.radii['2xl'],
    padding: tokens.spacing.lg,
    gap: tokens.spacing.md,
    alignItems: 'center',
  },
  item: {
    alignItems: 'center',
    gap: tokens.spacing.xs,
  },
  active: {
    // active state emphasised via ring in iconWrap
  },
  iconWrap: {
    width: 48,
    height: 48,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.18)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.30)',
  },
  badge: {
    color: '#FFFFFF',
    fontSize: tokens.typography.size.xs,
    fontWeight: tokens.typography.weight.medium,
  },
})
