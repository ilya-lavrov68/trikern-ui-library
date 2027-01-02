import * as React from 'react'
import { Pressable, Text, ActivityIndicator, StyleSheet, type ViewStyle, type TextStyle } from 'react-native'
import { tokens } from '@trikern/tokens'
import { useColors } from '../theme'

/**
 * Button — monochrome-tonal button with the same variants as the web package.
 * Uses Pressable for press feedback (large, generous tap target).
 */
export type ButtonVariant = 'primary' | 'secondary' | 'soft' | 'ghost' | 'outline' | 'destructive' | 'glass'
export type ButtonSize = 'sm' | 'md' | 'lg'

export interface ButtonProps {
  children?: React.ReactNode
  onPress?: () => void
  variant?: ButtonVariant
  size?: ButtonSize
  disabled?: boolean
  loading?: boolean
  fullWidth?: boolean
  style?: ViewStyle
  textStyle?: TextStyle
}

const heightBySize: Record<ButtonSize, number> = { sm: 36, md: 44, lg: 52 }
const padBySize: Record<ButtonSize, number> = { sm: tokens.spacing.sm, md: tokens.spacing.lg, lg: tokens.spacing.xl }

export function Button({
  children,
  onPress,
  variant = 'primary',
  size = 'md',
  disabled,
  loading,
  fullWidth,
  style,
  textStyle,
}: ButtonProps) {
  const c = useColors()

  const bg = (() => {
    switch (variant) {
      case 'primary': return c.surfaceInverse
      case 'secondary': return c.surfaceRaised
      case 'soft': return c.surfaceContainerHigh
      case 'ghost': return 'transparent'
      case 'outline': return 'transparent'
      case 'destructive': return c.danger
      case 'glass': return c.glass
    }
  })()

  const fg = (() => {
    switch (variant) {
      case 'primary': return c.textInverse
      case 'secondary': return c.textPrimary
      case 'soft': return c.textPrimary
      case 'ghost': return c.textPrimary
      case 'outline': return c.textPrimary
      case 'destructive': return c.textOnPrimary
      case 'glass': return c.textPrimary
    }
  })()

  const border = variant === 'outline' ? c.borderStrong : variant === 'glass' ? c.border : 'transparent'

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      accessibilityRole="button"
      accessibilityState={{ disabled: Boolean(disabled || loading) }}
      style={({ pressed }) => [
        styles.base,
        {
          height: heightBySize[size],
          paddingHorizontal: padBySize[size],
          borderRadius: tokens.radii.lg,
          backgroundColor: bg,
          borderWidth: variant === 'outline' ? 1 : 0,
          borderColor: border,
          opacity: disabled ? 0.5 : pressed ? 0.85 : 1,
          alignSelf: fullWidth ? 'stretch' : 'auto',
        },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={fg} />
      ) : (
        <Text style={[styles.text, { color: fg }, textStyle]}>{children}</Text>
      )}
    </Pressable>
  )
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontSize: tokens.typography.size.md,
    fontWeight: tokens.typography.weight.semibold,
  },
})
