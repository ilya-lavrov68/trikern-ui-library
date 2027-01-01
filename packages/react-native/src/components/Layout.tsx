import * as React from 'react'
import { View, StyleSheet, type ViewStyle } from 'react-native'
import { tokens } from '@trikern/tokens'

/**
 * Stack — a vertical stack with a consistent gap.
 */
export interface StackProps {
  children?: React.ReactNode
  gap?: keyof typeof gapMap
  align?: ViewStyle['alignItems']
  style?: ViewStyle
}

const gapMap = {
  none: 0,
  xs: tokens.spacing.xs,
  sm: tokens.spacing.sm,
  md: tokens.spacing.md,
  lg: tokens.spacing.lg,
  xl: tokens.spacing.xl,
}

export function Stack({ children, gap = 'md', align, style }: StackProps) {
  return (
    <View style={[styles.stack, { gap: gapMap[gap], alignItems: align }, style]}>{children}</View>
  )
}

/**
 * Flex — a horizontal (or vertical) row with a gap.
 */
export interface FlexProps {
  children?: React.ReactNode
  gap?: keyof typeof gapMap
  align?: ViewStyle['alignItems']
  justify?: ViewStyle['justifyContent']
  direction?: 'row' | 'col'
  style?: ViewStyle
}

export function Flex({ children, gap = 'md', align, justify, direction = 'row', style }: FlexProps) {
  return (
    <View
      style={[
        styles.flex,
        direction === 'col' && styles.col,
        { gap: gapMap[gap], alignItems: align, justifyContent: justify },
        style,
      ]}
    >
      {children}
    </View>
  )
}

const styles = StyleSheet.create({
  stack: {
    flexDirection: 'column',
  },
  flex: {
    flexDirection: 'row',
  },
  col: {
    flexDirection: 'column',
  },
})
