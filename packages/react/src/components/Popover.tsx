import * as React from 'react'
import * as PopoverPrimitive from '@radix-ui/react-popover'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../utils/cn'

/**
 * Popover — floating content anchored to a trigger, built on Radix Popover.
 * Useful for settings panels, tooltips-with-content, and custom menus.
 */

const contentVariant = cva(
  [
    'z-[var(--tk-z-dropdown)] w-56 rounded-[var(--tk-overlay-radius)]',
    'bg-[color:var(--tk-overlay-bg)]',
    'shadow-[var(--tk-shadow-lg)] p-1',
    'data-[state=open]:animate-[tk-menu-in_var(--duration-fast)_var(--ease-out)]',
    'data-[state=closed]:animate-[tk-menu-out_var(--duration-fast)_var(--ease-in-out)]',
    'focus:outline-none',
  ],
  {
    variants: {
      variant: {
        glass: 'tk-glass',
        // Solid: tonal raised surface (no glass tint).
        solid: 'bg-[color:var(--tk-surface-raised)]',
      },
    },
    defaultVariants: { variant: 'glass' },
  },
)

export interface PopoverProps extends React.ComponentProps<typeof PopoverPrimitive.Root> {}

export const Popover = (props: PopoverProps) => <PopoverPrimitive.Root {...props} />

export const PopoverTrigger = React.forwardRef<
  React.ElementRef<typeof PopoverPrimitive.Trigger>,
  React.ComponentProps<typeof PopoverPrimitive.Trigger>
>((props, ref) => <PopoverPrimitive.Trigger ref={ref} {...props} />)
PopoverTrigger.displayName = PopoverPrimitive.Trigger.displayName

export const PopoverAnchor = React.forwardRef<
  React.ElementRef<typeof PopoverPrimitive.Anchor>,
  React.ComponentProps<typeof PopoverPrimitive.Anchor>
>((props, ref) => <PopoverPrimitive.Anchor ref={ref} {...props} />)
PopoverAnchor.displayName = PopoverPrimitive.Anchor.displayName

export const PopoverClose = React.forwardRef<
  React.ElementRef<typeof PopoverPrimitive.Close>,
  React.ComponentProps<typeof PopoverPrimitive.Close>
>((props, ref) => <PopoverPrimitive.Close ref={ref} {...props} />)
PopoverClose.displayName = PopoverPrimitive.Close.displayName

export const PopoverContent = React.forwardRef<
  React.ElementRef<typeof PopoverPrimitive.Content>,
  React.ComponentProps<typeof PopoverPrimitive.Content> &
    VariantProps<typeof contentVariant> & { hideArrow?: boolean }
>(({ className, variant, hideArrow, align, sideOffset = 6, children, ...props }, ref) => (
  <PopoverPrimitive.Portal>
    <PopoverPrimitive.Content
      ref={ref}
      align={align}
      sideOffset={sideOffset}
      className={cn(contentVariant({ variant }), className)}
      {...props}
    >
      {!hideArrow && <PopoverArrow className="-translate-y-[calc(50%_-_6px)] rotate-45" />}
      {children}
    </PopoverPrimitive.Content>
  </PopoverPrimitive.Portal>
))
PopoverContent.displayName = PopoverPrimitive.Content.displayName

export const PopoverArrow = React.forwardRef<
  React.ElementRef<typeof PopoverPrimitive.Arrow>,
  React.ComponentProps<typeof PopoverPrimitive.Arrow>
>(({ className, ...props }, ref) => (
  <PopoverPrimitive.Arrow
    ref={ref}
    className={cn('tk-popover-arrow', className)}
    {...props}
  />
))
PopoverArrow.displayName = PopoverPrimitive.Arrow.displayName

export const PopoverTitle = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn('px-2 py-1.5 text-xs font-semibold text-[color:var(--tk-text-tertiary)]', className)}
    {...props}
  />
))
PopoverTitle.displayName = 'PopoverTitle'

export const PopoverDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p ref={ref} className={cn('px-2 pb-1.5 text-xs text-[color:var(--tk-text-secondary)]', className)} {...props} />
))
PopoverDescription.displayName = 'PopoverDescription'
