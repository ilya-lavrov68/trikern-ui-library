import * as React from 'react'
import { View, Text, StyleSheet, type ViewStyle } from 'react-native'
import { tokens } from '@trikern/tokens'
import { useColors } from '../theme'
import { Button } from './Button'

/**
 * PromoCard — a promotional / announcement card with a media area (image or
 * mini-chart) on one side and text + action on the other. Matches the wallet
 * announcement card and marketing content-card references.
 */
export interface PromoCardProps {
  /** Media area: image, chart, or abstract graphic. */
  media?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  /** Optional action button/element. */
  action?: React.ReactNode
  /** `row` puts media left; `column` stacks media on top. */
  layout?: 'row' | 'column'
  /** `glass` applies a matte-glass surface instead of the default card. */
  tone?: 'default' | 'glass'
  style?: ViewStyle
  children?: React.ReactNode
}

export function PromoCard({ media, title, description, action, layout = 'row', tone = 'default', style, children }: PromoCardProps) {
  const c = useColors()
  return (
    <View
      style={[
        styles.base,
        {
          backgroundColor: tone === 'glass' ? c.glass : c.surfaceRaised,
          borderColor: c.border,
          borderRadius: tokens.radii['2xl'],
        },
        layout === 'column' ? styles.column : styles.row,
        style,
      ]}
    >
      {media && (
        <View style={[styles.media, layout === 'row' ? { width: 128 } : { height: 176 }]}>
          {media}
        </View>
      )}
      <View style={styles.content}>
        {title ? <Text style={[styles.title, { color: c.textPrimary }]}>{title}</Text> : null}
        {description ? <Text style={[styles.desc, { color: c.textSecondary }]}>{description}</Text> : null}
        {children}
        {action ?? (
          <View style={styles.action}>
            <Button variant="soft" size="sm">Learn more</Button>
          </View>
        )}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  base: {
    borderWidth: 1,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  row: {
    flexDirection: 'row',
  },
  column: {
    flexDirection: 'column',
  },
  media: {
    backgroundColor: 'rgba(127,127,127,0.12)',
    overflow: 'hidden',
  },
  content: {
    flex: 1,
    gap: tokens.spacing.xs,
    padding: tokens.spacing.md,
    justifyContent: 'center',
  },
  title: {
    fontSize: tokens.typography.size.md,
    fontWeight: tokens.typography.weight.semibold,
  },
  desc: {
    fontSize: tokens.typography.size.sm,
  },
  action: {
    marginTop: tokens.spacing.xs,
  },
})
