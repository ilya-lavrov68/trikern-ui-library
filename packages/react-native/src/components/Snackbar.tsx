import * as React from 'react'
import { Modal, Pressable, View, Text, StyleSheet, type ViewStyle } from 'react-native'
import { tokens } from '@trikern/tokens'
import { useColors } from '../theme'

/**
 * Snackbar — a transient, bottom-anchored notification (Material 3 snackbar).
 *
 * Per the MD3 spec: an `inverse-surface` background with `inverse-on-surface`
 * text, an extra-small (xs) corner, no border (tonal), fade + slide-up motion,
 * and an optional action button. It auto-dismisses after `duration` ms unless
 * `sticky` is set.
 */
export interface SnackbarActionProps {
  label: string
  onAction?: () => void
}

export interface SnackbarProps {
  visible?: boolean
  onClose?: () => void
  /** Auto-dismiss duration in ms. `0` means sticky (no auto-dismiss). */
  duration?: number
  /** Keep the snackbar open until dismissed manually (overrides duration). */
  sticky?: boolean
  /** Message text. */
  label: string
  /** Optional action button. */
  action?: SnackbarActionProps
  style?: ViewStyle
}

export function Snackbar({
  visible,
  onClose,
  duration = 4000,
  sticky = false,
  label,
  action,
  style,
}: SnackbarProps) {
  const c = useColors()
  const [internal, setInternal] = React.useState(visible ?? false)
  const isControlled = visible !== undefined
  const isOpen = isControlled ? visible : internal

  const close = React.useCallback(() => {
    if (!isControlled) setInternal(false)
    onClose?.()
  }, [isControlled, onClose])

  // Auto-dismiss timer — MD3 snackbars are transient.
  React.useEffect(() => {
    if (!isOpen || sticky || duration <= 0) return
    const id = setTimeout(close, duration)
    return () => clearTimeout(id)
  }, [isOpen, sticky, duration, close])

  // Keep mounted during the close animation.
  const [rendered, setRendered] = React.useState(isOpen)
  React.useEffect(() => {
    if (isOpen) {
      setRendered(true)
    } else {
      const id = setTimeout(() => setRendered(false), 240)
      return () => clearTimeout(id)
    }
  }, [isOpen])

  if (!rendered) return null

  return (
    <Modal visible transparent animationType="fade" onRequestClose={close}>
      <Pressable style={styles.scrim} onPress={close}>
        <View
          style={[
            styles.snackbar,
            { backgroundColor: c.surfaceInverse, borderRadius: tokens.radii.xs },
            style,
          ]}
        >
          <Text style={[styles.label, { color: c.textInverse }]}>{label}</Text>
          {action ? (
            <Pressable
              onPress={action.onAction}
              hitSlop={8}
              style={({ pressed }) => [styles.action, { opacity: pressed ? 0.6 : 1 }]}
            >
              <Text style={[styles.actionText, { color: c.textInverse }]}>{action.label}</Text>
            </Pressable>
          ) : null}
        </View>
      </Pressable>
    </Modal>
  )
}

const styles = StyleSheet.create({
  scrim: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingHorizontal: tokens.spacing.lg,
    paddingBottom: tokens.spacing.xl,
  },
  snackbar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: tokens.spacing.md,
    paddingHorizontal: tokens.spacing.md,
    paddingVertical: tokens.spacing.sm + 2,
    width: '100%',
    maxWidth: 640,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
  label: {
    flex: 1,
    fontSize: tokens.typography.size.sm,
    fontWeight: tokens.typography.weight.medium,
  },
  action: {
    paddingHorizontal: tokens.spacing.sm,
    paddingVertical: tokens.spacing.xs,
    borderRadius: tokens.radii.xs,
  },
  actionText: {
    fontSize: tokens.typography.size.sm,
    fontWeight: tokens.typography.weight.semibold,
  },
})

export type { ViewStyle }
