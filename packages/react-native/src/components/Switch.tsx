import * as React from 'react'
import { Pressable, View, StyleSheet, type ViewStyle } from 'react-native'
import { tokens } from '@trikern/tokens'
import { useColors } from '../theme'

/**
 * Switch — a toggle, matching the web package's semantics (accessibility
 * role 'switch', track + thumb).
 */
export interface SwitchProps {
  value?: boolean
  defaultValue?: boolean
  onValueChange?: (v: boolean) => void
  disabled?: boolean
  style?: ViewStyle
}

export function Switch({ value, defaultValue, onValueChange, disabled, style }: SwitchProps) {
  const c = useColors()
  const [internal, setInternal] = React.useState(defaultValue ?? false)
  const checked = value ?? internal

  const toggle = () => {
    if (disabled) return
    const next = !checked
    if (value === undefined) setInternal(next)
    onValueChange?.(next)
  }

  return (
    <Pressable
      role="switch"
      accessibilityState={{ checked }}
      onPress={toggle}
      disabled={disabled}
      style={[
        styles.track,
        {
          backgroundColor: checked ? c.surfaceInverse : c.surfaceContainerHigh,
          opacity: disabled ? 0.5 : 1,
        },
        style,
      ]}
    >
      <View
        style={[
          styles.thumb,
          {
            transform: [{ translateX: checked ? tokens.spacing.sm : 0 }],
            backgroundColor: c.surfaceRaised,
          },
        ]}
      />
    </Pressable>
  )
}

const trackW = 44
const trackH = 26
const thumb = 22

const styles = StyleSheet.create({
  track: {
    width: trackW,
    height: trackH,
    borderRadius: trackH,
    padding: 2,
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
  thumb: {
    width: thumb,
    height: thumb,
    borderRadius: thumb / 2,
  },
})
