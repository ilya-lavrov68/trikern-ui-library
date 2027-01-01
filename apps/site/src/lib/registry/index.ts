import type { Category, ComponentEntry } from './types'
import { foundation } from './foundation'
import { atoms } from './atoms'
import { molecules } from './molecules'
import { patterns } from './patterns'
import { organisms } from './organisms'
import { layout } from './layout'
import { landing, mobile } from './landing-mobile'
import { brand } from './brand'
import { hooks } from './hooks'

export type { Category, ComponentEntry }

export const categories: Category[] = [
  { id: 'getting-started', title: 'Getting Started', description: 'Installation, setup and first steps.', entries: [] },
  foundation,
  atoms,
  molecules,
  patterns,
  organisms,
  layout,
  brand,
  landing,
  mobile,
  hooks,
]

/** Flatten every component entry across categories. */
export function findEntry(categoryId: string, slug: string): ComponentEntry | undefined {
  return categories
    .find((c) => c.id === categoryId)
    ?.entries.find((e) => e.slug === slug)
}

/** A map of category → entries, for the sidebar. */
export function entriesFor(categoryId: string): ComponentEntry[] {
  return categories.find((c) => c.id === categoryId)?.entries ?? []
}

export function categoryById(id: string): Category | undefined {
  return categories.find((c) => c.id === id)
}

/** Total component count across all categories. */
export const totalComponents = categories.reduce((sum, c) => sum + c.entries.length, 0)
