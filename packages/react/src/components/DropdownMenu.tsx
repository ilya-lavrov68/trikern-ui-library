import * as React from 'react'
import * as MenuPrimitive from '@radix-ui/react-menu'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../utils/cn'

/**
 * DropdownMenu — a menu that opens from a trigger, built on Radix Menu (v2).
 * The trigger is wrapped in a positioning Anchor; the menu opens on click.
 * Fully restyled as a matte-glass surface with Trikern motion tokens.
 */

const menuContentVariants = cva(
  [
    'z-[var(--tk-z-dropdown)] min-w-[10rem] overflow-hidden rounded-[var(--tk-overlay-radius)]',
    'bg-[color:var(--tk-overlay-bg)] border border-[color:var(--tk-overlay-border)]',
    'shadow-[var(--tk-shadow-lg)]',
    'data-[state=open]:animate-[tk-menu-in_var(--duration-base)_var(--ease-out)]',
    'data-[state=closed]:animate-[tk-menu-out_var(--duration-fast)_var(--ease-in-out)]',
  ],
  {
    variants: {
      variant: {
        glass: 'tk-glass',
        solid: '',
      },
    },
    defaultVariants: { variant: 'glass' },
  },
)

export interface DropdownMenuProps
  extends Omit<React.ComponentProps<typeof MenuPrimitive.Root>, 'children'> {
  /** Trigger element (button or button-like element). */
  trigger: React.ReactElement<React.HTMLAttributes<HTMLElement>>
  contentProps?: React.ComponentProps<typeof MenuPrimitive.Content>
  variant?: VariantProps<typeof menuContentVariants>['variant']
  children: React.ReactNode
}

export function DropdownMenu({
  trigger,
  contentProps,
  variant,
  children,
  open,
  onOpenChange,
  ...props
}: DropdownMenuProps) {
  const [internalOpen, setInternalOpen] = React.useState(false)
  const isControlled = open !== undefined || onOpenChange !== undefined
  const currentOpen = isControlled ? open ?? false : internalOpen

  const setOpen = React.useCallback(
    (next: boolean) => {
      if (!isControlled) setInternalOpen(next)
      onOpenChange?.(next)
    },
    [isControlled, onOpenChange],
  )

  const triggerElement = React.cloneElement(trigger, {
    onClick: (e: React.MouseEvent<HTMLElement>) => {
      trigger.props.onClick?.(e)
      setOpen(!currentOpen)
    },
  })

  return (
    <MenuPrimitive.Root
      open={currentOpen}
      onOpenChange={setOpen}
      {...props}
    >
      <MenuPrimitive.Anchor className="inline-flex">{triggerElement}</MenuPrimitive.Anchor>
      <MenuPrimitive.Portal>
        <MenuPrimitive.Content
          {...contentProps}
          className={cn(menuContentVariants({ variant }), contentProps?.className)}
          sideOffset={8}
          loop
        >
          {children}
        </MenuPrimitive.Content>
      </MenuPrimitive.Portal>
    </MenuPrimitive.Root>
  )
}

export const DropdownMenuGroup = React.forwardRef<
  React.ElementRef<typeof MenuPrimitive.Group>,
  React.ComponentProps<typeof MenuPrimitive.Group>
>(({ className, ...props }, ref) => (
  <MenuPrimitive.Group ref={ref} className={cn('flex flex-col gap-0.5 p-1.5', className)} {...props} />
))
DropdownMenuGroup.displayName = 'DropdownMenuGroup'

export const DropdownMenuItem = React.forwardRef<
  React.ElementRef<typeof MenuPrimitive.Item>,
  React.ComponentProps<typeof MenuPrimitive.Item> & { inset?: boolean }
>(({ className, inset, ...props }, ref) => (
  <MenuPrimitive.Item
    ref={ref}
    className={cn(
      'relative flex cursor-pointer select-none items-center gap-2 rounded-[var(--radius-sm)] px-2.5 py-1.5 text-sm text-[color:var(--tk-text-primary)]',
      'transition-colors duration-[var(--duration-fast)] ease-[var(--ease-out)]',
      'focus:bg-[color:var(--tk-primary-soft)] focus:text-[color:var(--tk-primary-soft-text)]',
      'data-[disabled]:pointer-events-none data-[disabled]:opacity-[0.45]',
      inset && 'pl-8',
      className,
    )}
    {...props}
  />
))
DropdownMenuItem.displayName = 'DropdownMenuItem'

export const DropdownMenuLabel = React.forwardRef<
  React.ElementRef<typeof MenuPrimitive.Label>,
  React.ComponentProps<typeof MenuPrimitive.Label>
>(({ className, ...props }, ref) => (
  <MenuPrimitive.Label
    ref={ref}
    className={cn('px-2.5 py-1.5 text-xs font-semibold text-[color:var(--tk-text-tertiary)]', className)}
    {...props}
  />
))
DropdownMenuLabel.displayName = 'DropdownMenuLabel'

export const DropdownMenuSeparator = React.forwardRef<
  React.ElementRef<typeof MenuPrimitive.Separator>,
  React.ComponentProps<typeof MenuPrimitive.Separator>
>(({ className, ...props }, ref) => (
  <MenuPrimitive.Separator
    ref={ref}
    className={cn('-mx-1.5 my-1 h-px bg-[color:var(--tk-border)]', className)}
    {...props}
  />
))
DropdownMenuSeparator.displayName = 'DropdownMenuSeparator'

export { menuContentVariants }
