import type { ReactNode } from 'react'

export interface ComponentEntry {
  /** URL slug (unique within the whole docs). */
  slug: string
  /** Display name. */
  title: string
  /** Short one-line description. */
  description: string
  /** Live, interactive example. */
  Example: () => ReactNode
  /** A short usage code snippet shown under the preview. */
  usage: string
}

export interface Category {
  /** Category slug used in the URL: /docs/:category/:slug. */
  id: string
  title: string
  /** Short category blurb shown at the top of the group. */
  description?: string
  entries: ComponentEntry[]
}

/** Shared preview surface for a component example. */
export function Preview({ children }: { children: ReactNode }) {
  return (
    <div
      className="relative overflow-hidden rounded-[var(--tk-card-radius)] border border-[color:var(--tk-card-border)] bg-[color:var(--tk-surface-raised)] p-8 sm:p-10"
      style={{
        backgroundImage:
          'radial-gradient(40rem 24rem at 10% -10%, rgb(26 88 251 / 0.06), transparent 60%), radial-gradient(36rem 22rem at 100% 0%, rgb(124 92 255 / 0.06), transparent 55%)',
      }}
    >
      <div className="mx-auto flex max-w-2xl flex-wrap items-center justify-center gap-4">
        {children}
      </div>
    </div>
  )
}

/** A label above a preview block. */
export function SectionLabel({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={`mb-3 text-xs font-semibold uppercase tracking-wider text-[color:var(--tk-text-tertiary)]${className ? ` ${className}` : ''}`}>
      {children}
    </div>
  )
}
