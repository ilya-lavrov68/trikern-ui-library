import { Link } from 'react-router-dom'
import {
  Container,
  GlassPanel,
  ButtonLink,
  buttonVariants,
  Badge,
  ButtonGroup,
  Logo,
  Card,
  CardBody,
  CardHeader,
  CardTitle,
} from '@trikern/react'
import {
  Box,
  Layers,
  Sun,
  Star,
  Crop,
  Code,
  ArrowRight,
} from '@keyline-icons/react/fill'

const features = [
  {
    title: 'Matte glass',
    description: 'Every surface pairs backdrop blur with a mandatory grain texture — frosted, never glossy.',
    icon: Box,
  },
  {
    title: 'Web + React Native',
    description: 'One shared token system powers both packages, so the look is identical on every platform.',
    icon: Layers,
  },
  {
    title: 'Light & dark',
    description: 'A full light and dark theme pair driven by the same semantic tokens.',
    icon: Sun,
  },
  {
    title: 'Accessible',
    description: 'WCAG 2.2 AA contrast, keyboard-first interactions and visible focus rings throughout.',
    icon: Star,
  },
  {
    title: 'Generous shapes',
    description: 'Large, rounded surfaces and big touch targets — a calm, breathing layout.',
    icon: Crop,
  },
  {
    title: 'Typed & tree-shakeable',
    description: 'TypeScript throughout. Per-component imports keep your bundle small.',
    icon: Code,
  },
]

export function Landing() {
  return (
    <div className="py-10 sm:py-16">
      {/* Hero */}
      <Container size="lg">
        <div className="flex flex-col items-center text-center">
          <Badge variant="glass" className="mb-6">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--tk-success)]" />
              React 19 · TypeScript · Tailwind v4
            </span>
          </Badge>

          <h1 className="font-display max-w-4xl text-4xl font-bold tracking-tight sm:text-6xl">
            Matte-glass components for React &amp; React Native
          </h1>

          <p className="mt-5 max-w-2xl text-lg text-[color:var(--tk-text-secondary)]">
            A flat component library built around soft semi-transparent surfaces — backdrop blur
            plus a mandatory grain — with generous, breathing interfaces for wallets, dashboards
            and AI tools.
          </p>

          <div className="mt-8">
            <ButtonGroup>
              <Link to="/docs" className={buttonVariants({ variant: 'primary', size: 'lg' })}>
                Read the docs
              </Link>
              <ButtonLink
                variant="ghost"
                size="lg"
                href="https://github.com/ilya-lavrov68/trikern-ui-library"
                target="_blank"
                rel="noreferrer"
              >
                View on GitHub
              </ButtonLink>
            </ButtonGroup>
          </div>
        </div>

        {/* Hero showcase — a glass surface over the ambient backdrop so the
            blur + noise are actually visible, not a flat rectangle.
            Tonal cards (monochrome), no coloured gradient blocks. */}
        <div className="mt-14">
          <GlassPanel
            strength="strong"
            radius="xl"
            elevation="glass"
            className="overflow-hidden p-0"
          >
            <div className="grid grid-cols-1 md:grid-cols-3">
              <Card className="flex flex-col justify-between p-8">
                <span className="text-sm font-semibold text-[color:var(--tk-text-secondary)]">Surface</span>
                <div className="flex items-center gap-3">
                  <Badge variant="soft">Soft</Badge>
                  <Badge variant="glass">Glass</Badge>
                </div>
              </Card>
              <Card className="flex flex-col justify-between p-8">
                <span className="text-sm font-semibold text-[color:var(--tk-text-secondary)]">Material</span>
                <span className="text-2xl font-bold text-[color:var(--tk-text-primary)]">Matte</span>
              </Card>
              <Card className="flex flex-col justify-between p-8">
                <span className="text-sm font-semibold text-[color:var(--tk-text-secondary)]">Metrics</span>
                <span className="text-2xl font-bold text-[color:var(--tk-text-primary)]">12.4k</span>
              </Card>
            </div>
          </GlassPanel>
        </div>
      </Container>

      {/* What this is */}
      <Container size="lg" className="mt-20">
        <div className="max-w-2xl">
          <div className="text-eyebrow mb-3">The system</div>
          <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
            What this is
          </h2>
          <p className="mt-4 text-[color:var(--tk-text-secondary)]">
            Trikern UI is a component library, not a framework. It gives you a set of ready-made,
            accessible building blocks — buttons, cards, overlays and inputs — that share one design
            system. Install the package, import the stylesheet, and compose your screens from the
            primitives.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => {
            const Icon = f.icon
            return (
              <Card key={f.title} className="w-full">
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <Icon size={20} className="text-[color:var(--tk-text-secondary)]" />
                    <CardTitle>{f.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardBody>
                  <p className="text-sm text-[color:var(--tk-text-secondary)]">{f.description}</p>
                </CardBody>
              </Card>
            )
          })}
        </div>
      </Container>

      {/* Packages */}
      <Container size="lg" className="mt-20">
        <div className="max-w-2xl">
          <div className="text-eyebrow mb-3">Two packages</div>
          <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
            One system, every platform
          </h2>
          <p className="mt-4 text-[color:var(--tk-text-secondary)]">
            The web package runs on React 19 and Tailwind CSS v4. The React Native package shares the
            same tokens, so colours, radii and motion stay consistent across platforms.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          <GlassPanel strength="soft" radius="lg" elevation="md" className="p-6">
            <div className="flex items-center gap-2">
              <Logo variant="mark" tone="brand" />
              <h3 className="font-display text-lg font-semibold">@trikern/react</h3>
            </div>
            <p className="mt-2 text-sm text-[color:var(--tk-text-secondary)]">
              Web components for React 19 + Tailwind CSS v4.
            </p>
            <pre className="site-code mt-4">{`npm install @trikern/react`}</pre>
            <div className="mt-4">
              <Link to="/docs" className={buttonVariants({ variant: 'soft', size: 'sm' })}>
                Web documentation
              </Link>
            </div>
          </GlassPanel>

          <GlassPanel strength="soft" radius="lg" elevation="md" className="p-6">
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[color:var(--tk-surface-container-highest)]">
                <Layers size={16} className="text-[color:var(--tk-text-primary)]" />
              </div>
              <h3 className="font-display text-lg font-semibold">@trikern/react-native</h3>
            </div>
            <p className="mt-2 text-sm text-[color:var(--tk-text-secondary)]">
              Mobile components for React Native, sharing the same tokens.
            </p>
            <pre className="site-code mt-4">{`npm install @trikern/react-native`}</pre>
            <div className="mt-4">
              <ButtonLink
                variant="soft"
                size="sm"
                href="https://github.com/ilya-lavrov68/trikern-ui-library"
                target="_blank"
                rel="noreferrer"
              >
                View RN package
              </ButtonLink>
            </div>
          </GlassPanel>
        </div>
      </Container>

      {/* CTA */}
      <Container size="lg" className="mt-20">
        <GlassPanel strength="strong" radius="xl" elevation="glass" className="flex flex-col items-center gap-4 p-10 text-center">
          <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
            Start building
          </h2>
          <p className="max-w-xl text-[color:var(--tk-text-secondary)]">
            Browse the components, copy a snippet and drop it into your app.
          </p>
          <div className="mt-2">
            <Link to="/docs" className={buttonVariants({ variant: 'primary', size: 'md' })}>
              Open documentation <ArrowRight size={16} />
            </Link>
          </div>
        </GlassPanel>
      </Container>

      {/* Footer */}
      <Container size="lg" className="mt-16">
        <footer className="flex flex-col items-center justify-between gap-4 border-t border-[color:var(--tk-border)] py-8 text-sm text-[color:var(--tk-text-tertiary)] sm:flex-row">
          <Logo suffix />
          <span>MIT Licensed · Built with the Trikern component library</span>
        </footer>
      </Container>
    </div>
  )
}
