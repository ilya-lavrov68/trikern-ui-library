import * as React from 'react'
import * as DialogPrimitive from '@radix-ui/react-dialog'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../utils/cn'

/**
 * CommandPalette — a ⌘K-style command menu (high priority per spec).
 * Keyboard navigable: type to filter, ↑/↓ to move, Enter to run, Esc to close.
 * Built on Radix Dialog for focus management and the scrim.
 */

export interface Command {
  id: string
  label: string
  /** Optional secondary line / group hint. */
  hint?: React.ReactNode
  /** Optional leading icon node. */
  icon?: React.ReactNode
  /** Section heading this command belongs to. */
  group?: string
  /** Run when selected. */
  onSelect?: () => void
  /** Disable this command. */
  disabled?: boolean
}

const paletteVariant = cva(
  [
    'z-[var(--tk-z-modal)] w-full max-w-lg overflow-hidden rounded-[var(--tk-overlay-radius)]',
    'bg-[color:var(--tk-overlay-bg)] border border-[color:var(--tk-overlay-border)] shadow-[var(--tk-shadow-xl)]',
  ],
  {
    variants: {
      variant: {
        glass: 'tk-glass',
        solid: '',
      },
    },
    defaultVariants: { variant: 'glass' },
  },
)

export interface CommandPaletteProps
  extends Omit<React.ComponentProps<typeof DialogPrimitive.Root>, 'onOpenChange'> {
  commands: Command[]
  open: boolean
  onOpenChange: (open: boolean) => void
  /** Placeholder for the search field. */
  placeholder?: string
  /** Accessible label for the palette. */
  label?: string
  variant?: VariantProps<typeof paletteVariant>['variant']
}

export function CommandPalette({
  commands,
  open,
  onOpenChange,
  placeholder = 'Type a command or search…',
  label,
  variant,
  ...props
}: CommandPaletteProps) {
  const [query, setQuery] = React.useState('')
    const [activeIndex, setActiveIndex] = React.useState(0)
    const inputRef = React.useRef<HTMLInputElement>(null)
    const listRef = React.useRef<HTMLDivElement>(null)

    // Filter and group commands by the query.
    const filtered = React.useMemo(() => {
      const q = query.trim().toLowerCase()
      if (!q) return commands
      return commands.filter((c) =>
        (c.label + ' ' + (c.group ?? '')).toLowerCase().includes(q),
      )
    }, [commands, query])

    const grouped = React.useMemo(() => {
      const map = new Map<string, Command[]>()
      for (const c of filtered) {
        const key = c.group ?? 'Commands'
        if (!map.has(key)) map.set(key, [])
        map.get(key)!.push(c)
      }
      return Array.from(map.entries())
    }, [filtered])

    // Reset selection when the query changes.
    React.useEffect(() => {
      setActiveIndex(0)
    }, [query, open])

    // Focus the input when opened.
    React.useEffect(() => {
      if (open) {
        const t = setTimeout(() => inputRef.current?.focus(), 30)
        return () => clearTimeout(t)
      }
    }, [open])

    const runCommand = React.useCallback(
      (c: Command) => {
        if (c.disabled) return
        c.onSelect?.()
        onOpenChange(false)
        setQuery('')
      },
      [onOpenChange],
    )

    const onKeyDown = (e: React.KeyboardEvent) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault()
        setActiveIndex((i) => Math.min(i + 1, filtered.length - 1))
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        setActiveIndex((i) => Math.max(i - 1, 0))
      } else if (e.key === 'Enter') {
        e.preventDefault()
        const cmd = filtered[activeIndex]
        if (cmd) runCommand(cmd)
      }
    }

    return (
      <DialogPrimitive.Root open={open} onOpenChange={onOpenChange} {...props}>
        <DialogPrimitive.Portal>
          <DialogPrimitive.Overlay
            className="fixed inset-0 z-[var(--tk-z-modal)] bg-[color:var(--tk-scrim)] backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out"
          />
          <DialogPrimitive.Content
            aria-label={label ?? 'Command palette'}
            className={cn(
              paletteVariant({ variant }),
              'fixed top-[20%] left-1/2 -translate-x-1/2 p-0',
              'data-[state=open]:animate-[tk-menu-in_var(--duration-base)_var(--ease-out)]',
              'data-[state=closed]:animate-[tk-menu-out_var(--duration-fast)_var(--ease-in-out)]',
            )}
            onKeyDown={onKeyDown}
          >
            {/* Search field */}
            <div className="flex items-center gap-2 border-b border-[color:var(--tk-border)] px-4 py-3">
              <svg viewBox="0 0 16 16" className="h-4 w-4 shrink-0 text-[color:var(--tk-text-tertiary)]" fill="none" aria-hidden="true">
                <circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.5" />
                <path d="M10.5 10.5L14 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={placeholder}
                aria-label={label ?? 'Search commands'}
                className="w-full bg-transparent text-sm text-[color:var(--tk-text-primary)] placeholder:text-[color:var(--tk-text-tertiary)] focus:outline-none"
              />
              <kbd className="rounded-[var(--radius-xs)] border border-[color:var(--tk-border)] bg-[color:var(--tk-surface-sunken)] px-1.5 py-0.5 font-mono text-[0.625rem] text-[color:var(--tk-text-tertiary)]">
                Esc
              </kbd>
            </div>

            {/* Results */}
            <div ref={listRef} className="max-h-[50vh] overflow-y-auto p-2">
              {grouped.length === 0 ? (
                <p className="px-3 py-8 text-center text-sm text-[color:var(--tk-text-tertiary)]">
                  No commands found.
                </p>
              ) : (
                grouped.map(([group, items]) => (
                  <div key={group} className="mb-1">
                    <p className="px-2.5 py-1.5 text-xs font-semibold uppercase tracking-wide text-[color:var(--tk-text-tertiary)]">
                      {group}
                    </p>
                    {items.map((cmd) => {
                      const flatIndex = filtered.indexOf(cmd)
                      const active = flatIndex === activeIndex
                      return (
                        <button
                          key={cmd.id}
                          type="button"
                          disabled={cmd.disabled}
                          onMouseMove={() => setActiveIndex(flatIndex)}
                          onClick={() => runCommand(cmd)}
                          className={cn(
                            'flex w-full items-center gap-2.5 rounded-[var(--radius-md)] px-2.5 py-2 text-left text-sm',
                            'transition-colors duration-[var(--duration-fast)]',
                            active
                              ? 'bg-[color:var(--tk-primary-soft)] text-[color:var(--tk-primary-soft-text)]'
                              : 'text-[color:var(--tk-text-primary)] hover:bg-[color:var(--tk-surface-sunken)]',
                            'focus-visible:outline-none focus-visible:shadow-[0_0_0_3px_var(--tk-focus-ring)]',
                            'disabled:cursor-not-allowed disabled:opacity-[0.45]',
                          )}
                        >
                          {cmd.icon && <span className="shrink-0 opacity-80">{cmd.icon}</span>}
                          <span className="flex-1 truncate">{cmd.label}</span>
                          {cmd.hint && (
                            <span className="shrink-0 text-xs text-[color:var(--tk-text-tertiary)]">
                              {cmd.hint}
                            </span>
                          )}
                        </button>
                      )
                    })}
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between border-t border-[color:var(--tk-border)] px-4 py-2 text-xs text-[color:var(--tk-text-tertiary)]">
              <span className="flex items-center gap-1.5">
                <kbd className="rounded-[var(--radius-xs)] border border-[color:var(--tk-border)] bg-[color:var(--tk-surface-sunken)] px-1.5 py-0.5 font-mono">↑</kbd>
                <kbd className="rounded-[var(--radius-xs)] border border-[color:var(--tk-border)] bg-[color:var(--tk-surface-sunken)] px-1.5 py-0.5 font-mono">↓</kbd>
                to navigate
              </span>
              <span className="flex items-center gap-1.5">
                <kbd className="rounded-[var(--radius-xs)] border border-[color:var(--tk-border)] bg-[color:var(--tk-surface-sunken)] px-1.5 py-0.5 font-mono">↵</kbd>
                to select
              </span>
            </div>
          </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
      </DialogPrimitive.Root>
    )
}
CommandPalette.displayName = 'CommandPalette'
