import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../utils/cn'
import { Logo } from './Logo'

/**
 * Navbar / Topbar — a sticky app header with brand, nav, and actions.
 */
const navbarVariant = cva(
  [
    'sticky top-0 z-[var(--tk-z-sticky)] flex h-16 items-center gap-4',
    'border-b border-[color:var(--tk-border)]',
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

export interface NavbarProps
  extends React.HTMLAttributes<HTMLElement>,
    VariantProps<typeof navbarVariant> {}

export const Navbar = React.forwardRef<HTMLElement, NavbarProps>(
  ({ className, variant, ...props }, ref) => (
    <header ref={ref} className={cn(navbarVariant({ variant }), 'px-4 sm:px-6', className)} {...props} />
  ),
)
Navbar.displayName = 'Navbar'

export { navbarVariant }

export const NavbarBrand = ({ collapsed }: { collapsed?: boolean }) => (
  <div className="flex items-center gap-2">
    <Logo variant={collapsed ? 'mark' : 'lockup'} />
  </div>
)

export const NavbarNav = React.forwardRef<
  HTMLElement,
  React.HTMLAttributes<HTMLElement>
>(({ className, children, ...props }, ref) => (
  <nav ref={ref} className={cn('hidden items-center gap-1 md:flex', className)} {...props}>
    {children}
  </nav>
))
NavbarNav.displayName = 'NavbarNav'

const navLinkVariant = cva(
  [
    'rounded-[var(--radius-md)] px-3 py-1.5 text-sm font-medium text-[color:var(--tk-text-secondary)]',
    'transition-colors duration-[var(--duration-fast)] hover:text-[color:var(--tk-text-primary)]',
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

export interface NavbarLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  active?: boolean
}

export const NavbarLink = React.forwardRef<HTMLAnchorElement, NavbarLinkProps>(
  ({ className, active, ...props }, ref) => (
    <a ref={ref} className={cn(navLinkVariant({ active }), className)} {...props} />
  ),
)
NavbarLink.displayName = 'NavbarLink'

export const NavbarActions = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn('ml-auto flex items-center gap-2', className)} {...props} />
))
NavbarActions.displayName = 'NavbarActions'
