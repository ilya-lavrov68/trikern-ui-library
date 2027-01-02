import * as React from 'react'
import * as DialogPrimitive from '@radix-ui/react-dialog'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../utils/cn'

/**
 * Dialog — modal overlay built on Radix Dialog, restyled as a matte-glass
 * surface with a scrim and smooth motion.
 */

const overlayVariant = cva(
  'fixed inset-0 z-[var(--tk-z-modal)] bg-[color:var(--tk-scrim)] backdrop-blur-sm',
  {
    variants: {},
  },
)

const contentVariant = cva(
  [
    'z-[var(--tk-z-modal)] w-full rounded-[var(--tk-overlay-radius)]',
    'bg-[color:var(--tk-overlay-bg)]',
    'shadow-[var(--tk-shadow-xl)]',
    'data-[state=open]:animate-[tk-menu-in_var(--duration-base)_var(--ease-emphasized)]',
    'data-[state=closed]:animate-[tk-menu-out_var(--duration-fast)_var(--ease-in-out)]',
    'focus:outline-none',
  ],
  {
    variants: {
      variant: {
        glass: 'tk-glass',
        // Solid: a tonal surface (no glass tint), per the no-border/monochrome rule.
        solid: 'bg-[color:var(--tk-overlay-bg-solid)]',
      },
      size: {
        sm: 'max-w-sm',
        md: 'max-w-md',
        lg: 'max-w-lg',
        xl: 'max-w-2xl',
      },
    },
    defaultVariants: { variant: 'glass', size: 'md' },
  },
)

export interface DialogProps extends React.ComponentProps<typeof DialogPrimitive.Root> {}

export const Dialog = (props: DialogProps) => <DialogPrimitive.Root {...props} />

export const DialogTrigger = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Trigger>,
  React.ComponentProps<typeof DialogPrimitive.Trigger>
>((props, ref) => <DialogPrimitive.Trigger ref={ref} {...props} />)
DialogTrigger.displayName = DialogPrimitive.Trigger.displayName

export const DialogClose = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Close>,
  React.ComponentProps<typeof DialogPrimitive.Close>
>((props, ref) => <DialogPrimitive.Close ref={ref} {...props} />)
DialogClose.displayName = DialogPrimitive.Close.displayName

export const DialogOverlay = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Overlay>,
  React.ComponentProps<typeof DialogPrimitive.Overlay> &
    VariantProps<typeof overlayVariant>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Overlay ref={ref} className={cn(overlayVariant(), className)} {...props} />
))
DialogOverlay.displayName = DialogPrimitive.Overlay.displayName

export const DialogContent = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Content>,
  React.ComponentProps<typeof DialogPrimitive.Content> &
    VariantProps<typeof contentVariant> & { hideClose?: boolean }
>(({ className, variant, size, hideClose, children, ...props }, ref) => (
  <DialogPrimitive.Portal>
    <DialogOverlay />
    <DialogPrimitive.Content
      ref={ref}
      className={cn(contentVariant({ variant, size }), 'relative p-[var(--tk-card-padding)]', className)}
      {...props}
    >
      {children}
      {!hideClose && (
        <DialogPrimitive.Close
          className="absolute right-4 top-4 rounded-[var(--radius-sm)] p-1 text-[color:var(--tk-text-tertiary)] opacity-60 transition-opacity hover:opacity-100 focus-visible:outline-none focus-visible:shadow-[0_0_0_3px_var(--tk-focus-ring)]"
          aria-label="Close"
        >
          <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" aria-hidden="true">
            <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </DialogPrimitive.Close>
      )}
    </DialogPrimitive.Content>
  </DialogPrimitive.Portal>
))
DialogContent.displayName = DialogPrimitive.Content.displayName

export const DialogHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn('flex flex-col gap-1.5 text-left', className)} {...props} />
))
DialogHeader.displayName = 'DialogHeader'

export const DialogTitle = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h2
    ref={ref}
    className={cn('font-display text-lg font-semibold text-[color:var(--tk-text-primary)]', className)}
    {...props}
  />
))
DialogTitle.displayName = 'DialogTitle'

export const DialogDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p ref={ref} className={cn('text-sm text-[color:var(--tk-text-secondary)]', className)} {...props} />
))
DialogDescription.displayName = 'DialogDescription'

export const DialogFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn('mt-6 flex items-center justify-end gap-2', className)} {...props} />
))
DialogFooter.displayName = 'DialogFooter'
