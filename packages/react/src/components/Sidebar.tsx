import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../utils/cn'
import { Logo } from './Logo'

/**
 * Sidebar — a collapsible matte-glass navigation rail.
 * Designed for app shells: brand, nav groups, and a footer area.
 */

const sidebarVariant = cva(
  [
    'flex h-full flex-col gap-2 border-r border-[color:var(--tk-border)]',
    'bg-[color:var(--tk-glass-bg)] backdrop-blur-[var(--blur-glass)]',
    'transition-[width] duration-[var(--duration-base)] ease-[var(--ease-out)]',
  ],
  {
    variants: {
      /** Expanded or collapsed (icon-rail). */
      collapsed: {
        true: 'w-16',
        false: 'w-64',
      },
    },
    defaultVariants: { collapsed: false },
  },
)

export interface SidebarProps
  extends React.HTMLAttributes<HTMLElement>,
    VariantProps<typeof sidebarVariant> {}

export const Sidebar = React.forwardRef<HTMLElement, SidebarProps>(
  ({ className, collapsed, ...props }, ref) => (
    <aside
      ref={ref}
      data-collapsed={collapsed}
      className={cn(sidebarVariant({ collapsed }), 'tk-glass', className)}
      {...props}
    />
  ),
)
Sidebar.displayName = 'Sidebar'

export { sidebarVariant }

export interface SidebarSectionProps extends React.HTMLAttributes<HTMLDivElement> {
  label?: React.ReactNode
}

export const SidebarSection = React.forwardRef<HTMLDivElement, SidebarSectionProps>(
  ({ className, label, children, ...props }, ref) => (
    <nav ref={ref} className={cn('flex flex-col gap-1', className)} {...props}>
      {label && (
        <p className="px-3 pb-1 text-[0.6875rem] font-semibold uppercase tracking-wide text-[color:var(--tk-text-tertiary)]">
          {label}
        </p>
      )}
      {children}
    </nav>
  ),
)
SidebarSection.displayName = 'SidebarSection'

const navItemVariant = cva(
  [
    'group flex items-center gap-3 rounded-[var(--radius-md)] px-3 py-2 text-sm font-medium',
    'text-[color:var(--tk-text-secondary)] transition-colors duration-[var(--duration-fast)] ease-[var(--ease-out)]',
    'hover:bg-[color:var(--tk-primary-soft)] hover:text-[color:var(--tk-primary-soft-text)]',
    'focus-visible:outline-none focus-visible:shadow-[0_0_0_3px_var(--tk-focus-ring)]',
  ],
  {
    variants: {
      active: {
        true: 'bg-[color:var(--tk-primary-soft)] text-[color:var(--tk-primary-soft-text)]',
        false: '',
      },
    },
    defaultVariants: { active: false },
  },
)

export interface SidebarNavItemProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  active?: boolean
  icon?: React.ReactNode
  collapsed?: boolean
}

export const SidebarNavItem = React.forwardRef<HTMLAnchorElement, SidebarNavItemProps>(
  ({ className, active, icon, collapsed, children, ...props }, ref) => (
    <a
      ref={ref}
      className={cn(navItemVariant({ active }), collapsed && 'justify-center px-0', className)}
      {...props}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      {!collapsed && <span className="truncate">{children}</span>}
    </a>
  ),
)
SidebarNavItem.displayName = 'SidebarNavItem'

export const SidebarBrand = ({ collapsed }: { collapsed?: boolean }) => (
  <div className="flex h-16 items-center px-4">
    <Logo variant={collapsed ? 'mark' : 'lockup'} />
  </div>
)

export const SidebarFooter = ({ children }: { children: React.ReactNode }) => (
  <div className="mt-auto border-t border-[color:var(--tk-border)] p-3">{children}</div>
)
