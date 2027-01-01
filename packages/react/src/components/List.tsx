import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../utils/cn'

/**
 * List / ListItem — a generic, styled list for navigation, settings, or
 * any vertical stack of rows.
 */

const listVariant = cva('flex flex-col gap-1', {
  variants: {},
})

export interface ListProps extends React.HTMLAttributes<HTMLUListElement> {}

export const List = React.forwardRef<HTMLUListElement, ListProps>(
  ({ className, ...props }, ref) => (
    <ul ref={ref} role="list" className={cn(listVariant(), className)} {...props} />
  ),
)
List.displayName = 'List'

const listItemVariant = cva(
  [
    'flex items-center gap-3 rounded-[var(--radius-md)] px-3 py-2.5 text-sm',
    'transition-colors duration-[var(--duration-fast)]',
  ],
  {
    variants: {
      interactive: {
        true: 'cursor-pointer hover:bg-[color:var(--tk-surface-sunken)]/60',
        false: '',
      },
    },
    defaultVariants: { interactive: false },
  },
)

export interface ListItemProps extends React.LiHTMLAttributes<HTMLLIElement>, VariantProps<typeof listItemVariant> {
  /** Optional leading icon/avatar. */
  leading?: React.ReactNode
  /** Optional trailing action/meta. */
  trailing?: React.ReactNode
}

export const ListItem = React.forwardRef<HTMLLIElement, ListItemProps>(
  ({ className, interactive, leading, trailing, children, ...props }, ref) => (
    <li ref={ref} className={cn(listItemVariant({ interactive }), className)} {...props}>
      {leading && <span className="shrink-0">{leading}</span>}
      <span className="flex-1 truncate text-[color:var(--tk-text-primary)]">{children}</span>
      {trailing && <span className="shrink-0 text-[color:var(--tk-text-secondary)]">{trailing}</span>}
    </li>
  ),
)
ListItem.displayName = 'ListItem'
