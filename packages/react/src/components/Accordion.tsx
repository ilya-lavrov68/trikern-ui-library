import * as React from 'react'
import * as AccordionPrimitive from '@radix-ui/react-accordion'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../utils/cn'

/**
 * Accordion — collapsible sections built on Radix Accordion, restyled
 * for the Trikern look with generous radii and smooth motion.
 */

const accordionItemVariants = cva(
  [
    'rounded-[var(--radius-lg)] bg-[color:var(--tk-surface-container-high)]',
    'overflow-hidden transition-colors duration-[var(--duration-fast)]',
  ],
  {
    variants: {
      variant: {
        default: 'shadow-[var(--tk-shadow-xs)]',
        sunken: 'bg-[color:var(--tk-surface-container-low)]',
        glass: 'tk-glass',
      },
    },
    defaultVariants: { variant: 'default' },
  },
)

export type AccordionProps = React.ComponentProps<typeof AccordionPrimitive.Root> &
  VariantProps<typeof accordionItemVariants>

export const Accordion = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Root>,
  AccordionProps
>(({ className, variant, ...props }, ref) => (
  <AccordionPrimitive.Root ref={ref} className={className} {...props} />
))
Accordion.displayName = AccordionPrimitive.Root.displayName

export const AccordionItem = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Item>,
  React.ComponentProps<typeof AccordionPrimitive.Item> &
    VariantProps<typeof accordionItemVariants>
>(({ className, variant, ...props }, ref) => (
  <AccordionPrimitive.Item
    ref={ref}
    className={cn(accordionItemVariants({ variant }), className)}
    {...props}
  />
))
AccordionItem.displayName = AccordionPrimitive.Item.displayName

export const AccordionHeader = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Header>,
  React.ComponentProps<typeof AccordionPrimitive.Header>
>(({ className, ...props }, ref) => (
  <AccordionPrimitive.Header
    ref={ref}
    className={cn('flex flex-1 flex-col gap-1 p-[var(--tk-card-padding)]', className)}
    {...props}
  />
))
AccordionHeader.displayName = AccordionPrimitive.Header.displayName

export const AccordionTrigger = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Trigger>,
  React.ComponentProps<typeof AccordionPrimitive.Trigger>
>(({ className, children, ...props }, ref) => (
  <AccordionPrimitive.Trigger
    ref={ref}
    className={cn(
      'flex items-center justify-between gap-3 rounded-[var(--radius-md)] p-1 text-left font-medium text-[color:var(--tk-text-primary)]',
      'transition-colors hover:text-[color:var(--tk-text-primary)]',
      'focus-visible:outline-none focus-visible:shadow-[0_0_0_3px_var(--tk-focus-ring)]',
      className,
    )}
    {...props}
  >
    {children}
    <svg
      viewBox="0 0 16 16"
      className="h-4 w-4 shrink-0 text-[color:var(--tk-text-tertiary)] transition-transform duration-[var(--duration-base)] ease-[var(--ease-out)] data-[state=open]:rotate-180"
      fill="none"
      aria-hidden="true"
    >
      <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </AccordionPrimitive.Trigger>
))
AccordionTrigger.displayName = AccordionPrimitive.Trigger.displayName

export const AccordionContent = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Content>,
  React.ComponentProps<typeof AccordionPrimitive.Content>
>(({ className, children, ...props }, ref) => (
  <AccordionPrimitive.Content
    ref={ref}
    className="overflow-hidden text-sm text-[color:var(--tk-text-secondary)] data-[state=closed]:animate-[tk-accordion-down_var(--duration-base)_var(--ease-out)] data-[state=open]:animate-[tk-accordion-up_var(--duration-base)_var(--ease-out)]"
    {...props}
  >
    <div className={cn('px-[var(--tk-card-padding)] pb-[var(--tk-card-padding)] pt-0', className)}>
      {children}
    </div>
  </AccordionPrimitive.Content>
))
AccordionContent.displayName = AccordionPrimitive.Content.displayName

export { accordionItemVariants }
