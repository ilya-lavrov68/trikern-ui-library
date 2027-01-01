import * as React from 'react'
import { View, StyleSheet, type ViewStyle, type StyleProp } from 'react-native'

/**
 * LinearGradient — a lightweight, dependency-free linear gradient for React
 * Native. Renders stacked colour bands interpolated between the provided stops
 * (no expo-linear-gradient / react-native-linear-gradient required).
 *
 * Used by every gradient surface in the brand system so the web and RN packages
 * share the exact same gradient tokens from @trikern/tokens.
 */
export interface LinearGradientProps {
  /** Ordered colour stops. */
  colors: readonly string[]
  /** Gradient angle in degrees (0 = top-to-bottom, 90 = left-to-right). */
  angle?: number
  /** Direction explicitly, overrides `angle`. */
  direction?: 'top' | 'right' | 'bottom' | 'left'
  style?: StyleProp<ViewStyle>
  /** Number of bands to interpolate (more = smoother). */
  bands?: number
  children?: React.ReactNode
}

function resolveDirection(angle: number): 'top' | 'right' | 'bottom' | 'left' {
  const a = ((angle % 360) + 360) % 360
  if (a < 45 || a >= 315) return 'bottom'
  if (a < 135) return 'left'
  if (a < 225) return 'top'
  return 'right'
}

function interpolate(a: string, b: string, t: number): string {
  const pa = hexToRgb(a)
  const pb = hexToRgb(b)
  if (!pa || !pb) return a
  const r = Math.round(pa.r + (pb.r - pa.r) * t)
  const g = Math.round(pa.g + (pb.g - pa.g) * t)
  const bl = Math.round(pa.b + (pb.b - pa.b) * t)
  return `rgb(${r}, ${g}, ${bl})`
}

function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const h = hex.replace('#', '')
  if (h.length === 3) {
    return {
      r: parseInt(h[0] + h[0], 16),
      g: parseInt(h[1] + h[1], 16),
      b: parseInt(h[2] + h[2], 16),
    }
  }
  if (h.length === 6) {
    return {
      r: parseInt(h.slice(0, 2), 16),
      g: parseInt(h.slice(2, 4), 16),
      b: parseInt(h.slice(4, 6), 16),
    }
  }
  return null
}

export function LinearGradient({
  colors,
  angle = 135,
  direction,
  style,
  bands = 12,
  children,
}: LinearGradientProps) {
  const dir = direction ?? resolveDirection(angle)
  const stack = dir === 'right' || dir === 'left' ? 'row' : 'column'

  return (
    <View style={[styles.base, style]}>
      <View style={[styles.bands, { flexDirection: stack }]} pointerEvents="none">
        {Array.from({ length: bands }).map((_, i) => {
          const t = i / (bands - 1)
          const seg = t * (colors.length - 1)
          const lo = Math.min(Math.floor(seg), colors.length - 2)
          const localT = seg - lo
          return (
            <View
              key={i}
              style={{
                flex: 1,
                backgroundColor: interpolate(colors[lo], colors[lo + 1], localT),
              }}
            />
          )
        })}
      </View>
      {children}
    </View>
  )
}

const styles = StyleSheet.create({
  base: {
    overflow: 'hidden',
  },
  bands: {
    ...StyleSheet.absoluteFillObject,
  },
})
