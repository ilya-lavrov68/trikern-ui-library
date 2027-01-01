import * as React from 'react'
import { View, Text, StyleSheet, type ViewStyle, type TextStyle } from 'react-native'
import { tokens } from '@trikern/tokens'
import { useColors } from '../theme'

/**
 * AssetRow — a compact asset/stock row: leading icon, name + symbol, and
 * amount with a change badge. Matches the wallet "Stocks" list reference.
 */
export interface AssetRowProps {
  icon?: React.ReactNode
  name: React.ReactNode
  symbol?: React.ReactNode
  amount: React.ReactNode
  /** Percentage change; positive renders green, negative red. */
  change?: number
  style?: ViewStyle
}

export function AssetRow({ icon, name, symbol, amount, change, style }: AssetRowProps) {
  const c = useColors()
  const positive = (change ?? 0) >= 0
  const changeColor = positive ? c.success : c.danger

  return (
    <View style={[styles.base, { backgroundColor: c.surfaceSunken, borderColor: c.border }, style]}>
      {icon && (
        <View style={[styles.icon, { backgroundColor: c.surface, borderColor: c.border }]}>
          {icon}
        </View>
      )}
      <View style={styles.nameWrap}>
        <Text style={[styles.name, { color: c.textPrimary }]} numberOfLines={1}>{name}</Text>
        {symbol ? <Text style={[styles.symbol, { color: c.textSecondary }]}>{symbol}</Text> : null}
      </View>
      <View style={styles.amountWrap}>
        <Text style={[styles.amount, { color: c.textPrimary }]}>{amount}</Text>
        {change != null && (
          <Text style={[styles.change, { color: changeColor }]}>
            {positive ? '+' : ''}{change}%
          </Text>
        )}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: tokens.spacing.sm,
    paddingHorizontal: tokens.spacing.md,
    paddingVertical: tokens.spacing.sm,
    borderRadius: tokens.radii.lg,
    borderWidth: 1,
  },
  icon: {
    width: 36,
    height: 36,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  nameWrap: {
    flex: 1,
    gap: 2,
  },
  name: {
    fontSize: tokens.typography.size.sm,
    fontWeight: tokens.typography.weight.medium,
  },
  symbol: {
    fontSize: tokens.typography.size.xs,
  },
  amountWrap: {
    alignItems: 'flex-end',
    gap: 2,
  },
  amount: {
    fontSize: tokens.typography.size.sm,
    fontWeight: tokens.typography.weight.semibold,
  },
  change: {
    fontSize: tokens.typography.size.xs,
    fontWeight: tokens.typography.weight.semibold,
  },
})
