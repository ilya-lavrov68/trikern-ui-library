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

/** Shared preview surface for a component example.
 *
 * A real gradient stage gives glass components behind-blur material, so
 * backdrop-filter + noise are visible instead of reading as flat boxes.
 */
export function Preview({ children }: { children: ReactNode }) {
  return (
    <div className="stage">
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
