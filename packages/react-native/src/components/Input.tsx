import * as React from 'react'
import { View, Text, TextInput, StyleSheet, type ViewStyle } from 'react-native'
import { tokens } from '@trikern/tokens'
import { useColors } from '../theme'

/**
 * Input — a text field with focus ring and error state.
 */
export interface InputProps {
  value?: string
  defaultValue?: string
  onChangeText?: (text: string) => void
  placeholder?: string
  secureTextEntry?: boolean
  multiline?: boolean
  error?: boolean
  label?: string
  style?: ViewStyle
  /** Leading icon/element. */
  prefix?: React.ReactNode
  /** Trailing icon/element. */
  suffix?: React.ReactNode
}

export function Input({
  value,
  defaultValue,
  onChangeText,
  placeholder,
  secureTextEntry,
  multiline,
  error,
  label,
  style,
  prefix,
  suffix,
}: InputProps) {
  const c = useColors()
  const [focused, setFocused] = React.useState(false)

  return (
    <View style={style}>
      {label ? <Text style={[styles.label, { color: c.textSecondary }]}>{label}</Text> : null}
      <View
        style={[
          styles.wrap,
          {
            backgroundColor: error
              ? c.surfaceContainerHighest
              : focused
                ? c.surfaceContainerHighest
                : c.surfaceContainerHigh,
          },
        ]}
      >
        {prefix ? <View style={styles.affix}>{prefix}</View> : null}
        <TextInput
          value={value}
          defaultValue={defaultValue}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={c.textTertiary}
          secureTextEntry={secureTextEntry}
          multiline={multiline}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={[styles.input, { color: c.textPrimary }]}
        />
        {suffix ? <View style={styles.affix}>{suffix}</View> : null}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  label: {
    fontSize: tokens.typography.size.sm,
    fontWeight: tokens.typography.weight.medium,
    marginBottom: tokens.spacing.xs,
  },
  wrap: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: tokens.radii.md,
    paddingHorizontal: tokens.spacing.sm,
    height: 44,
  },
  input: {
    flex: 1,
    fontSize: tokens.typography.size.md,
    paddingVertical: 0,
  },
  affix: {
    marginHorizontal: tokens.spacing.xs,
  },
})
