import * as React from 'react'
import { cn } from '../utils/cn'

/**
 * PageHeader — a title/description area with optional actions and metadata.
 */
export interface PageHeaderProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  title: React.ReactNode
  description?: React.ReactNode
  /** Optional actions (buttons) rendered on the right. */
  actions?: React.ReactNode
  /** Optional breadcrumb rendered above the title. */
  breadcrumb?: React.ReactNode
}

export const PageHeader = React.forwardRef<HTMLDivElement, PageHeaderProps>(
  ({ className, title, description, actions, breadcrumb, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between',
        className,
      )}
      {...props}
    >
      <div className="flex flex-col gap-2">
        {breadcrumb}
        <div className="flex flex-col gap-1">
          <h1 className="font-display text-2xl font-semibold tracking-tight text-[color:var(--tk-text-primary)]">
            {title}
          </h1>
          {description && (
            <p className="max-w-2xl text-sm leading-relaxed text-[color:var(--tk-text-secondary)]">
              {description}
            </p>
          )}
        </div>
      </div>
      {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
    </div>
  ),
)
PageHeader.displayName = 'PageHeader'

/**
 * SectionHeader — a smaller heading for sections within a page.
 */
export interface SectionHeaderProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  title: React.ReactNode
  description?: React.ReactNode
  action?: React.ReactNode
}

export const SectionHeader = React.forwardRef<HTMLDivElement, SectionHeaderProps>(
  ({ className, title, description, action, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('flex items-center justify-between gap-3', className)}
      {...props}
    >
      <div className="flex flex-col gap-0.5">
        <h2 className="font-display text-base font-semibold text-[color:var(--tk-text-primary)]">
          {title}
        </h2>
        {description && (
          <p className="text-sm text-[color:var(--tk-text-secondary)]">{description}</p>
        )}
      </div>
      {action}
    </div>
  ),
)
SectionHeader.displayName = 'SectionHeader'

/**
 * Footer — a page footer with brand, links, and copyright.
 */
export interface FooterProps extends React.HTMLAttributes<HTMLElement> {
  links?: React.ReactNode
  copyright?: React.ReactNode
}

export const Footer = React.forwardRef<HTMLElement, FooterProps>(
  ({ className, links, copyright, children, ...props }, ref) => (
    <footer
      ref={ref}
      className={cn(
        'mt-auto border-t border-[color:var(--tk-border)] px-4 py-8 sm:px-6',
        'bg-[color:var(--tk-surface-sunken)]/50',
        className,
      )}
      {...props}
    >
      <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex flex-col gap-2">{children}</div>
        {links && <div className="flex flex-wrap gap-x-8 gap-y-2">{links}</div>}
      </div>
      {copyright && (
        <p className="mt-6 text-xs text-[color:var(--tk-text-tertiary)]">{copyright}</p>
      )}
    </footer>
  ),
)
Footer.displayName = 'Footer'
