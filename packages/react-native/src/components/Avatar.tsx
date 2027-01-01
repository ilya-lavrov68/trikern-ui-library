import * as React from 'react'
import { View, Text, StyleSheet, type ViewStyle, type TextStyle } from 'react-native'
import { tokens } from '@trikern/tokens'
import { useColors } from '../theme'

/**
 * Avatar — a circular initials avatar with a brand-tinted fallback.
 */
export interface AvatarProps {
  name?: string
  size?: 'sm' | 'md' | 'lg'
  source?: React.ReactNode
  style?: ViewStyle
  textStyle?: TextStyle
}

const sizeMap = { sm: 28, md: 36, lg: 48 }

function initials(name?: string): string {
  if (!name) return ''
  const parts = name.trim().split(/\s+/)
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
}

export function Avatar({ name, size = 'md', source, style, textStyle }: AvatarProps) {
  const c = useColors()
  const dim = sizeMap[size]

  return (
    <View
      style={[
        styles.base,
        { width: dim, height: dim, backgroundColor: c.primarySoft, borderColor: c.border },
        style,
      ]}
    >
      {source ? source : <Text style={[styles.text, { color: c.primarySoftText, fontSize: dim * 0.38 }, textStyle]}>{initials(name)}</Text>}
    </View>
  )
}

const styles = StyleSheet.create({
  base: {
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    overflow: 'hidden',
  },
  text: {
    fontWeight: tokens.typography.weight.semibold,
  },
})
