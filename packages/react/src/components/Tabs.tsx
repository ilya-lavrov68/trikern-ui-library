import * as React from 'react'
import * as TabsPrimitive from '@radix-ui/react-tabs'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../utils/cn'

/**
 * Tabs — accessible tabbed panels built on Radix Tabs, fully restyled
 * for the Trikern matte-glass character.
 */
const tabsListVariants = cva(
  [
    'inline-flex items-center gap-0.5 rounded-[var(--radius-lg)] p-1',
    'bg-[color:var(--tk-surface-sunken)] border border-[color:var(--tk-border)]',
  ],
  {
    variants: {
      variant: {
        pill: '',
        line: 'bg-transparent border-transparent p-0 gap-1',
      },
    },
    defaultVariants: { variant: 'pill' },
  },
)

export interface TabsProps extends React.ComponentProps<typeof TabsPrimitive.Root> {
  variant?: VariantProps<typeof tabsListVariants>['variant']
}

export const Tabs = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Root>,
  TabsProps
>(({ className, variant, ...props }, ref) => (
  <TabsPrimitive.Root ref={ref} className={className} {...props} />
))
Tabs.displayName = TabsPrimitive.Root.displayName

export const TabsList = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.List>,
  React.ComponentProps<typeof TabsPrimitive.List> & VariantProps<typeof tabsListVariants>
>(({ className, variant, ...props }, ref) => (
  <TabsPrimitive.List ref={ref} className={cn(tabsListVariants({ variant }), className)} {...props} />
))
TabsList.displayName = TabsPrimitive.List.displayName

export const TabsTrigger = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Trigger>,
  React.ComponentProps<typeof TabsPrimitive.Trigger>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Trigger
    ref={ref}
    className={cn(
      'inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-[var(--radius-md)] px-3.5 py-1.5 text-sm font-medium',
      'transition-[color,background-color,box-shadow] duration-[var(--duration-fast)] ease-[var(--ease-out)]',
      'focus-visible:outline-none focus-visible:shadow-[0_0_0_3px_var(--tk-focus-ring)]',
      'data-[state=active]:bg-[color:var(--tk-surface-raised)] data-[state=active]:text-[color:var(--tk-text-primary)] data-[state=active]:shadow-[var(--tk-shadow-sm)]',
      'data-[state=inactive]:text-[color:var(--tk-text-secondary)] hover:text-[color:var(--tk-text-primary)]',
      className,
    )}
    {...props}
  />
))
TabsTrigger.displayName = TabsPrimitive.Trigger.displayName

export const TabsContent = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Content>,
  React.ComponentProps<typeof TabsPrimitive.Content>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Content
    ref={ref}
    className={cn(
      'mt-4 focus-visible:outline-none focus-visible:shadow-[0_0_0_3px_var(--tk-focus-ring)] rounded-[var(--radius-md)]',
      className,
    )}
    {...props}
  />
))
TabsContent.displayName = TabsPrimitive.Content.displayName
