import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../utils/cn'

/**
 * Label — form field label. Associates with its control via htmlFor,
 * or via the control's id/aria-labelledby.
 */
const labelVariants = cva(
  [
    'block text-[0.8125rem] font-medium leading-none text-[color:var(--tk-text-secondary)]',
    'transition-colors duration-[var(--duration-fast)]',
  ],
  {
    variants: {
      tone: {
        default: 'text-[color:var(--tk-text-secondary)]',
        error: 'text-[color:var(--tk-danger)]',
      },
    },
    defaultVariants: { tone: 'default' },
  },
)

export interface LabelProps
  extends React.LabelHTMLAttributes<HTMLLabelElement>,
    VariantProps<typeof labelVariants> {
  /** Show a required asterisk after the label. */
  required?: boolean
}

export const Label = React.forwardRef<HTMLLabelElement, LabelProps>(
  ({ className, tone, required, ...props }, ref) => (
    <label
      ref={ref}
      className={cn(
        labelVariants({ tone }),
        required && 'after:ml-0.5 after:text-[color:var(--tk-danger)] after:content-["*"]',
        className,
      )}
      {...props}
    />
  ),
)
Label.displayName = 'Label'

export { labelVariants }

/** Helper text below a field — instructions or supporting copy. */
export function HelperText({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={cn('mt-1.5 text-xs leading-snug text-[color:var(--tk-text-tertiary)]', className)}
      {...props}
    >
      {children}
    </p>
  )
}

/** Error text below a field — use with aria-describedby on the control. */
export function ErrorText({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      role="alert"
      className={cn('mt-1.5 text-xs leading-snug text-[color:var(--tk-danger)]', className)}
      {...props}
    >
      {children}
    </p>
  )
}
