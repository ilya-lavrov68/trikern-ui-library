import * as React from 'react'
import { Text, StyleSheet } from 'react-native'
import { tokens } from '@trikern/tokens'
import { useColors } from '../theme'

/**
 * Label — a form field label. Pair with HelperText / ErrorText.
 */
export interface LabelProps {
  children: React.ReactNode
  required?: boolean
}

export function Label({ children, required }: LabelProps) {
  const c = useColors()
  return (
    <Text style={[styles.base, { color: c.textSecondary }]}>
      {children}
      {required ? <Text style={{ color: c.danger }}> *</Text> : null}
    </Text>
  )
}

/** HelperText — a hint below a field. */
export function HelperText({ children }: { children: React.ReactNode }) {
  const c = useColors()
  return <Text style={[styles.helper, { color: c.textTertiary }]}>{children}</Text>
}

/** ErrorText — an error message below a field. */
export function ErrorText({ children }: { children: React.ReactNode }) {
  const c = useColors()
  return <Text style={[styles.helper, { color: c.danger }]}>{children}</Text>
}

const styles = StyleSheet.create({
  base: {
    fontSize: tokens.typography.size.sm,
    fontWeight: tokens.typography.weight.medium,
    marginBottom: tokens.spacing.xs,
  },
  helper: {
    fontSize: tokens.typography.size.xs,
    marginTop: tokens.spacing.xs,
    marginLeft: tokens.spacing.xs,
  },
})
