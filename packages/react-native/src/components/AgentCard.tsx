import * as React from 'react'
import { View, Text, StyleSheet, type ViewStyle } from 'react-native'
import { tokens, gradients, type GradientName } from '@trikern/tokens'
import { useColors } from '../theme'
import { LinearGradient } from './LinearGradient'

/**
 * AgentCard — an AI agent interaction card: a gradient "User Query" header
 * with an agent label, followed by a content body that can show a
 * "Thinking…" / "Plan Specification" state. Matches the AI planning reference.
 */
export interface AgentCardProps {
  /** Header label, e.g. "User Query" or "Single Agent". */
  header?: React.ReactNode
  /** Optional trailing label/icon in the header (e.g. gear + "Single Agent"). */
  headerTrailing?: React.ReactNode
  /** Gradient name for the header. */
  gradientName?: Extract<GradientName, 'teal' | 'brand' | 'indigo'>
  /** Show the thinking state in the body. */
  thinking?: boolean
  /** Label shown when `thinking` is set. */
  thinkingLabel?: string
  style?: ViewStyle
  children?: React.ReactNode
}

/** Simple animated "Thinking…" dots row. */
export function AgentThinking({ label = 'Thinking…' }: { label?: string }) {
  const c = useColors()
  return (
    <View style={styles.thinkingRow}>
      <View style={styles.thinkingDots}>
        <View style={[styles.dot, { backgroundColor: c.primary }]} />
        <View style={[styles.dot, { backgroundColor: c.primary }]} />
        <View style={[styles.dot, { backgroundColor: c.primary }]} />
      </View>
      <Text style={[styles.thinkingLabel, { color: c.textSecondary }]}>{label}</Text>
    </View>
  )
}

export function AgentCard({
  header,
  headerTrailing,
  gradientName = 'teal',
  thinking,
  thinkingLabel,
  style,
  children,
}: AgentCardProps) {
  const c = useColors()
  return (
    <View style={[styles.card, { borderColor: c.border, borderRadius: tokens.radii['2xl'] }, style]}>
      <LinearGradient colors={gradients[gradientName]} angle={135} style={styles.header}>
        <View style={styles.headerInner}>
          <Text style={styles.headerLabel}>{header ?? 'User Query'}</Text>
          {headerTrailing ? <Text style={styles.headerTrailing}>{headerTrailing}</Text> : null}
        </View>
      </LinearGradient>
      <View style={[styles.body, { backgroundColor: c.surfaceRaised }]}>
        {thinking ? <AgentThinking label={thinkingLabel} /> : null}
        {children}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },
  header: {
    padding: tokens.spacing.md,
  },
  headerInner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: tokens.spacing.sm,
  },
  headerLabel: {
    color: '#FFFFFF',
    fontSize: tokens.typography.size.md,
    fontWeight: tokens.typography.weight.semibold,
  },
  headerTrailing: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: tokens.typography.size.xs,
    fontWeight: tokens.typography.weight.medium,
  },
  body: {
    gap: tokens.spacing.sm,
    padding: tokens.spacing.md,
  },
  thinkingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: tokens.spacing.sm,
  },
  thinkingDots: {
    flexDirection: 'row',
    gap: 3,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  thinkingLabel: {
    fontSize: tokens.typography.size.sm,
  },
})
