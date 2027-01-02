import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../utils/cn'

/**
 * ButtonGroup — clusters buttons with consistent spacing.
 *
 * Two MD3 arrangements:
 *  - `standard`: buttons separated by a gap, each with its own radius.
 *  - `connected`: a single monochrome surface with no gaps; children share
 *    the group radius at the outer ends and are divided by hairline
 *    separators. This matches the reference "group of buttons".
 */
const buttonGroupVariants = cva(
  [
    'inline-flex items-center',
    '[&>button,&>a]:focus-visible:outline-none [&>button,&>a]:focus-visible:shadow-[0_0_0_3px_var(--tk-focus-ring)]',
  ],
  {
    variants: {
      orientation: {
        horizontal: 'flex-row',
        vertical: 'flex-col items-stretch',
      },
      /** Connected look: one shared monochrome surface, no gaps. */
      connected: {
        true: [
          'gap-0 rounded-[var(--tk-btn-radius)]',
          'bg-[color:var(--tk-surface-container-high)]',
          '[&>button,&>a]:rounded-none [&>button:first-child,&>a:first-child]:rounded-l-[var(--tk-btn-radius)]',
          '[&>button:last-child,&>a:last-child]:rounded-r-[var(--tk-btn-radius)]',
          '[&>button+button,&>a+a,&>button+a,&>a+button]:-ml-px',
          '[&>button+button,&>a+a,&>button+a,&>a+button]:border-l border-[color:var(--tk-surface-container-high)]',
        ],
        false: 'gap-2',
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
 * ToggleGroup — a set of mutually-exclusive toggle buttons on a monochrome
 * sunken surface. Active button is raised (MD3 ToggleButton). Radiogroup
 * semantics for accessibility.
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
          'inline-flex items-center gap-1 rounded-[var(--tk-btn-radius)] p-1',
          'bg-[color:var(--tk-surface-container-high)]',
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
                'inline-flex items-center justify-center gap-1.5 whitespace-nowrap font-medium transition-colors duration-[var(--duration-fast)] ease-[var(--ease-emphasized)]',
                size === 'sm' && 'px-2.5 py-1 text-xs',
                size === 'md' && 'px-3.5 py-1.5 text-sm',
                size === 'lg' && 'px-5 py-2 text-[0.875rem]',
                active
                  ? 'rounded-[var(--radius-sm)] bg-[color:var(--tk-surface-raised)] text-[color:var(--tk-text-primary)] shadow-[var(--tk-shadow-xs)]'
                  : 'rounded-[var(--radius-sm)] text-[color:var(--tk-text-secondary)] hover:text-[color:var(--tk-text-primary)]',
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
