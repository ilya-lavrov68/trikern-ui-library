import * as React from 'react'
import { Modal, View, Pressable, Text, StyleSheet, type ViewStyle } from 'react-native'
import { tokens } from '@trikern/tokens'
import { useColors } from '../theme'

/**
 * Sheet — a bottom drawer that slides up, rendered via a React Native Modal.
 * Mirrors the web package's Sheet (side="bottom").
 */
export interface SheetProps {
  visible?: boolean
  onClose?: () => void
  children?: React.ReactNode
  /** Title shown in the header. */
  title?: React.ReactNode
}

export function Sheet({ visible, onClose, children, title }: SheetProps) {
  const c = useColors()
  const [rendered, setRendered] = React.useState(visible ?? false)

  // Keep mounted during the close animation.
  React.useEffect(() => {
    if (visible) {
      setRendered(true)
    } else {
      const id = setTimeout(() => setRendered(false), 240)
      return () => clearTimeout(id)
    }
  }, [visible])

  if (!rendered) return null

  return (
    <Modal visible transparent animationType="slide" onRequestClose={onClose}>
      <Pressable style={styles.scrim} onPress={onClose}>
        <View style={[styles.sheet, { backgroundColor: c.glassStrong, borderColor: c.border }]}>
          <View style={[styles.handle, { backgroundColor: c.borderStrong }]} />
          {title ? (
            <View style={styles.header}>
              <Text style={[styles.title, { color: c.textPrimary }]}>{title}</Text>
            </View>
          ) : null}
          <View>{children}</View>
        </View>
      </Pressable>
    </Modal>
  )
}

const styles = StyleSheet.create({
  scrim: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  sheet: {
    borderTopLeftRadius: tokens.radii['3xl'],
    borderTopRightRadius: tokens.radii['3xl'],
    borderWidth: 1,
    borderBottomWidth: 0,
    padding: tokens.spacing.lg,
    paddingBottom: 40,
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: tokens.spacing.md,
  },
  header: {
    marginBottom: tokens.spacing.md,
  },
  title: {
    fontSize: tokens.typography.size.lg,
    fontWeight: tokens.typography.weight.semibold,
    fontFamily: tokens.typography.fontFamily.display,
  },
})

export type { ViewStyle }
