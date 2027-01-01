import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../utils/cn'
import { GradientCard } from './GradientCard'
import { AIThinking } from './Chat'

/**
 * AgentCard — an AI agent interaction card: a gradient "User Query" header
 * with an agent label, followed by a content body that can show a
 * "Thinking…" / "Plan Specification" state. Matches the AI planning reference.
 */

const agentHeaderVariant = cva(
  [
    'flex items-center justify-between gap-3 rounded-t-[var(--tk-card-radius)]',
    'px-[var(--tk-card-padding)] py-3 text-[color:var(--tk-text-inverse)]',
  ],
  { variants: {} },
)

export interface AgentCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Header label, e.g. "User Query" or "Single Agent". */
  header?: React.ReactNode
  /** Optional trailing label/icon in the header (e.g. gear + "Single Agent"). */
  headerTrailing?: React.ReactNode
  /** Gradient name for the header. */
  gradientName?: 'teal' | 'brand' | 'indigo'
  /** Show the thinking state in the body. */
  thinking?: boolean
  children?: React.ReactNode
}

export const AgentCard = React.forwardRef<HTMLDivElement, AgentCardProps>(
  ({ className, header, headerTrailing, gradientName = 'teal', thinking, children, ...props }, ref) => (
    <div ref={ref} className={cn('overflow-hidden rounded-[var(--tk-card-radius)] border border-[color:var(--tk-card-border)] shadow-[var(--tk-shadow-md)]', className)} {...props}>
      <GradientCard name={gradientName} direction="to-top-right" className="rounded-none border-0 shadow-none">
        <div className={agentHeaderVariant()}>
          <span className="flex items-center gap-2 font-display text-sm font-semibold">
            {header ?? 'User Query'}
          </span>
          {headerTrailing && <span className="flex items-center gap-2 text-xs font-medium opacity-90">{headerTrailing}</span>}
        </div>
      </GradientCard>
      <div className="flex flex-col gap-3 bg-[color:var(--tk-card-bg)] p-[var(--tk-card-padding)]">
        {thinking ? (
          <AIThinking label="Thinking…" />
        ) : null}
        {children}
      </div>
    </div>
  ),
)
AgentCard.displayName = 'AgentCard'

export { agentHeaderVariant, type VariantProps }
