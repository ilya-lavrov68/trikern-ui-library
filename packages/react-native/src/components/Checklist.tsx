import * as React from 'react'
import { View, Text, Pressable, StyleSheet, type ViewStyle, type TextStyle } from 'react-native'
import { tokens } from '@trikern/tokens'
import { useColors } from '../theme'

/**
 * Checklist — an onboarding-style checklist with circular status markers.
 * Matches the brand reference: soft items, circular check / progress markers.
 * RN has no SVG by default, so the marker is a ring/fill built from Views.
 */

export type ChecklistItemState = 'done' | 'active' | 'idle'

export interface ChecklistItemProps {
  title: React.ReactNode
  description?: React.ReactNode
  state?: ChecklistItemState
  /** 0–100 progress, shown as a number on the marker when active. */
  progress?: number
  onPress?: () => void
  style?: ViewStyle
}

function Marker({ state, progress }: { state: ChecklistItemState; progress?: number }) {
  const c = useColors()
  if (state === 'done') {
    return (
      <View style={[styles.marker, { backgroundColor: c.success }]}>
        <Text style={styles.check}>✓</Text>
      </View>
    )
  }
  const pct = state === 'active' && progress != null ? Math.max(0, Math.min(100, progress)) : 0
  return (
    <View style={[styles.marker, styles.markerOuter, { borderColor: c.border }]}>
      <View
        style={[
          styles.markerInner,
          {
            width: `${pct}%`,
            backgroundColor: c.primary,
          },
        ]}
      />
      {state === 'active' && (
        <Text style={styles.pct}>{Math.round(pct)}</Text>
      )}
    </View>
  )
}

export function ChecklistItem({ title, description, state = 'idle', progress, onPress, style }: ChecklistItemProps) {
  const c = useColors()
  const bg =
    state === 'done' ? 'rgba(16,185,129,0.10)' : state === 'active' ? 'rgba(26,88,251,0.10)' : 'transparent'

  const content = (
    <View style={[styles.item, { backgroundColor: bg, borderColor: c.border }, style]}>
      <Marker state={state} progress={progress} />
      <View style={styles.textWrap}>
        <Text style={[styles.title, { color: c.textPrimary }]}>{title}</Text>
        {description ? <Text style={[styles.desc, { color: c.textSecondary }]}>{description}</Text> : null}
      </View>
    </View>
  )

  return onPress ? <Pressable onPress={onPress} style={styles.pressable}>{content}</Pressable> : content
}

export interface ChecklistProps {
  children: React.ReactNode
  style?: ViewStyle
}

export function Checklist({ children, style }: ChecklistProps) {
  return <View style={[styles.list, style]}>{children}</View>
}

const styles = StyleSheet.create({
  list: {
    gap: tokens.spacing.xs,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: tokens.spacing.sm,
    paddingHorizontal: tokens.spacing.md,
    paddingVertical: tokens.spacing.sm + 2,
    borderRadius: tokens.radii.lg,
    borderWidth: 1,
  },
  pressable: {
    // Pressable wraps the item; remove default highlight
  },
  marker: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
  markerOuter: {
    borderWidth: 2,
    overflow: 'hidden',
    alignItems: 'flex-start',
  },
  markerInner: {
    position: 'absolute',
    top: 0,
    left: 0,
    height: '100%',
    borderRadius: 10,
  },
  check: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: tokens.typography.weight.bold,
  },
  pct: {
    position: 'absolute',
    fontSize: 9,
    fontWeight: tokens.typography.weight.bold,
    color: '#FFFFFF',
  },
  textWrap: {
    flex: 1,
    gap: 2,
  },
  title: {
    fontSize: tokens.typography.size.sm,
    fontWeight: tokens.typography.weight.medium,
  },
  desc: {
    fontSize: tokens.typography.size.xs,
  },
})
