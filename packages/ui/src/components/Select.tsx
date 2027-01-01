import * as React from 'react'
import * as SelectPrimitive from '@radix-ui/react-select'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../utils/cn'

/**
 * Select — native-quality dropdown built on Radix Select, restyled for
 * the Trikern matte-glass character.
 */

const selectTriggerVariants = cva(
  [
    'inline-flex h-[var(--tk-input-height)] w-full items-center justify-between gap-2 rounded-[var(--tk-input-radius)]',
    'border bg-[color:var(--tk-input-bg)] px-4 text-sm text-[color:var(--tk-text-primary)]',
    'transition-[border-color,box-shadow] duration-[var(--duration-fast)] ease-[var(--ease-out)]',
    'focus:outline-none focus:border-[color:var(--tk-input-border-focus)] focus:shadow-[0_0_0_3px_var(--tk-input-ring)]',
    'disabled:cursor-not-allowed disabled:opacity-[0.45]',
    '[&>svg]:pointer-events-none',
  ],
  {
    variants: {
      state: {
        default: 'border-[color:var(--tk-input-border)] hover:border-[color:var(--tk-input-border-hover)]',
        error: 'border-[color:var(--tk-danger)] focus:border-[color:var(--tk-danger)]',
      },
      size: {
        sm: 'h-9 px-3 text-sm',
        md: 'h-[var(--tk-input-height)] px-4',
        lg: 'h-[var(--tk-btn-height-lg)] px-5 text-base',
      },
    },
    defaultVariants: { state: 'default', size: 'md' },
  },
)

export interface SelectProps
  extends Omit<React.ComponentProps<typeof SelectPrimitive.Root>, 'children'> {
  placeholder?: string
  triggerClassName?: string
  state?: VariantProps<typeof selectTriggerVariants>['state']
  size?: VariantProps<typeof selectTriggerVariants>['size']
  'aria-label'?: string
  children: React.ReactNode
}

export function Select({
  placeholder,
  triggerClassName,
  state,
  size,
  children,
  'aria-label': ariaLabel,
  ...props
}: SelectProps) {
  return (
    <SelectPrimitive.Root {...props}>
      <SelectPrimitive.Trigger
        className={cn(selectTriggerVariants({ state, size }), triggerClassName)}
        aria-label={ariaLabel}
      >
        <SelectPrimitive.Value placeholder={placeholder} />
        <SelectPrimitive.Icon
          className="ml-auto h-4 w-4 text-[color:var(--tk-text-tertiary)]"
          aria-hidden
        >
          <svg viewBox="0 0 16 16" fill="none">
            <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </SelectPrimitive.Icon>
      </SelectPrimitive.Trigger>
      <SelectPrimitive.Portal>
        <SelectPrimitive.Content
          className="z-[var(--tk-z-dropdown)] overflow-hidden rounded-[var(--tk-overlay-radius)] bg-[color:var(--tk-overlay-bg)] border border-[color:var(--tk-overlay-border)] shadow-[var(--tk-shadow-lg)]"
          position="popper"
          sideOffset={8}
        >
          <SelectPrimitive.Viewport className="p-1.5">{children}</SelectPrimitive.Viewport>
        </SelectPrimitive.Content>
      </SelectPrimitive.Portal>
    </SelectPrimitive.Root>
  )
}
Select.displayName = 'Select'

export const SelectGroup = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Group>,
  React.ComponentProps<typeof SelectPrimitive.Group>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.Group ref={ref} className={className} {...props} />
))
SelectGroup.displayName = 'SelectGroup'

export const SelectLabel = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Label>,
  React.ComponentProps<typeof SelectPrimitive.Label>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.Label
    ref={ref}
    className={cn('px-2.5 py-1.5 text-xs font-semibold text-[color:var(--tk-text-tertiary)]', className)}
    {...props}
  />
))
SelectLabel.displayName = 'SelectLabel'

export const SelectItem = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Item>,
  React.ComponentProps<typeof SelectPrimitive.Item>
>(({ className, children, ...props }, ref) => (
  <SelectPrimitive.Item
    ref={ref}
    className={cn(
      'relative flex cursor-pointer select-none items-center rounded-[var(--radius-sm)] px-2.5 py-1.5 text-sm text-[color:var(--tk-text-primary)] outline-none',
      'transition-colors duration-[var(--duration-fast)]',
      'focus:bg-[color:var(--tk-primary-soft)] focus:text-[color:var(--tk-primary-soft-text)]',
      'data-[state=checked]:font-medium data-[state=checked]:text-[color:var(--tk-primary)]',
      className,
    )}
    {...props}
  >
    <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
    <SelectPrimitive.ItemIndicator className="ml-auto">
      <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" aria-hidden="true">
        <path d="M3 8.5l3.5 3.5L13 4.5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </SelectPrimitive.ItemIndicator>
  </SelectPrimitive.Item>
))
SelectItem.displayName = 'SelectItem'

export const SelectSeparator = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Separator>,
  React.ComponentProps<typeof SelectPrimitive.Separator>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.Separator
    ref={ref}
    className={cn('-mx-1 my-1 h-px bg-[color:var(--tk-border)]', className)}
    {...props}
  />
))
SelectSeparator.displayName = 'SelectSeparator'

export { selectTriggerVariants }
