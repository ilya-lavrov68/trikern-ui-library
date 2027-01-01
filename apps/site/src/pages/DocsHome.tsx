import { Link } from 'react-router-dom'
import { PageHeader, ButtonLink, Container } from '@trikern/react'
import { categories, totalComponents } from '../lib/registry'

export function DocsHome() {
  const componentCategories = categories.filter((c) => c.entries.length > 0)

  return (
    <Container size="lg" className="py-8">
      <PageHeader
        title="Documentation"
        description="A flat matte-glass component library for React 19, TypeScript and Tailwind CSS v4 — with a React Native package sharing the same tokens."
        actions={
          <ButtonLink
            variant="soft"
            size="sm"
            href="https://github.com/ilya-lavrov68/trikern-ui-library"
            target="_blank"
            rel="noreferrer"
          >
            View on GitHub
          </ButtonLink>
        }
      />

      {/* Install */}
      <section className="mt-8">
        <h2 className="font-display text-lg font-semibold">Installation</h2>
        <p className="mt-1 text-sm text-[color:var(--tk-text-secondary)]">
          Install the web package, then import the stylesheet once at your app root.
        </p>
        <pre className="site-code mt-3">{`npm install @trikern/react`}</pre>
        <pre className="site-code mt-2">{`import '@trikern/react/styles'
import { Button, ThemeProvider } from '@trikern/react'`}</pre>
      </section>

      {/* Quick start */}
      <section className="mt-8">
        <h2 className="font-display text-lg font-semibold">Quick start</h2>
        <p className="mt-1 text-sm text-[color:var(--tk-text-secondary)]">
          Wrap your app in a <code className="rounded bg-[color:var(--tk-surface-sunken)] px-1.5 py-0.5 text-xs">ThemeProvider</code> and use components.
        </p>
        <pre className="site-code mt-3">{`import { ThemeProvider, Button, GlassPanel } from '@trikern/react'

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
      <section className="mt-10">
        <h2 className="font-display text-lg font-semibold">
          Components · {totalComponents}
        </h2>
        <p className="mt-1 text-sm text-[color:var(--tk-text-secondary)]">
          Browse every component by category. Each page has a live example and a usage snippet.
        </p>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {componentCategories.map((c) => (
            <Link
              key={c.id}
              to={`/docs/${c.id}/${c.entries[0].slug}`}
              className="group rounded-[var(--tk-card-radius)] border border-[color:var(--tk-card-border)] bg-[color:var(--tk-card-bg)] p-4 transition-[transform,box-shadow] hover:-translate-y-0.5 hover:shadow-[var(--tk-shadow-md)]"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-display text-sm font-semibold">{c.title}</h3>
                <span className="text-xs text-[color:var(--tk-text-tertiary)]">
                  {c.entries.length}
                </span>
              </div>
              <p className="mt-1 text-xs text-[color:var(--tk-text-secondary)]">{c.description}</p>
            </Link>
          ))}
        </div>
      </section>
    </Container>
  )
}
