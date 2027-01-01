import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../utils/cn'

/**
 * InputGroup — wraps an Input with leading/trailing adornment slots,
 * keeping the border and focus ring consistent around the whole group.
 */
const inputGroupVariants = cva(
  [
    'inline-flex w-full items-center overflow-hidden rounded-[var(--tk-input-radius)] border',
    'bg-[color:var(--tk-input-bg)] transition-[border-color,box-shadow] duration-[var(--duration-fast)] ease-[var(--ease-out)]',
    'focus-within:border-[color:var(--tk-input-border-focus)] focus-within:shadow-[0_0_0_3px_var(--tk-input-ring)]',
    '[&>input]:w-full [&>input]:bg-transparent [&>input]:outline-none [&>input]:focus-visible:shadow-none',
  ],
  {
    variants: {
      state: {
        default: 'border-[color:var(--tk-input-border)] hover:border-[color:var(--tk-input-border-hover)]',
        error: 'border-[color:var(--tk-danger)] focus-within:border-[color:var(--tk-danger)] focus-within:shadow-[0_0_0_3px_rgb(229_72_77_/_0.3)]',
      },
      size: {
        sm: 'h-9',
        md: 'h-[var(--tk-input-height)]',
        lg: 'h-[var(--tk-btn-height-lg)]',
      },
    },
    defaultVariants: { state: 'default', size: 'md' },
  },
)

export interface InputGroupProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof inputGroupVariants> {
  children: React.ReactNode
}

export const InputGroup = React.forwardRef<HTMLDivElement, InputGroupProps>(
  ({ className, state, size, children, ...props }, ref) => (
    <div ref={ref} className={cn(inputGroupVariants({ state, size }), className)} {...props}>
      {children}
    </div>
  ),
)
InputGroup.displayName = 'InputGroup'

export { inputGroupVariants }

/** A padded slot on either side of the input. */
export function InputGroupAddon({
  position,
  className,
  children,
}: {
  position: 'start' | 'end'
  className?: string
  children: React.ReactNode
}) {
  return (
    <span
      className={cn(
        'flex items-center text-[color:var(--tk-text-tertiary)]',
        position === 'start' ? 'pl-3' : 'pr-3',
        className,
      )}
    >
      {children}
    </span>
  )
}

/**
 * SearchField — an InputGroup with a leading search icon, ready for a
 * search input. Pass the input as children.
 */
export interface SearchFieldProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: VariantProps<typeof inputGroupVariants>['size']
  state?: VariantProps<typeof inputGroupVariants>['state']
  /** Accessible label for the search input. */
  label?: string
}

export const SearchField = React.forwardRef<HTMLDivElement, SearchFieldProps>(
  ({ className, size, state, label, children, ...props }, ref) => (
    <InputGroup
      ref={ref}
      size={size}
      state={state}
      className={className}
      role="search"
      aria-label={label}
      {...props}
    >
      <InputGroupAddon position="start">
        <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" aria-hidden="true">
          <circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M10.5 10.5L14 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </InputGroupAddon>
      {children}
    </InputGroup>
  ),
)
SearchField.displayName = 'SearchField'
