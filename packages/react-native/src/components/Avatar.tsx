import * as React from 'react'
import { View, Text, StyleSheet, type ViewStyle, type TextStyle } from 'react-native'
import { tokens, gradients, type GradientName } from '@trikern/tokens'
import { useColors } from '../theme'
import { LinearGradient } from './LinearGradient'

/**
 * Avatar — a circular initials avatar with a brand-tinted fallback and an
 * optional gradient ring (matches the Payoneer-style gradient-ring avatar).
 */
export interface AvatarProps {
  name?: string
  size?: 'sm' | 'md' | 'lg'
  source?: React.ReactNode
  /** Draw a gradient ring around the avatar. */
  ring?: boolean
  /** Which gradient to use for the ring. */
  gradientRing?: GradientName
  style?: ViewStyle
  textStyle?: TextStyle
}

const sizeMap = { sm: 28, md: 36, lg: 48 }
const ringPad = 3

function initials(name?: string): string {
  if (!name) return ''
  const parts = name.trim().split(/\s+/)
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
}

export function Avatar({ name, size = 'md', source, ring, gradientRing = 'brand', style, textStyle }: AvatarProps) {
  const c = useColors()
  const dim = sizeMap[size]

  if (!ring) {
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

  const outer = dim + ringPad * 2
  return (
    <View style={[styles.ringWrap, { width: outer, height: outer, borderRadius: outer / 2 }, style]}>
      <LinearGradient colors={gradients[gradientRing]} angle={135} style={styles.fill}>
        <View
          style={[
            styles.base,
            { width: dim, height: dim, backgroundColor: c.surface, borderColor: c.border },
          ]}
        >
          {source ? source : <Text style={[styles.text, { color: c.primarySoftText, fontSize: dim * 0.38 }, textStyle]}>{initials(name)}</Text>}
        </View>
      </LinearGradient>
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
  ringWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  fill: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontWeight: tokens.typography.weight.semibold,
  },
})
