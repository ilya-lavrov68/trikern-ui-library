import * as React from 'react'
import * as PopoverPrimitive from '@radix-ui/react-popover'
import { cva } from "class-variance-authority"
import { cn } from '../utils/cn'

/**
 * DatePicker — a date selection calendar built on Radix Popover.
 * Controlled or uncontrolled. Calendar navigates by month with keyboard
 * support on the selected day.
 */

export interface DatePickerProps extends React.ComponentProps<typeof PopoverPrimitive.Root> {
  /** Selected date (ISO string YYYY-MM-DD). */
  value?: string
  /** Uncontrolled initial value. */
  defaultValue?: string
  onChange?: (date: string | undefined) => void
  /** Placeholder when no date is selected. */
  placeholder?: string
  /** Disable specific dates. */
  disabledDates?: (date: Date) => boolean
}

const triggerVariant = cva(
  [
    'flex h-[var(--tk-btn-height-md)] w-full items-center gap-2 rounded-[var(--radius-md)]',
    'border border-[color:var(--tk-border)] bg-[color:var(--tk-surface-raised)] px-3 text-sm',
    'text-[color:var(--tk-text-primary)] transition-colors',
    'focus-visible:outline-none focus-visible:shadow-[0_0_0_3px_var(--tk-focus-ring)]',
    'aria-[expanded=true]:border-[color:var(--tk-primary)]',
  ],
  { variants: {} },
)

const WEEKDAYS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su']
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]

function toDate(value?: string): Date | undefined {
  if (!value) return undefined
  const d = new Date(value + 'T00:00:00')
  return isNaN(d.getTime()) ? undefined : d
}

function isoDate(d: Date): string {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

function sameDay(a: Date, b: Date) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate()
}

export function DatePicker({
  value,
  defaultValue,
  onChange,
  placeholder = 'Pick a date…',
  disabledDates,
  open,
  defaultOpen,
  onOpenChange,
  ...props
}: DatePickerProps) {
  const [internalOpen, setInternalOpen] = React.useState(defaultOpen ?? false)
  const isOpen = open ?? internalOpen
  const setIsOpen = (v: boolean) => {
    if (open === undefined) setInternalOpen(v)
    onOpenChange?.(v)
  }

  const selected = toDate(value ?? defaultValue)
  const [viewMonth, setViewMonth] = React.useState(selected ?? new Date())

  React.useEffect(() => {
    if (selected) setViewMonth(selected)
  }, [selected])

  const today = new Date()
  const year = viewMonth.getFullYear()
  const month = viewMonth.getMonth()

  // first day of month, adjust so the week starts on Monday
  const first = new Date(year, month, 1)
  const startOffset = (first.getDay() + 6) % 7
  const daysInMonth = new Date(year, month + 1, 0).getDate()

  const cells: Array<Date | null> = []
  for (let i = 0; i < startOffset; i++) cells.push(null)
  for (let d = 1; d <= daysInMonth; d++) cells.push(new Date(year, month, d))
  while (cells.length % 7 !== 0) cells.push(null)

  const prevMonth = () => setViewMonth(new Date(year, month - 1, 1))
  const nextMonth = () => setViewMonth(new Date(year, month + 1, 1))

  const display = selected
    ? selected.toLocaleDateString(undefined, { day: '2-digit', month: 'short', year: 'numeric' })
    : undefined

  return (
    <PopoverPrimitive.Root open={isOpen} onOpenChange={setIsOpen} {...props}>
      <PopoverPrimitive.Trigger asChild>
        <button
          type="button"
          role="button"
          aria-label="Open date picker"
          className={cn(triggerVariant(), 'justify-between text-left')}
        >
          <span className={cn(display ? '' : 'text-[color:var(--tk-text-tertiary)]')}>
            {display ?? placeholder}
          </span>
          <svg viewBox="0 0 16 16" className="h-4 w-4 text-[color:var(--tk-text-tertiary)]" fill="none" aria-hidden="true">
            <rect x="2.5" y="3.5" width="11" height="10" rx="2" stroke="currentColor" strokeWidth="1.5" />
            <path d="M2.5 6.5h11M5 2v3M11 2v3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
      </PopoverPrimitive.Trigger>
      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Content
          align="start"
          sideOffset={6}
          className="z-[var(--tk-z-dropdown)] w-64 rounded-[var(--tk-overlay-radius)] bg-[color:var(--tk-overlay-bg)] border border-[color:var(--tk-overlay-border)] shadow-[var(--tk-shadow-lg)] p-3"
        >
          <div className="mb-2 flex items-center justify-between">
            <button type="button" onClick={prevMonth} className="rounded-[var(--radius-sm)] p-1 text-sm text-[color:var(--tk-text-secondary)] hover:bg-[color:var(--tk-surface-sunken)] focus-visible:outline-none focus-visible:shadow-[0_0_0_3px_var(--tk-focus-ring)]" aria-label="Previous month">
              <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" aria-hidden="true"><path d="M10 4L6 8l4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
            <span className="text-sm font-semibold text-[color:var(--tk-text-primary)]">
              {MONTHS[month]} {year}
            </span>
            <button type="button" onClick={nextMonth} className="rounded-[var(--radius-sm)] p-1 text-sm text-[color:var(--tk-text-secondary)] hover:bg-[color:var(--tk-surface-sunken)] focus-visible:outline-none focus-visible:shadow-[0_0_0_3px_var(--tk-focus-ring)]" aria-label="Next month">
              <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" aria-hidden="true"><path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
          </div>
          <div className="grid grid-cols-7 gap-1 text-center">
            {WEEKDAYS.map((d) => (
              <span key={d} className="py-1 text-xs font-semibold text-[color:var(--tk-text-tertiary)]">{d}</span>
            ))}
            {cells.map((date, i) => {
              if (!date) return <span key={i} className="aspect-square" />
              const iso = isoDate(date)
              const isSelected = selected && sameDay(date, selected)
              const isToday = sameDay(date, today)
              const isDisabled = disabledDates?.(date)
              return (
                <button
                  key={i}
                  type="button"
                  disabled={isDisabled}
                  onClick={() => {
                    onChange?.(iso)
                    setIsOpen(false)
                  }}
                  className={cn(
                    'flex aspect-square items-center justify-center rounded-[var(--radius-sm)] text-sm transition-colors',
                    'focus-visible:outline-none focus-visible:shadow-[0_0_0_3px_var(--tk-focus-ring)]',
                    isSelected
                      ? 'bg-[color:var(--tk-primary)] text-[color:var(--tk-primary-text)] font-semibold'
                      : isDisabled
                        ? 'text-[color:var(--tk-text-tertiary)] opacity-40 cursor-not-allowed'
                        : 'text-[color:var(--tk-text-primary)] hover:bg-[color:var(--tk-surface-sunken)]',
                    !isSelected && isToday && 'font-semibold text-[color:var(--tk-primary)]',
                  )}
                >
                  {date.getDate()}
                </button>
              )
            })}
          </div>
        </PopoverPrimitive.Content>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  )
}

