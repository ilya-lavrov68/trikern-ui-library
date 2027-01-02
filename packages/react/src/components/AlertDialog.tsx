import * as React from 'react'
import * as AlertDialogPrimitive from '@radix-ui/react-alert-dialog'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../utils/cn'
import { Button } from './Button'

/**
 * AlertDialog — a modal that requires an explicit confirmation (destructive
 * or important actions). Built on Radix AlertDialog.
 */

const overlayVariant = cva(
  'fixed inset-0 z-[var(--tk-z-modal)] bg-[color:var(--tk-scrim)] backdrop-blur-sm',
  { variants: {} },
)

const contentVariant = cva(
  [
    'z-[var(--tk-z-modal)] w-full max-w-sm rounded-[var(--tk-overlay-radius)]',
    'bg-[color:var(--tk-overlay-bg)]',
    'shadow-[var(--tk-shadow-xl)] p-[var(--tk-card-padding)]',
    'data-[state=open]:animate-[tk-menu-in_var(--duration-base)_var(--ease-emphasized)]',
    'data-[state=closed]:animate-[tk-menu-out_var(--duration-fast)_var(--ease-in-out)]',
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

export interface AlertDialogProps extends React.ComponentProps<typeof AlertDialogPrimitive.Root> {}

export const AlertDialog = (props: AlertDialogProps) => <AlertDialogPrimitive.Root {...props} />

export const AlertDialogTrigger = React.forwardRef<
  React.ElementRef<typeof AlertDialogPrimitive.Trigger>,
  React.ComponentProps<typeof AlertDialogPrimitive.Trigger>
>((props, ref) => <AlertDialogPrimitive.Trigger ref={ref} {...props} />)
AlertDialogTrigger.displayName = AlertDialogPrimitive.Trigger.displayName

export const AlertDialogOverlay = React.forwardRef<
  React.ElementRef<typeof AlertDialogPrimitive.Overlay>,
  React.ComponentProps<typeof AlertDialogPrimitive.Overlay> & VariantProps<typeof overlayVariant>
>(({ className, ...props }, ref) => (
  <AlertDialogPrimitive.Overlay ref={ref} className={cn(overlayVariant(), className)} {...props} />
))
AlertDialogOverlay.displayName = AlertDialogPrimitive.Overlay.displayName

export const AlertDialogContent = React.forwardRef<
  React.ElementRef<typeof AlertDialogPrimitive.Content>,
  React.ComponentProps<typeof AlertDialogPrimitive.Content> &
    VariantProps<typeof contentVariant>
>(({ className, variant, children, ...props }, ref) => (
  <AlertDialogPrimitive.Portal>
    <AlertDialogOverlay />
    <AlertDialogPrimitive.Content
      ref={ref}
      className={cn(contentVariant({ variant }), className)}
      {...props}
    >
      {children}
    </AlertDialogPrimitive.Content>
  </AlertDialogPrimitive.Portal>
))
AlertDialogContent.displayName = AlertDialogPrimitive.Content.displayName

export const AlertDialogHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn('flex flex-col gap-1.5 text-left', className)} {...props} />
))
AlertDialogHeader.displayName = 'AlertDialogHeader'

export const AlertDialogTitle = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h2
    ref={ref}
    className={cn('font-display text-lg font-semibold text-[color:var(--tk-text-primary)]', className)}
    {...props}
  />
))
AlertDialogTitle.displayName = 'AlertDialogTitle'

export const AlertDialogDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p ref={ref} className={cn('text-sm text-[color:var(--tk-text-secondary)]', className)} {...props} />
))
AlertDialogDescription.displayName = 'AlertDialogDescription'

export const AlertDialogFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn('mt-6 flex items-center justify-end gap-2', className)} {...props} />
))
AlertDialogFooter.displayName = 'AlertDialogFooter'

export const AlertDialogAction = React.forwardRef<
  React.ElementRef<typeof AlertDialogPrimitive.Action>,
  React.ComponentProps<typeof AlertDialogPrimitive.Action> & { destructive?: boolean }
>(({ className, destructive, children, ...props }, ref) => (
  <AlertDialogPrimitive.Action ref={ref} {...props}>
    <Button
      variant={destructive ? 'destructive' : 'primary'}
      className={cn(className)}
    >
      {children}
    </Button>
  </AlertDialogPrimitive.Action>
))
AlertDialogAction.displayName = 'AlertDialogAction'

export const AlertDialogCancel = React.forwardRef<
  React.ElementRef<typeof AlertDialogPrimitive.Cancel>,
  React.ComponentProps<typeof AlertDialogPrimitive.Cancel>
>(({ className, children, ...props }, ref) => (
  <AlertDialogPrimitive.Cancel ref={ref} {...props}>
    <Button variant="ghost" className={cn(className)}>
      {children}
    </Button>
  </AlertDialogPrimitive.Cancel>
))
AlertDialogCancel.displayName = 'AlertDialogCancel'
