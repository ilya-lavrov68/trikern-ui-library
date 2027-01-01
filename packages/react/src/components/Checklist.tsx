import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../utils/cn'

/**
 * Checklist — an onboarding-style checklist with circular status markers.
 * Matches the brand reference: soft items, circular check / progress icons.
 */

const checklistItemVariant = cva(
  [
    'flex items-center gap-3 rounded-[var(--radius-lg)] px-3 py-3',
    'transition-colors duration-[var(--duration-fast)]',
  ],
  {
    variants: {
      state: {
        done: 'bg-[color:var(--tk-success-soft)]/40',
        active: 'bg-[color:var(--tk-primary-soft)]/40',
        idle: '',
      },
    },
    defaultVariants: { state: 'idle' },
  },
)

export interface ChecklistItemProps extends Omit<React.HTMLAttributes<HTMLLIElement>, 'title'>, VariantProps<typeof checklistItemVariant> {
  title: React.ReactNode
  description?: React.ReactNode
  /** 0–100 progress, shown as a ring on the marker when between done/idle. */
  progress?: number
}

function CircularMark({ state, progress }: { state: NonNullable<ChecklistItemProps['state']>; progress?: number }) {
  const r = 10
  const c = 2 * Math.PI * r
  const pct = state === 'active' && progress != null ? Math.max(0, Math.min(100, progress)) : state === 'done' ? 100 : 0
  const dash = (pct / 100) * c

  if (state === 'done') {
    return (
      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[color:var(--tk-success)] text-white">
        <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" aria-hidden="true">
          <path d="M3.5 8.5l3 3 6-6.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    )
  }

  return (
    <span className="relative flex h-6 w-6 shrink-0 items-center justify-center">
      <svg viewBox="0 0 24 24" className="h-6 w-6 -rotate-90" aria-hidden="true">
        <circle cx="12" cy="12" r={r} fill="none" stroke="var(--tk-border)" strokeWidth="2.5" />
        <circle
          cx="12"
          cy="12"
          r={r}
          fill="none"
          stroke="var(--tk-primary)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c - dash}
        />
      </svg>
      {state === 'active' && <span className="text-[0.625rem] font-semibold text-[color:var(--tk-primary)]">{Math.round(pct)}</span>}
    </span>
  )
}

export const ChecklistItem = React.forwardRef<HTMLLIElement, ChecklistItemProps>(
  ({ className, state = 'idle', progress, title, description, ...props }, ref) => (
    <li ref={ref} className={cn(checklistItemVariant({ state }), className)} {...props}>
      <CircularMark state={state ?? 'idle'} progress={progress} />
      <div className="flex flex-1 flex-col">
        <span className="text-sm font-medium text-[color:var(--tk-text-primary)]">{title}</span>
        {description && <span className="text-xs text-[color:var(--tk-text-secondary)]">{description}</span>}
      </div>
    </li>
  ),
)
ChecklistItem.displayName = 'ChecklistItem'

export interface ChecklistProps extends React.HTMLAttributes<HTMLUListElement> {
  children: React.ReactNode
}

export const Checklist = React.forwardRef<HTMLUListElement, ChecklistProps>(
  ({ className, children, ...props }, ref) => (
    <ul ref={ref} role="list" className={cn('flex flex-col gap-1.5', className)} {...props}>
      {children}
    </ul>
  ),
)
Checklist.displayName = 'Checklist'

export { checklistItemVariant }
