import * as React from 'react'
import { cva } from 'class-variance-authority'
import { cn } from '../utils/cn'

/**
 * Snackbar — a transient, bottom-anchored notification (Material 3 snackbar).
 *
 * Per the MD3 spec: an `inverse-surface` background with `inverse-on-surface`
 * text, an extra-small (xs) corner, no border (tonal), fade + slide-up motion,
 * and an optional action button. It auto-dismisses after `duration` ms unless
 * `sticky` is set. Pure CSS motion; no animation loop.
 */

const snackbarVariants = cva(
  [
    'pointer-events-auto z-[var(--tk-z-toast)] flex w-full items-center gap-3',
    'rounded-[var(--radius-xs)] bg-[color:var(--tk-surface-inverse)]',
    'px-4 py-3 text-[color:var(--tk-text-inverse)] shadow-[var(--tk-shadow-lg)]',
    'data-[state=open]:animate-[tk-toast-in_var(--duration-base)_var(--ease-out)]',
    'data-[state=closed]:animate-[tk-toast-out_var(--duration-fast)_var(--ease-in-out)]',
  ],
  {
    variants: {},
  },
)

export interface SnackbarActionProps {
  children: React.ReactNode
  onAction?: () => void
  className?: string
}

/** The optional action button rendered inside a Snackbar. */
export function SnackbarAction({ children, onAction, className }: SnackbarActionProps) {
  return (
    <button
      type="button"
      onClick={onAction}
      className={cn(
        'shrink-0 rounded-[var(--radius-xs)] px-2 py-1 text-sm font-semibold',
        'text-[color:var(--tk-text-inverse)] transition-colors duration-[var(--duration-fast)] ease-[var(--ease-out)]',
        'hover:bg-[color:var(--tk-surface-inverse)] hover:opacity-80 focus-visible:outline-none focus-visible:shadow-[0_0_0_3px_var(--tk-focus-ring)]',
        className,
      )}
    >
      {children}
    </button>
  )
}

export interface SnackbarProps {
  /** Whether the snackbar is visible. */
  open?: boolean
  /** Called when the snackbar requests to close (auto-dismiss or dismiss). */
  onOpenChange?: (open: boolean) => void
  /** Auto-dismiss duration in ms. `0` means sticky (no auto-dismiss). */
  duration?: number
  /** Keep the snackbar open until dismissed manually (overrides duration). */
  sticky?: boolean
  /** Message text/node. */
  children: React.ReactNode
  /** Optional action button node. */
  action?: React.ReactNode
  /** Extra class on the snackbar surface. */
  className?: string
  /** Extra class on the wrapper (for positioning tweaks). */
  wrapperClassName?: string
}

export function Snackbar({
  open,
  onOpenChange,
  duration = 4000,
  sticky = false,
  children,
  action,
  className,
  wrapperClassName,
}: SnackbarProps) {
  const [internal, setInternal] = React.useState(false)
  const isControlled = open !== undefined
  const isOpen = isControlled ? open : internal

  const close = React.useCallback(() => {
    if (!isControlled) setInternal(false)
    onOpenChange?.(false)
  }, [isControlled, onOpenChange])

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
      const id = setTimeout(() => setRendered(false), 200)
      return () => clearTimeout(id)
    }
  }, [isOpen])

  if (!rendered) return null

  return (
    <div
      className={cn(
        'pointer-events-none fixed inset-x-0 bottom-4 z-[var(--tk-z-toast)] flex justify-center px-4',
        wrapperClassName,
      )}
      aria-live="polite"
    >
      <div
        role="status"
        data-state={isOpen ? 'open' : 'closed'}
        className={cn(snackbarVariants(), className)}
      >
        <span className="flex-1 text-sm font-medium">{children}</span>
        {action}
      </div>
    </div>
  )
}

Snackbar.displayName = 'Snackbar'

export { snackbarVariants }
