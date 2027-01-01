import * as React from 'react'
import { cva } from "class-variance-authority"
import { cn } from '../utils/cn'
import { Button } from './Button'

/**
 * Stepper — an onboarding / wizard flow with numbered steps and a progress
 * indicator. Controlled by the current step index.
 */

export interface StepperStep {
  title: React.ReactNode
  description?: React.ReactNode
}

const stepVariant = cva(
  [
    'flex items-center gap-3 rounded-[var(--radius-md)] transition-colors duration-[var(--duration-base)]',
  ],
  {
    variants: {
      state: {
        active: 'text-[color:var(--tk-text-primary)]',
        complete: 'text-[color:var(--tk-text-secondary)]',
        idle: 'text-[color:var(--tk-text-tertiary)] opacity-60',
      },
    },
    defaultVariants: { state: 'idle' },
  },
)

export interface StepperProps extends React.HTMLAttributes<HTMLDivElement> {
  steps: StepperStep[]
  /** Current step index (0-based). */
  current: number
  /** Called when the user advances or goes back. */
  onStepChange?: (index: number) => void
  /** Show the step descriptions. */
  showDescription?: boolean
}

export const Stepper = React.forwardRef<HTMLDivElement, StepperProps>(
  ({ className, steps, current, onStepChange, showDescription = false, ...props }, ref) => (
    <div ref={ref} className={cn('flex flex-col gap-4', className)} {...props}>
      <ol className="flex flex-col gap-2">
        {steps.map((step, i) => {
          const state = i < current ? 'complete' : i === current ? 'active' : 'idle'
          return (
            <li
              key={i}
              role="listitem"
              aria-current={i === current ? 'step' : undefined}
              className={cn(stepVariant({ state }))}
            >
              <button
                type="button"
                onClick={() => onStepChange?.(i)}
                className="flex items-center gap-3 focus-visible:outline-none focus-visible:shadow-[0_0_0_3px_var(--tk-focus-ring)] rounded-[var(--radius-sm)]"
              >
                <span
                  className={cn(
                    'flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-sm font-semibold',
                    state === 'complete'
                      ? 'border-transparent bg-[color:var(--tk-success)] text-white'
                      : state === 'active'
                        ? 'border-[color:var(--tk-primary)] bg-[color:var(--tk-primary-soft)] text-[color:var(--tk-primary-soft-text)]'
                        : 'border-[color:var(--tk-border)] bg-[color:var(--tk-surface-raised)] text-[color:var(--tk-text-tertiary)]',
                  )}
                  aria-hidden
                >
                  {state === 'complete' ? (
                    <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" aria-hidden="true">
                      <path d="M3.5 8.5l3 3 6-6.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  ) : (
                    i + 1
                  )}
                </span>
                <div className="flex flex-col">
                  <span className="text-sm font-semibold">{step.title}</span>
                  {showDescription && step.description && (
                    <span className="text-xs text-[color:var(--tk-text-secondary)]">{step.description}</span>
                  )}
                </div>
              </button>
            </li>
          )
        })}
      </ol>

      <StepperFooter
        current={current}
        count={steps.length}
        onStepChange={onStepChange}
      />
    </div>
  ),
)
Stepper.displayName = 'Stepper'

function StepperFooter({
  current,
  count,
  onStepChange,
}: {
  current: number
  count: number
  onStepChange?: (index: number) => void
}) {
  return (
    <div className="flex items-center justify-between">
      <Button
        variant="ghost"
        size="sm"
        disabled={current === 0}
        onClick={() => onStepChange?.(current - 1)}
      >
        Back
      </Button>
      <span className="text-xs text-[color:var(--tk-text-tertiary)]">
        Step {current + 1} of {count}
      </span>
      {current < count - 1 ? (
        <Button size="sm" onClick={() => onStepChange?.(current + 1)}>
          Continue
        </Button>
      ) : (
        <Button size="sm" variant="solid" disabled>
          Finish
        </Button>
      )}
    </div>
  )
}

