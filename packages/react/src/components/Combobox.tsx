import * as React from 'react'
import * as PopoverPrimitive from '@radix-ui/react-popover'
import { cn } from '../utils/cn'

/**
 * Combobox — an input with a dropdown of suggestions that filters as you type.
 * Built on Radix Popover (Anchor for positioning) with full keyboard
 * navigation (↑/↓/Enter/Esc).
 */

export interface ComboboxOption {
  value: string
  label: React.ReactNode
  /** Option is shown but not selectable. */
  disabled?: boolean
}

export interface ComboboxProps extends React.ComponentProps<typeof PopoverPrimitive.Root> {
  options: ComboboxOption[]
  /** Controlled selected value. */
  value?: string
  /** Uncontrolled initial value. */
  defaultValue?: string
  onValueChange?: (value: string) => void
  placeholder?: string
  /** Message shown when there are no matching options. */
  emptyText?: React.ReactNode
}

export function Combobox({
  options,
  value,
  defaultValue = '',
  onValueChange,
  placeholder = 'Select or search…',
  emptyText = 'No matches',
  open,
  defaultOpen,
  onOpenChange,
  ...props
}: ComboboxProps) {
  const [internalOpen, setInternalOpen] = React.useState(defaultOpen ?? false)
  const [query, setQuery] = React.useState('')
  const [activeIndex, setActiveIndex] = React.useState(-1)

  const isOpen = open ?? internalOpen
  const setIsOpen = (v: boolean) => {
    if (open === undefined) setInternalOpen(v)
    onOpenChange?.(v)
  }

  const selected = options.find((o) => o.value === value)
  const inputValue = query || (value != null ? String(selected?.label ?? value) : '')

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return options
    return options.filter((o) => String(o.label).toLowerCase().includes(q))
  }, [options, query])

  const selectOption = (opt: ComboboxOption) => {
    if (opt.disabled) return
    onValueChange?.(opt.value)
    setQuery('')
    setActiveIndex(-1)
    setIsOpen(false)
  }

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setIsOpen(true)
      setActiveIndex((i) => (i + 1) % Math.max(filtered.length, 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveIndex((i) => (i <= 0 ? Math.max(filtered.length - 1, 0) : i - 1))
    } else if (e.key === 'Enter') {
      if (isOpen && activeIndex >= 0 && filtered[activeIndex]) {
        e.preventDefault()
        selectOption(filtered[activeIndex])
      }
    } else if (e.key === 'Escape') {
      setIsOpen(false)
    }
  }

  return (
    <PopoverPrimitive.Root open={isOpen} onOpenChange={setIsOpen} {...props}>
      <PopoverPrimitive.Anchor asChild>
        <input
          role="combobox"
          aria-expanded={isOpen}
          aria-controls="tk-combobox-listbox"
          aria-activedescendant={activeIndex >= 0 ? `tk-combobox-opt-${activeIndex}` : undefined}
          className="flex h-[var(--tk-btn-height-md)] w-full items-center gap-2 rounded-[var(--radius-md)] border border-[color:var(--tk-border)] bg-[color:var(--tk-surface-raised)] px-3 text-sm text-[color:var(--tk-text-primary)] transition-colors focus-visible:outline-none focus-visible:shadow-[0_0_0_3px_var(--tk-focus-ring)] aria-[expanded=true]:border-[color:var(--tk-primary)] bg-transparent"
          placeholder={!inputValue ? placeholder : undefined}
          value={inputValue}
          onChange={(e) => {
            setQuery(e.target.value)
            if (value === undefined) onValueChange?.('')
            setIsOpen(true)
            setActiveIndex(-1)
          }}
          onFocus={() => setIsOpen(true)}
          onClick={() => setIsOpen(true)}
          onKeyDown={onKeyDown}
        />
      </PopoverPrimitive.Anchor>
      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Content
          align="start"
          sideOffset={6}
          className="z-[var(--tk-z-dropdown)] w-full min-w-[var(--tk-btn-height-md)] overflow-hidden rounded-[var(--tk-overlay-radius)] bg-[color:var(--tk-overlay-bg)] border border-[color:var(--tk-overlay-border)] shadow-[var(--tk-shadow-lg)] p-1"
          style={{ maxHeight: 260 }}
          onOpenAutoFocus={(e) => e.preventDefault()}
        >
          {filtered.length === 0 ? (
            <div className="px-3 py-2 text-center text-sm text-[color:var(--tk-text-tertiary)]">
              {emptyText}
            </div>
          ) : (
            <ul id="tk-combobox-listbox" role="listbox" className="flex flex-col">
              {filtered.map((opt, i) => (
                <li
                  key={opt.value}
                  id={`tk-combobox-opt-${i}`}
                  role="option"
                  aria-selected={opt.value === value}
                  aria-disabled={opt.disabled}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => selectOption(opt)}
                  onMouseEnter={() => setActiveIndex(i)}
                  className={cn(
                    'flex cursor-pointer items-center px-3 py-1.5 rounded-[var(--radius-sm)] text-sm text-[color:var(--tk-text-primary)] transition-colors',
                    opt.disabled
                      ? 'cursor-not-allowed opacity-40'
                      : i === activeIndex
                        ? 'bg-[color:var(--tk-primary-soft)] text-[color:var(--tk-primary-soft-text)]'
                        : 'hover:bg-[color:var(--tk-surface-sunken)]/60',
                  )}
                >
                  {opt.label}
                </li>
              ))}
            </ul>
          )}
        </PopoverPrimitive.Content>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  )
}
