import { Link } from 'react-router-dom'
import { ButtonLink, Container } from '@trikern/react'
import { categories, totalComponents } from '../lib/registry'
import { ArrowRight } from '@keyline-icons/react/fill'

export function DocsHome() {
  const componentCategories = categories.filter((c) => c.entries.length > 0)

  return (
    <Container size="lg" className="py-8">
      <div className="flex items-start justify-between gap-6">
        <div className="min-w-0">
          <div className="text-eyebrow mb-2">Documentation</div>
          <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Documentation
          </h1>
          <p className="mt-3 max-w-2xl text-[color:var(--tk-text-secondary)]">
            A flat matte-glass component library for React 19, TypeScript and Tailwind CSS v4 — with a
            React Native package sharing the same tokens.
          </p>
        </div>
        <ButtonLink
          variant="soft"
          size="sm"
          href="https://github.com/ilya-lavrov68/trikern-ui-library"
          target="_blank"
          rel="noreferrer"
          className="shrink-0"
        >
          View on GitHub
        </ButtonLink>
      </div>

      {/* Install */}
      <section className="mt-12">
        <div className="text-eyebrow mb-3">Installation</div>
        <p className="max-w-2xl text-[color:var(--tk-text-secondary)]">
          Install the web package, then import the stylesheet once at your app root.
        </p>
        <pre className="site-code mt-4">{`npm install @trikern/react`}</pre>
        <pre className="site-code mt-2">{`import '@trikern/react/styles'
import { Button, ThemeProvider } from '@trikern/react'`}</pre>
      </section>

      {/* Quick start */}
      <section className="mt-12">
        <div className="text-eyebrow mb-3">Quick start</div>
        <p className="max-w-2xl text-[color:var(--tk-text-secondary)]">
          Wrap your app in a <code className="site-code-inline">ThemeProvider</code> and use components.
        </p>
        <pre className="site-code mt-4">{`import { ThemeProvider, Button, GlassPanel } from '@trikern/react'

function App() {
  return (
    <ThemeProvider>
      <GlassPanel className="p-6">
        <Button variant="primary">Get started</Button>
      </GlassPanel>
    </ThemeProvider>
  )
}`}</pre>
      </section>

      {/* Components overview */}
      <section className="mt-12">
        <div className="flex items-baseline justify-between gap-4">
          <div>
            <div className="text-eyebrow mb-3">Components</div>
            <h2 className="font-display text-2xl font-bold tracking-tight">
              Browse all {totalComponents}
            </h2>
          </div>
          <p className="hidden text-sm text-[color:var(--tk-text-secondary)] sm:block">
            Each page has a live example and a usage snippet.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {componentCategories.map((c) => (
            <Link
              key={c.id}
              to={`/docs/${c.id}/${c.entries[0].slug}`}
              className="group flex items-center justify-between gap-4 rounded-[var(--tk-card-radius)] bg-[color:var(--tk-surface-container-high)] p-5 transition-[transform,box-shadow] hover:-translate-y-0.5 hover:shadow-[var(--tk-shadow-md)]"
            >
              <div className="min-w-0">
                <h3 className="font-display text-sm font-semibold">{c.title}</h3>
                <p className="mt-0.5 truncate text-xs text-[color:var(--tk-text-secondary)]">
                  {c.description}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-3">
                <span className="text-xs text-[color:var(--tk-text-tertiary)]">
                  {c.entries.length}
                </span>
                <ArrowRight
                  size={16}
                  className="text-[color:var(--tk-text-tertiary)] transition-transform group-hover:translate-x-0.5 group-hover:text-[color:var(--tk-text-primary)]"
                />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </Container>
  )
}
