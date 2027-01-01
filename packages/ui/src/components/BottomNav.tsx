import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../utils/cn'

/**
 * BottomNav — a mobile-style bottom tab bar. Fixed to the bottom with safe
 * area padding built in.
 */

const bottomNavVariant = cva(
  [
    'fixed inset-x-0 bottom-0 z-[var(--tk-z-sticky)] flex items-stretch justify-around',
    'border-t border-[color:var(--tk-border)]',
    'bg-[color:var(--tk-glass-bg)] backdrop-blur-[var(--blur-glass)]',
    'transition-colors duration-[var(--duration-fast)]',
  ],
  {
    variants: {
      variant: {
        glass: 'tk-glass',
        solid: 'bg-[color:var(--tk-surface-raised)]',
      },
    },
    defaultVariants: { variant: 'glass' },
  },
)

export interface BottomNavProps extends React.HTMLAttributes<HTMLElement>, VariantProps<typeof bottomNavVariant> {}

export const BottomNav = React.forwardRef<HTMLElement, BottomNavProps>(
  ({ className, variant, ...props }, ref) => (
    <nav
      ref={ref}
      aria-label="Primary"
      className={cn(bottomNavVariant({ variant }), 'pb-[env(safe-area-inset-bottom)]', className)}
      {...props}
    />
  ),
)
BottomNav.displayName = 'BottomNav'

export interface BottomNavItemProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean
  icon: React.ReactNode
  label: React.ReactNode
}

export const BottomNavItem = React.forwardRef<HTMLButtonElement, BottomNavItemProps>(
  ({ className, active, icon, label, ...props }, ref) => (
    <button
      ref={ref}
      type="button"
      aria-current={active ? 'page' : undefined}
      className={cn(
        'flex flex-1 flex-col items-center gap-1 py-2.5 text-[0.625rem] font-medium transition-colors',
        active
          ? 'text-[color:var(--tk-primary)]'
          : 'text-[color:var(--tk-text-tertiary)] hover:text-[color:var(--tk-text-secondary)]',
        className,
      )}
      {...props}
    >
      <span className={cn('transition-transform duration-[var(--duration-base)]', active && 'scale-110')}>
        {icon}
      </span>
      <span className="truncate px-1">{label}</span>
    </button>
  ),
)
BottomNavItem.displayName = 'BottomNavItem'

/**
 * SafeArea — wraps content to respect mobile safe-area insets (notch, home
 * indicator). Padding is applied to the given edge(s).
 */
const safeAreaVariant = cva('', {
  variants: {},
})

export interface SafeAreaProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Which edges to pad. Defaults to top + bottom. */
  edges?: Array<'top' | 'bottom' | 'left' | 'right'>
}

const edgePadding: Record<NonNullable<SafeAreaProps['edges']>[number], string> = {
  top: 'pt-[env(safe-area-inset-top)]',
  bottom: 'pb-[env(safe-area-inset-bottom)]',
  left: 'pl-[env(safe-area-inset-left)]',
  right: 'pr-[env(safe-area-inset-right)]',
}

export const SafeArea = React.forwardRef<HTMLDivElement, SafeAreaProps>(
  ({ className, edges = ['top', 'bottom'], ...props }, ref) => (
    <div
      ref={ref}
      className={cn(safeAreaVariant(), edges.map((e) => edgePadding[e]).join(' '), className)}
      {...props}
    />
  ),
)
SafeArea.displayName = 'SafeArea'
