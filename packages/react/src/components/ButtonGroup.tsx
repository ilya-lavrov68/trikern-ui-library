import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../utils/cn'

/**
 * ButtonGroup — clusters buttons with consistent spacing and an optional
 * merged/connected look.
 */
const buttonGroupVariants = cva(
  [
    'inline-flex items-center gap-2',
    '[&>button]:focus-visible:outline-none [&>button]:focus-visible:shadow-[0_0_0_3px_var(--tk-focus-ring)]',
  ],
  {
    variants: {
      orientation: {
        horizontal: 'flex-row',
        vertical: 'flex-col items-stretch',
      },
      /** Connected look: buttons share a single surface. */
      connected: {
        true: '[&>*]:rounded-none [&>*:first-child]:rounded-l-[var(--tk-btn-radius)] [&>*:last-child]:rounded-r-[var(--tk-btn-radius)] [&>*+*]:ml-px',
        false: '',
      },
      size: {
        sm: '',
        md: '',
        lg: '',
      },
    },
    defaultVariants: {
      orientation: 'horizontal',
      connected: false,
    },
  },
)

export interface ButtonGroupProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof buttonGroupVariants> {}

export const ButtonGroup = React.forwardRef<HTMLDivElement, ButtonGroupProps>(
  ({ className, orientation, connected, ...props }, ref) => (
    <div
      ref={ref}
      role="group"
      className={cn(buttonGroupVariants({ orientation, connected }), className)}
      {...props}
    />
  ),
)
ButtonGroup.displayName = 'ButtonGroup'

export { buttonGroupVariants }

/**
 * ToggleGroup — a set of mutually-exclusive toggle buttons.
 * Uses radiogroup semantics for accessibility.
 */
export interface ToggleGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** Allow multiple selections (checkbox semantics) instead of single. */
  multiple?: boolean
  size?: 'sm' | 'md' | 'lg'
}

export const ToggleGroup = React.forwardRef<HTMLDivElement, ToggleGroupProps>(
  (
    { className, value, defaultValue, onValueChange, multiple, size = 'md', children, ...props },
    ref,
  ) => {
    const [internal, setInternal] = React.useState<string[]>(() =>
      defaultValue ? [defaultValue] : [],
    )
    const isControlled = value !== undefined
    const current = isControlled ? (multiple ? (value?.split(',') ?? []) : [value ?? '']) : internal

    const handleToggle = (v: string) => {
      let next: string[]
      if (multiple) {
        next = current.includes(v) ? current.filter((x) => x !== v) : [...current, v]
      } else {
        next = [v]
      }
      if (!isControlled) setInternal(next)
      onValueChange?.(multiple ? next.join(',') : (next[0] ?? ''))
    }

    return (
      <div
        ref={ref}
        role={multiple ? 'group' : 'radiogroup'}
        className={cn(
          'inline-flex items-center gap-1 rounded-[var(--radius-lg)] p-1',
          'bg-[color:var(--tk-surface-sunken)] border border-[color:var(--tk-border)]',
          className,
        )}
        {...props}
      >
        {React.Children.map(children, (child) => {
          if (!React.isValidElement<{ value: string; children: React.ReactNode }>(child))
            return child
          const active = current.includes(child.props.value)
          return (
            <button
              key={child.props.value}
              type="button"
              role={multiple ? 'checkbox' : 'radio'}
              aria-checked={active}
              onClick={() => handleToggle(child.props.value)}
              className={cn(
                'inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-[var(--radius-md)] font-medium transition-colors duration-[var(--duration-fast)] ease-[var(--ease-out)]',
                size === 'sm' && 'px-2.5 py-1 text-xs',
                size === 'md' && 'px-3.5 py-1.5 text-sm',
                size === 'lg' && 'px-5 py-2 text-[0.875rem]',
                active
                  ? 'bg-[color:var(--tk-surface-raised)] text-[color:var(--tk-text-primary)] shadow-[var(--tk-shadow-xs)]'
                  : 'text-[color:var(--tk-text-secondary)] hover:text-[color:var(--tk-text-primary)]',
                'focus-visible:outline-none focus-visible:shadow-[0_0_0_3px_var(--tk-focus-ring)]',
              )}
            >
              {child.props.children}
            </button>
          )
        })}
      </div>
    )
  },
)
ToggleGroup.displayName = 'ToggleGroup'
