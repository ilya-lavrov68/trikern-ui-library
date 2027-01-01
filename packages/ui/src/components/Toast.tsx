import * as React from 'react'
import * as ToastPrimitive from '@radix-ui/react-toast'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../utils/cn'

/**
 * Toast / Notification — transient feedback messages.
 * Use the `useToast` hook to push toasts; render `<Toaster />` once.
 */

export interface ToastData {
  id: string
  title?: React.ReactNode
  description?: React.ReactNode
  variant?: VariantProps<typeof toastVariant>['variant']
  duration?: number
}

const toastVariant = cva(
  [
    'pointer-events-auto relative flex w-full items-start gap-3 overflow-hidden rounded-[var(--tk-overlay-radius)]',
    'border p-4 shadow-[var(--tk-shadow-lg)]',
    'data-[state=open]:animate-[tk-toast-in_var(--duration-base)_var(--ease-spring)]',
    'data-[state=closed]:animate-[tk-toast-out_var(--duration-base)_var(--ease-in-out)]',
  ],
  {
    variants: {
      variant: {
        default: 'bg-[color:var(--tk-surface-raised)] border-[color:var(--tk-card-border)]',
        success:
          'bg-[color:var(--tk-success-soft)] border-[color:var(--tk-success)] text-[color:var(--tk-success-soft-text)]',
        warning:
          'bg-[color:var(--tk-warning-soft)] border-[color:var(--tk-warning)] text-[color:var(--tk-warning-soft-text)]',
        danger:
          'bg-[color:var(--tk-danger-soft)] border-[color:var(--tk-danger)] text-[color:var(--tk-danger-soft-text)]',
        info: 'bg-[color:var(--tk-info-soft)] border-[color:var(--tk-info)] text-[color:var(--tk-info-soft-text)]',
      },
    },
    defaultVariants: { variant: 'default' },
  },
)

export { toastVariant }

/** Context that holds the current toasts and exposes the push API. */
const ToastContext = React.createContext<{
  toasts: ToastData[]
  dismiss: (id: string) => void
  toast: (data: Omit<ToastData, 'id'> & { id?: string }) => string
} | null>(null)

export interface ToastProviderProps {
  children: React.ReactNode
}

export function ToastProvider({ children }: ToastProviderProps) {
  const [toasts, setToasts] = React.useState<ToastData[]>([])
  const timersRef = React.useRef<Record<string, ReturnType<typeof setTimeout>>>({})

  const dismiss = React.useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
    const timer = timersRef.current[id]
    if (timer) {
      clearTimeout(timer)
      delete timersRef.current[id]
    }
  }, [])

  const toast = React.useCallback(
    (data: Omit<ToastData, 'id'> & { id?: string }) => {
      const id = data.id ?? Math.random().toString(36).slice(2)
      const t: ToastData = {
        id,
        title: data.title,
        description: data.description,
        variant: data.variant,
        duration: data.duration ?? 4500,
      }
      setToasts((prev) => [...prev, t])
      timersRef.current[id] = setTimeout(() => dismiss(id), t.duration ?? 4500)
      return id
    },
    [dismiss],
  )

  React.useEffect(() => {
    const stored = timersRef.current
    return () => {
      Object.values(stored).forEach(clearTimeout)
    }
  }, [])

  const value = React.useMemo(() => ({ toasts, dismiss, toast }), [toasts, dismiss, toast])
  return <ToastContext.Provider value={value}>{children}</ToastContext.Provider>
}

export function useToast() {
  const ctx = React.useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used within a ToastProvider')
  return ctx
}

/** The toast viewport — render once, typically at the app root. */
export function Toaster({ className }: { className?: string }) {
  const { toasts, dismiss } = useToast()
  return (
    <ToastPrimitive.Provider swipeDirection="right" duration={4500}>
      <ToastPrimitive.Viewport
        className={cn(
          'fixed bottom-0 right-0 z-[var(--tk-z-toast)] flex w-full max-w-sm flex-col gap-2 p-4 outline-none',
          className,
        )}
      />
      {toasts.map((t) => (
        <ToastPrimitive.Root
          key={t.id}
          onOpenChange={(open) => {
            if (!open) dismiss(t.id)
          }}
          open
        >
          <ToastPrimitive.Action asChild altText="Dismiss">
            <button
              type="button"
              aria-label="Dismiss"
              className="absolute right-2 top-2 rounded-[var(--radius-xs)] p-1 text-current opacity-60 transition-opacity hover:opacity-100 focus-visible:outline-none focus-visible:shadow-[0_0_0_3px_var(--tk-focus-ring)]"
            >
              <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" aria-hidden="true">
                <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </ToastPrimitive.Action>
          <div className={cn(toastVariant({ variant: t.variant }), 'pr-8')}>
            <div className="flex flex-col gap-0.5">
              {t.title && (
                <ToastPrimitive.Title className="font-display text-sm font-semibold">
                  {t.title}
                </ToastPrimitive.Title>
              )}
              {t.description && (
                <ToastPrimitive.Description className="text-sm opacity-90">
                  {t.description}
                </ToastPrimitive.Description>
              )}
            </div>
          </div>
        </ToastPrimitive.Root>
      ))}
    </ToastPrimitive.Provider>
  )
}

/** A single toast surface (when used standalone with Radix). */
export const Toast = React.forwardRef<
  React.ElementRef<typeof ToastPrimitive.Root>,
  React.ComponentProps<typeof ToastPrimitive.Root> &
    VariantProps<typeof toastVariant>
>(({ className, variant, ...props }, ref) => (
  <ToastPrimitive.Root ref={ref} className={cn(toastVariant({ variant }), className)} {...props} />
))
Toast.displayName = 'Toast'

export const ToastTitle = React.forwardRef<
  React.ElementRef<typeof ToastPrimitive.Title>,
  React.ComponentProps<typeof ToastPrimitive.Title>
>((props, ref) => <ToastPrimitive.Title ref={ref} {...props} />)
ToastTitle.displayName = 'ToastTitle'

export const ToastDescription = React.forwardRef<
  React.ElementRef<typeof ToastPrimitive.Description>,
  React.ComponentProps<typeof ToastPrimitive.Description>
>((props, ref) => <ToastPrimitive.Description ref={ref} {...props} />)
ToastDescription.displayName = 'ToastDescription'
