import * as React from 'react'
import { cn } from '../utils/cn'

/**
 * Breadcrumb — navigation showing the path to the current page.
 */
export interface BreadcrumbProps extends React.HTMLAttributes<HTMLElement> {
  items: Array<{ label: React.ReactNode; href?: string; onClick?: () => void }>
  /** Separator shown between items. Defaults to a chevron. */
  separator?: React.ReactNode
}

export const Breadcrumb = React.forwardRef<HTMLElement, BreadcrumbProps>(
  ({ className, items, separator, ...props }, ref) => (
    <nav
      ref={ref}
      aria-label="Breadcrumb"
      className={cn('flex flex-wrap items-center gap-1', className)}
      {...props}
    >
      {items.map((item, i) => {
        const isLast = i === items.length - 1
        const content = (
          <>
            {item.href && !isLast ? (
              <a
                href={item.href}
                onClick={item.onClick}
                className="rounded-[var(--radius-xs)] px-1.5 py-1 text-sm text-[color:var(--tk-text-secondary)] transition-colors hover:text-[color:var(--tk-text-primary)] focus-visible:outline-none focus-visible:shadow-[0_0_0_3px_var(--tk-focus-ring)]"
              >
                {item.label}
              </a>
            ) : (
              <span
                aria-current={isLast ? 'page' : undefined}
                className="rounded-[var(--radius-xs)] px-1.5 py-1 text-sm font-medium text-[color:var(--tk-text-primary)]"
              >
                {item.label}
              </span>
            )}
            {!isLast && (
              <span aria-hidden className="flex items-center text-[color:var(--tk-text-tertiary)]">
                {separator ?? (
                  <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none">
                    <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </span>
            )}
          </>
        )
        return <React.Fragment key={i}>{content}</React.Fragment>
      })}
    </nav>
  ),
)
Breadcrumb.displayName = 'Breadcrumb'

/**
 * Pagination — page navigation with prev/next and numbered pages.
 */
export interface PaginationProps extends React.HTMLAttributes<HTMLElement> {
  page: number
  totalPages: number
  onPageChange: (page: number) => void
  /** Number of page numbers to show around the current page. */
  siblingCount?: number
}

export const Pagination = React.forwardRef<HTMLElement, PaginationProps>(
  (
    { className, page, totalPages, onPageChange, siblingCount = 1, ...props },
    ref,
  ) => {
    const pages = getPageRange(page, totalPages, siblingCount)

    const btn =
      'inline-flex h-9 min-w-9 items-center justify-center rounded-[var(--radius-md)] px-2 text-sm font-medium transition-colors duration-[var(--duration-fast)] ease-[var(--ease-out)] focus-visible:outline-none focus-visible:shadow-[0_0_0_3px_var(--tk-focus-ring)]'
    const active =
      'bg-[color:var(--tk-primary)] text-[color:var(--tk-primary-text)]'
    const inactive =
      'border border-[color:var(--tk-border)] text-[color:var(--tk-text-secondary)] hover:border-[color:var(--tk-border-strong)] hover:text-[color:var(--tk-text-primary)]'
    const disabled =
      'border border-[color:var(--tk-border)] text-[color:var(--tk-text-tertiary)] cursor-not-allowed'

    return (
      <nav
        ref={ref}
        aria-label="Pagination"
        className={cn('inline-flex items-center gap-1', className)}
        {...props}
      >
        <button
          type="button"
          aria-label="Previous page"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
          className={cn(btn, page <= 1 ? disabled : inactive)}
        >
          <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" aria-hidden="true">
            <path d="M10 4l-4 4 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        {pages.map((p, i) =>
          p === 'ellipsis' ? (
            <span
              key={`e-${i}`}
              aria-hidden
              className="inline-flex h-9 w-9 items-center justify-center text-[color:var(--tk-text-tertiary)]"
            >
              …
            </span>
          ) : (
            <button
              key={p}
              type="button"
              aria-current={p === page ? 'page' : undefined}
              onClick={() => onPageChange(p)}
              className={cn(btn, p === page ? active : inactive)}
            >
              {p}
            </button>
          ),
        )}

        <button
          type="button"
          aria-label="Next page"
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
          className={cn(btn, page >= totalPages ? disabled : inactive)}
        >
          <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" aria-hidden="true">
            <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </nav>
    )
  },
)
Pagination.displayName = 'Pagination'

function getPageRange(
  current: number,
  total: number,
  siblingCount: number,
): Array<number | 'ellipsis'> {
  const totalNumbers = siblingCount * 2 + 5 // first, last, current, 2 ellipsis
  if (total <= totalNumbers) {
    return Array.from({ length: total }, (_, i) => i + 1)
  }
  const leftSibling = Math.max(current - siblingCount, 1)
  const rightSibling = Math.min(current + siblingCount, total)
  const showLeftEllipsis = leftSibling > 2
  const showRightEllipsis = rightSibling < total - 1
  const range: Array<number | 'ellipsis'> = [1]
  if (showLeftEllipsis) range.push('ellipsis')
  for (let p = leftSibling; p <= rightSibling; p++) {
    if (p !== 1 && p !== total) range.push(p)
  }
  if (showRightEllipsis) range.push('ellipsis')
  range.push(total)
  return range
}
