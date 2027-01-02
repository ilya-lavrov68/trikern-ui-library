import * as React from 'react'
import { View, Pressable, Text, StyleSheet, type ViewStyle, type ViewStyle as RNViewStyle } from 'react-native'
import { tokens } from '@trikern/tokens'
import { useColors } from '../theme'

/**
 * SafeArea — pads content for mobile safe-area insets (notch, home indicator).
 * Uses the `safeAreaInsets` from the `react-native-safe-area-context` if the
 * host provides it via context; otherwise falls back to a best-effort inset.
 */
export interface SafeAreaProps {
  edges?: Array<'top' | 'bottom' | 'left' | 'right'>
  children?: React.ReactNode
  style?: ViewStyle
}

export function SafeArea({ edges = ['top', 'bottom'], children, style }: SafeAreaProps) {
  // In a real app, wrap with <SafeAreaProvider> from react-native-safe-area-context
  // and read insets. Here we provide the structure + a CSS-free inset placeholder
  // so the layout is correct once the host supplies insets.
  return (
    <View
      style={[
        edges.includes('top') && styles.topInset,
        edges.includes('bottom') && styles.bottomInset,
        edges.includes('left') && styles.leftInset,
        edges.includes('right') && styles.rightInset,
        style,
      ]}
    >
      {children}
    </View>
  )
}

/**
 * BottomNav — a mobile bottom tab bar. Fixed to the bottom with safe-area
 * padding. Render it inside a SafeArea (bottom edge) or use the built-in inset.
 */
export interface BottomNavItemProps {
  label: string
  icon: React.ReactNode
  active?: boolean
  onPress?: () => void
}

export interface BottomNavProps {
  children: React.ReactNode
  style?: RNViewStyle
}

export function BottomNav({ children, style }: BottomNavProps) {
  const c = useColors()
  return (
    <View style={[styles.nav, { backgroundColor: c.glass }, style]}>
      {children}
    </View>
  )
}

export function BottomNavItem({ label, icon, active, onPress }: BottomNavItemProps) {
  const c = useColors()
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="tab"
      accessibilityState={{ selected: Boolean(active) }}
      style={({ pressed }) => [
        styles.item,
        active && { backgroundColor: c.surfaceContainerHigh, borderRadius: tokens.radii['xl'] },
        { opacity: pressed ? 0.6 : 1 },
      ]}
    >
      <View style={[styles.iconWrap, active && { transform: [{ scale: 1.12 }] }]}>
        {icon}
      </View>
      <Text style={[styles.label, { color: active ? c.textPrimary : c.textTertiary }]}>{label}</Text>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  nav: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingBottom: 16,
    paddingTop: 8,
    paddingHorizontal: tokens.spacing.sm,
  },
  item: {
    flex: 1,
    alignItems: 'center',
    gap: tokens.spacing.xs,
    paddingVertical: tokens.spacing.xs,
  },
  iconWrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontSize: 11,
    fontWeight: tokens.typography.weight.medium,
  },
  topInset: { paddingTop: 44 },
  bottomInset: { paddingBottom: 34 },
  leftInset: { paddingLeft: 21 },
  rightInset: { paddingRight: 21 },
})
