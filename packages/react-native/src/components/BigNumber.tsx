import * as React from 'react'
import { View, Text, StyleSheet, type ViewStyle, type TextStyle } from 'react-native'
import { tokens } from '@trikern/tokens'
import { useColors } from '../theme'

/**
 * BigNumber — an oversized, high-hierarchy metric. Matches the wallet balance
 * reference: large bold figure, prefix/suffix, soft sub-label.
 */
export interface BigNumberProps {
  value: React.ReactNode
  prefix?: React.ReactNode
  suffix?: React.ReactNode
  /** Optional caption below the value. */
  label?: React.ReactNode
  size?: 'md' | 'lg' | 'xl'
  tone?: 'default' | 'inverse'
  style?: ViewStyle
  textStyle?: TextStyle
}

const sizeMap = {
  md: { font: 32, gap: 6 },
  lg: { font: 44, gap: 8 },
  xl: { font: 56, gap: 10 },
}

export function BigNumber({
  value,
  prefix,
  suffix,
  label,
  size = 'xl',
  tone = 'default',
  style,
  textStyle,
}: BigNumberProps) {
  const c = useColors()
  const s = sizeMap[size]
  const inverse = tone === 'inverse'

  return (
    <View style={[styles.base, style]}>
      <View style={styles.valueRow}>
        {prefix && <Text style={[styles.affix, { color: inverse ? 'rgba(255,255,255,0.7)' : c.textSecondary }, { fontSize: s.font * 0.42 }]}>{prefix}</Text>}
        <Text
          style={[
            styles.value,
            {
              color: inverse ? '#FFFFFF' : c.textPrimary,
              fontSize: s.font,
              letterSpacing: -1,
            },
            textStyle,
          ]}
        >
          {value}
        </Text>
        {suffix && <Text style={[styles.affix, { color: inverse ? 'rgba(255,255,255,0.7)' : c.textSecondary }, { fontSize: s.font * 0.42 }]}>{suffix}</Text>}
      </View>
      {label && (
        <Text style={[styles.label, { color: inverse ? 'rgba(255,255,255,0.7)' : c.textSecondary }]}>{label}</Text>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  base: {
    gap: tokens.spacing.xs,
  },
  valueRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  value: {
    fontWeight: tokens.typography.weight.bold,
  },
  affix: {
    fontWeight: tokens.typography.weight.medium,
  },
  label: {
    fontSize: tokens.typography.size.sm,
    fontWeight: tokens.typography.weight.medium,
    marginTop: 2,
  },
})
