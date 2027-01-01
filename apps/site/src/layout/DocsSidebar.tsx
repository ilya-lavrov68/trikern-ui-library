import { NavLink } from 'react-router-dom'
import { categories } from '../lib/registry'

export function DocsSidebar() {
  return (
    <nav className="flex flex-col gap-6" aria-label="Documentation">
      {categories.map((category) => (
        <div key={category.id} className="flex flex-col gap-1">
          <div className="px-3 pb-1.5 text-xs font-semibold uppercase tracking-wider text-[color:var(--tk-text-tertiary)]">
            {category.title}
          </div>
          {category.id === 'getting-started' ? (
            <NavLink
              to="/docs"
              end
              className="docs-nav-link rounded-lg px-3 py-1.5 text-sm"
            >
              Introduction
            </NavLink>
          ) : (
            category.entries.map((entry) => (
              <NavLink
                key={entry.slug}
                to={`/docs/${category.id}/${entry.slug}`}
                className="docs-nav-link rounded-lg px-3 py-1.5 text-sm"
              >
                {entry.title}
              </NavLink>
            ))
          )}
        </div>
      ))}
    </nav>
  )
}
