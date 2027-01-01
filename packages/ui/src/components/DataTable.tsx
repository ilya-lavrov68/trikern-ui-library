import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../utils/cn'
import { Input } from './Input'

/**
 * DataTable — a sortable, filterable table built without a heavy headless
 * dependency. Provide columns + rows; it handles sorting, filtering, and
 * empty states.
 */

export interface DataTableColumn<T> {
  /** Unique key for the column. */
  key: string
  /** Header label. */
  header: React.ReactNode
  /** Accessor for the cell value. */
  cell: (row: T) => React.ReactNode
  /** Enable sorting for this column. */
  sortable?: boolean
  /** Sort value (defaults to string of cell). */
  sortValue?: (row: T) => string | number
  /** Cell class name. */
  className?: string
  /** Render a custom cell. */
  render?: (row: T) => React.ReactNode
}

export interface DataTableProps<T> extends React.HTMLAttributes<HTMLDivElement> {
  columns: DataTableColumn<T>[]
  data: T[]
  /** Enable the filter input. */
  filterable?: boolean
  /** Filter placeholder. */
  filterPlaceholder?: string
  /** Accessor used to render the row key. */
  getRowKey: (row: T) => string
  /** Compact row density. */
  density?: 'comfortable' | 'compact'
  /** Empty state node when there is no data / no matches. */
  emptyState?: React.ReactNode
}

const tableVariant = cva(
  [
    'w-full overflow-hidden rounded-[var(--tk-card-radius)] border border-[color:var(--tk-card-border)]',
    'bg-[color:var(--tk-card-bg)]',
  ],
  {
    variants: {
      density: {
        comfortable: 'text-sm',
        compact: 'text-[0.8125rem]',
      },
    },
    defaultVariants: { density: 'comfortable' },
  },
)

const sortIcon = (active: boolean) => (
  <svg
    viewBox="0 0 16 16"
    className={cn('h-3.5 w-3.5', active && 'text-[color:var(--tk-primary)]')}
    fill="none"
    aria-hidden="true"
  >
    {active ? (
      <path d="M4 6l4-3 4 3v4l-4 3-4-3V6z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    ) : (
      <path d="M5 6l3-3 3 3M5 10l3 3 3-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    )}
  </svg>
)

export function DataTable<T>({
  className,
  columns,
  data,
  filterable,
  filterPlaceholder = 'Filter…',
  getRowKey,
  density,
  emptyState,
  ...props
}: DataTableProps<T>) {
  const [sortKey, setSortKey] = React.useState<string | null>(null)
  const [sortDir, setSortDir] = React.useState<'asc' | 'desc'>('asc')
  const [query, setQuery] = React.useState('')

  const onSort = (col: DataTableColumn<T>) => {
    if (!col.sortable) return
    if (sortKey === col.key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortKey(col.key)
      setSortDir('asc')
    }
  }

  const filtered = React.useMemo(() => {
    if (!query.trim()) return data
    const q = query.trim().toLowerCase()
    return data.filter((row) =>
      columns.some((c) => {
        const val = c.sortValue ? c.sortValue(row) : String(c.cell(row) ?? '')
        return String(val).toLowerCase().includes(q)
      }),
    )
  }, [data, query, columns])

  const sorted = React.useMemo(() => {
    if (!sortKey) return filtered
    const col = columns.find((c) => c.key === sortKey)
    if (!col) return filtered
    const accessor = col.sortValue ?? ((row: T) => String(col.cell(row) ?? ''))
    return [...filtered].sort((a, b) => {
      const av = accessor(a)
      const bv = accessor(b)
      if (av < bv) return sortDir === 'asc' ? -1 : 1
      if (av > bv) return sortDir === 'asc' ? 1 : -1
      return 0
    })
  }, [filtered, sortKey, sortDir, columns])

  return (
    <div className={cn('flex flex-col gap-3', className)} {...props}>
      {filterable && (
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={filterPlaceholder}
          prefix={
            <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" aria-hidden="true">
              <circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.5" />
              <path d="M10.5 10.5L14 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          }
          aria-label="Filter table"
        />
      )}
      <div className={cn('overflow-x-auto', tableVariant({ density }))}>
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b border-[color:var(--tk-border)] bg-[color:var(--tk-surface-sunken)]/50">
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={cn(
                    'px-4 py-3 text-left font-semibold text-[color:var(--tk-text-secondary)]',
                    col.sortable && 'cursor-pointer select-none hover:text-[color:var(--tk-text-primary)]',
                    col.className,
                  )}
                  onClick={() => onSort(col)}
                  aria-sort={
                    sortKey === col.key
                      ? sortDir === 'asc'
                        ? 'ascending'
                        : 'descending'
                      : undefined
                  }
                >
                  <span className="inline-flex items-center gap-1.5">
                    {col.header}
                    {col.sortable && sortIcon(sortKey === col.key)}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sorted.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="px-4 py-10 text-center text-sm text-[color:var(--tk-text-tertiary)]">
                  {emptyState ?? 'No results.'}
                </td>
              </tr>
            ) : (
              sorted.map((row) => (
                <tr
                  key={getRowKey(row)}
                  className="border-b border-[color:var(--tk-border-subtle)] transition-colors last:border-0 hover:bg-[color:var(--tk-surface-sunken)]/40"
                >
                  {columns.map((col) => (
                    <td key={col.key} className={cn('px-4 py-3 text-[color:var(--tk-text-primary)]', col.className)}>
                      {col.render ? col.render(row) : col.cell(row)}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
