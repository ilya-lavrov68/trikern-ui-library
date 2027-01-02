import * as React from 'react'
import * as DialogPrimitive from '@radix-ui/react-dialog'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../utils/cn'

/**
 * Sheet — a side drawer that slides in, built on Radix Dialog.
 * Mobile-friendly by default (full-width on small screens).
 */

export type SheetSide = 'top' | 'right' | 'bottom' | 'left'

const sideClasses: Record<SheetSide, string> = {
  top: 'inset-x-0 top-0 h-auto max-h-[80vh] rounded-b-[var(--tk-overlay-radius)] data-[state=open]:animate-[tk-sheet-in-top_var(--duration-base)_var(--ease-out)] data-[state=closed]:animate-[tk-sheet-out-top_var(--duration-fast)_var(--ease-in-out)]',
  right: 'inset-y-0 right-0 h-full w-full max-w-sm rounded-l-[var(--tk-overlay-radius)] data-[state=open]:animate-[tk-sheet-in-right_var(--duration-base)_var(--ease-out)] data-[state=closed]:animate-[tk-sheet-out-right_var(--duration-fast)_var(--ease-in-out)]',
  bottom: 'inset-x-0 bottom-0 h-auto max-h-[80vh] rounded-t-[var(--tk-overlay-radius)] data-[state=open]:animate-[tk-sheet-in-bottom_var(--duration-base)_var(--ease-out)] data-[state=closed]:animate-[tk-sheet-out-bottom_var(--duration-fast)_var(--ease-in-out)]',
  left: 'inset-y-0 left-0 h-full w-full max-w-sm rounded-r-[var(--tk-overlay-radius)] data-[state=open]:animate-[tk-sheet-in-left_var(--duration-base)_var(--ease-out)] data-[state=closed]:animate-[tk-sheet-out-left_var(--duration-fast)_var(--ease-in-out)]',
}

const sheetContentVariant = cva(
  [
    'z-[var(--tk-z-modal)] fixed flex flex-col',
    'bg-[color:var(--tk-overlay-bg)] shadow-[var(--tk-shadow-xl)]',
    'focus:outline-none',
  ],
  {
    variants: {
        variant: {
          glass: 'tk-glass',
          solid: 'bg-[color:var(--tk-overlay-bg-solid)]',
        },
    },
    defaultVariants: { variant: 'glass' },
  },
)

export interface SheetProps extends React.ComponentProps<typeof DialogPrimitive.Root> {}

export const Sheet = (props: SheetProps) => <DialogPrimitive.Root {...props} />

export const SheetTrigger = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Trigger>,
  React.ComponentProps<typeof DialogPrimitive.Trigger>
>((props, ref) => <DialogPrimitive.Trigger ref={ref} {...props} />)
SheetTrigger.displayName = DialogPrimitive.Trigger.displayName

export const SheetClose = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Close>,
  React.ComponentProps<typeof DialogPrimitive.Close>
>((props, ref) => <DialogPrimitive.Close ref={ref} {...props} />)
SheetClose.displayName = DialogPrimitive.Close.displayName

export const SheetOverlay = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Overlay>,
  React.ComponentProps<typeof DialogPrimitive.Overlay>
>((props, ref) => (
  <DialogPrimitive.Overlay
    ref={ref}
    className="fixed inset-0 z-[var(--tk-z-modal)] bg-[color:var(--tk-scrim)] backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:opacity-0 data-[state=open]:opacity-100"
    {...props}
  />
))
SheetOverlay.displayName = DialogPrimitive.Overlay.displayName

export const SheetContent = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Content>,
  React.ComponentProps<typeof DialogPrimitive.Content> &
    VariantProps<typeof sheetContentVariant> & { side?: SheetSide; hideClose?: boolean }
>(({ className, variant, side = 'right', hideClose, children, ...props }, ref) => (
  <DialogPrimitive.Portal>
    <SheetOverlay />
    <DialogPrimitive.Content
      ref={ref}
      className={cn(sheetContentVariant({ variant }), sideClasses[side], 'p-[var(--tk-card-padding)]', className)}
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
SheetContent.displayName = DialogPrimitive.Content.displayName

export const SheetHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn('flex flex-col gap-1.5', className)} {...props} />
))
SheetHeader.displayName = 'SheetHeader'

export const SheetTitle = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h2
    ref={ref}
    className={cn('font-display text-lg font-semibold text-[color:var(--tk-text-primary)]', className)}
    {...props}
  />
))
SheetTitle.displayName = 'SheetTitle'

export const SheetDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p ref={ref} className={cn('text-sm text-[color:var(--tk-text-secondary)]', className)} {...props} />
))
SheetDescription.displayName = 'SheetDescription'
