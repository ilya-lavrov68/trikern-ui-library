import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../utils/cn'

/**
 * Input — single-line text field.
 * Supports optional left/right adornments (icons, buttons).
 */
const inputVariants = cva(
  [
    'w-full rounded-[var(--tk-input-radius)] border bg-[color:var(--tk-input-bg)]',
    'text-[0.9375rem] text-[color:var(--tk-text-primary)] placeholder:text-[color:var(--tk-text-tertiary)]',
    'transition-[border-color,box-shadow,background-color] duration-[var(--duration-fast)] ease-[var(--ease-out)]',
    'focus-visible:outline-none focus-visible:border-[color:var(--tk-input-border-focus)] focus-visible:shadow-[0_0_0_3px_var(--tk-input-ring)]',
    'disabled:cursor-not-allowed disabled:opacity-[0.45]',
  ],
  {
    variants: {
      size: {
        sm: 'h-9 px-3 text-sm',
        md: 'h-[var(--tk-input-height)] px-4',
        lg: 'h-[var(--tk-btn-height-lg)] px-5 text-base',
      },
      state: {
        default: 'border-[color:var(--tk-input-border)] hover:border-[color:var(--tk-input-border-hover)]',
        error: 'border-[color:var(--tk-danger)] focus-visible:border-[color:var(--tk-danger)] focus-visible:shadow-[0_0_0_3px_rgb(229_72_77_/_0.3)]',
        success: 'border-[color:var(--tk-success)]',
      },
    },
    defaultVariants: {
      size: 'md',
      state: 'default',
    },
  },
)

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size' | 'prefix'>,
    VariantProps<typeof inputVariants> {
  /** Element/node rendered before the input (icon, label chip…). */
  prefix?: React.ReactNode
  /** Element/node rendered after the input (icon, button…). */
  suffix?: React.ReactNode
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, size, state, prefix, suffix, ...props }, ref) => {
    const hasAdornment = prefix !== undefined || suffix !== undefined
    if (!hasAdornment) {
      return (
        <input
          ref={ref}
          className={cn(inputVariants({ size, state }), className)}
          {...props}
        />
      )
    }
    return (
      <div
        className={cn(
          'inline-flex w-full items-center overflow-hidden rounded-[var(--tk-input-radius)]',
          'border bg-[color:var(--tk-input-bg)]',
          'transition-[border-color,box-shadow] duration-[var(--duration-fast)] ease-[var(--ease-out)]',
          'focus-within:border-[color:var(--tk-input-border-focus)] focus-within:shadow-[0_0_0_3px_var(--tk-input-ring)]',
          state === 'default'
            ? 'border-[color:var(--tk-input-border)] hover:border-[color:var(--tk-input-border-hover)]'
            : state === 'error'
              ? 'border-[color:var(--tk-danger)] focus-within:border-[color:var(--tk-danger)] focus-within:shadow-[0_0_0_3px_rgb(229_72_77_/_0.3)]'
              : 'border-[color:var(--tk-success)]',
          size === 'sm' && 'h-9',
          size === 'md' && 'h-[var(--tk-input-height)]',
          size === 'lg' && 'h-[var(--tk-btn-height-lg)]',
        )}
      >
        {prefix && (
          <span className="flex items-center pl-3 text-[color:var(--tk-text-tertiary)]">
            {prefix}
          </span>
        )}
        <input
          ref={ref}
          className={cn(
            'w-full bg-transparent text-[color:var(--tk-text-primary)] placeholder:text-[color:var(--tk-text-tertiary)] focus-visible:outline-none focus-visible:shadow-none',
            prefix && 'pl-2',
            suffix && 'pr-2',
            className,
          )}
          {...props}
        />
        {suffix && (
          <span className="flex items-center pr-2 text-[color:var(--tk-text-tertiary)]">
            {suffix}
          </span>
        )}
      </div>
    )
  },
)
Input.displayName = 'Input'

export { inputVariants }

/** Textarea — multi-line text field. */
export interface TextareaProps
  extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, 'size'>,
    Pick<VariantProps<typeof inputVariants>, 'state'> {
  /** Visual height. */
  size?: 'sm' | 'md' | 'lg'
}

const textareaSize: Record<NonNullable<TextareaProps['size']>, string> = {
  sm: 'min-h-20 px-3 py-2 text-sm',
  md: 'min-h-28 px-4 py-3',
  lg: 'min-h-36 px-5 py-4 text-base',
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, state = 'default', size = 'md', ...props }, ref) => (
    <textarea
      ref={ref}
      className={cn(
        'w-full resize-y rounded-[var(--tk-input-radius)] border bg-[color:var(--tk-input-bg)]',
        'text-[color:var(--tk-text-primary)] placeholder:text-[color:var(--tk-text-tertiary)]',
        'transition-[border-color,box-shadow,background-color] duration-[var(--duration-fast)] ease-[var(--ease-out)]',
        'focus-visible:outline-none focus-visible:border-[color:var(--tk-input-border-focus)] focus-visible:shadow-[0_0_0_3px_var(--tk-input-ring)]',
        'disabled:cursor-not-allowed disabled:opacity-[0.45]',
        state === 'default'
          ? 'border-[color:var(--tk-input-border)] hover:border-[color:var(--tk-input-border-hover)]'
          : state === 'error'
            ? 'border-[color:var(--tk-danger)] focus-visible:border-[color:var(--tk-danger)] focus-visible:shadow-[0_0_0_3px_rgb(229_72_77_/_0.3)]'
            : 'border-[color:var(--tk-success)]',
        textareaSize[size],
        className,
      )}
      {...props}
    />
  ),
)
Textarea.displayName = 'Textarea'
