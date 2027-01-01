import { useParams, Link, Navigate } from 'react-router-dom'
import { Container, Badge, ButtonLink } from '@trikern/react'
import { findEntry, categoryById } from '../lib/registry'
import { ArrowLeftIcon } from '@solar-icons/react/linear'

export function ComponentDoc() {
  const { category, slug } = useParams<{ category: string; slug: string }>()

  if (!category || !slug) return <Navigate to="/docs" replace />

  const entry = findEntry(category, slug)
  if (!entry) return <Navigate to="/docs" replace />

  const cat = categoryById(category)

  // Prev / next within the category.
  const catEntries = cat?.entries ?? []
  const idx = catEntries.findIndex((e) => e.slug === slug)
  const prev = idx > 0 ? catEntries[idx - 1] : null
  const next = idx < catEntries.length - 1 ? catEntries[idx + 1] : null

  return (
    <Container size="lg" className="py-8">
      <Link
        to="/docs"
        className="mb-6 inline-flex items-center gap-1.5 text-sm text-[color:var(--tk-text-secondary)] transition-colors hover:text-[color:var(--tk-text-primary)]"
      >
        <ArrowLeftIcon size={16} /> Docs
      </Link>

      <div className="mb-8 flex flex-wrap items-center gap-2">
        <Badge variant="soft">{cat?.title}</Badge>
        <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">{entry.title}</h1>
      </div>
      <p className="mb-8 max-w-2xl text-[color:var(--tk-text-secondary)]">{entry.description}</p>

      {/* Live example */}
      <section className="mb-10">
        <div className="mb-3 text-xs font-semibold uppercase tracking-wider text-[color:var(--tk-text-tertiary)]">
          Preview
        </div>
        <entry.Example />
      </section>

      {/* Usage */}
      <section className="mb-12">
        <div className="mb-3 text-xs font-semibold uppercase tracking-wider text-[color:var(--tk-text-tertiary)]">
          Usage
        </div>
        <pre className="site-code">{entry.usage}</pre>
      </section>

      {/* Prev / next */}
      <nav className="mt-12 grid grid-cols-1 gap-3 border-t border-[color:var(--tk-border)] pt-6 sm:grid-cols-2">
        {prev ? (
          <ButtonLink variant="ghost" size="sm" href={`/docs/${category}/${prev.slug}`} className="justify-start">
            <ArrowLeftIcon size={16} /> {prev.title}
          </ButtonLink>
        ) : (
          <span />
        )}
        {next ? (
          <ButtonLink
            variant="ghost"
            size="sm"
            href={`/docs/${category}/${next.slug}`}
            className="justify-end text-right"
          >
            {next.title} <ArrowLeftIcon size={16} className="rotate-180" />
          </ButtonLink>
        ) : (
          <span />
        )}
      </nav>
    </Container>
  )
}

