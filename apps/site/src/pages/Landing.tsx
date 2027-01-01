import { Link } from 'react-router-dom'
import {
  Container,
  Bento,
  BentoCell,
  CTA,
  GlassPanel,
  ButtonLink,
  buttonVariants,
  Badge,
  ButtonGroup,
  Logo,
  Gradient,
  BigNumber,
} from '@trikern/react'
import {
  BoxIcon,
  LayersIcon,
  SunIcon,
  StarIcon,
  CropIcon,
  CodeIcon,
  ArrowRightIcon,
  ArrowLeftIcon,
} from '@solar-icons/react/linear'

const features = [
  {
    title: 'Matte glass',
    description: 'Every surface pairs backdrop blur with a mandatory grain texture — frosted, never glossy.',
    icon: BoxIcon,
  },
  {
    title: 'Web + React Native',
    description: 'One shared token system powers both packages, so the look is identical on every platform.',
    icon: LayersIcon,
  },
  {
    title: 'Light & dark',
    description: 'A full light and dark theme pair driven by the same semantic tokens.',
    icon: SunIcon,
  },
  {
    title: 'Accessible',
    description: 'WCAG 2.2 AA contrast, keyboard-first interactions and visible focus rings throughout.',
    icon: StarIcon,
  },
  {
    title: 'Generous shapes',
    description: 'Large, rounded surfaces and big touch targets — a calm, breathing layout.',
    icon: CropIcon,
  },
  {
    title: 'Typed & tree-shakeable',
    description: 'TypeScript throughout. Per-component imports keep your bundle small.',
    icon: CodeIcon,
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

        {/* Hero showcase — a glass surface over the vibrant ambient backdrop
            so the blur + noise are actually visible, not a flat rectangle. */}
        <div className="mt-14">
          <GlassPanel
            strength="strong"
            radius="xl"
            elevation="glass"
            className="overflow-hidden p-0"
          >
            <div className="grid grid-cols-1 md:grid-cols-3">
              <Gradient name="brand" className="flex flex-col justify-between p-8">
                <span className="text-sm font-semibold text-white/90">Brand gradient</span>
                <BigNumber value="98.2" suffix="%" label="Coverage" size="md" tone="onGradient" />
              </Gradient>
              <Gradient name="teal" className="flex flex-col justify-between p-8">
                <span className="text-sm font-semibold text-white/90">Glass surface</span>
                <div className="flex items-center gap-3 text-white/90">
                  <Badge variant="soft">Soft</Badge>
                  <Badge variant="glass">Glass</Badge>
                </div>
              </Gradient>
              <Gradient name="pastel" className="flex flex-col justify-between p-8">
                <span className="text-sm font-semibold text-white/90">Metrics</span>
                <BigNumber value="12.4k" label="Components" size="md" tone="onGradient" />
              </Gradient>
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
            accessible building blocks — buttons, cards, overlays, wallets, AI chat — that share one
            design system. Install the package, import the stylesheet, and compose your screens from
            the primitives.
          </p>
        </div>

        <div className="mt-10">
          <Bento cols={3}>
            {features.map((f) => {
              const Icon = f.icon
              return (
                <BentoCell
                  key={f.title}
                  title={f.title}
                  description={f.description}
                  icon={<Icon size={20} />}
                />
              )
            })}
          </Bento>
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
              <Gradient name="brand" className="flex h-7 w-7 items-center justify-center rounded-lg">
                <LayersIcon size={16} className="text-white" />
              </Gradient>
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
        <CTA
          variant="glass"
          title="Start building"
          description="Browse the components, copy a snippet and drop it into your app."
          primaryAction={
            <Link to="/docs" className={buttonVariants({ variant: 'primary', size: 'md' })}>
              Open documentation <ArrowRightIcon size={16} />
            </Link>
          }
          secondaryAction={
            <ButtonLink
              variant="ghost"
              href="https://github.com/ilya-lavrov68/trikern-ui-library"
              target="_blank"
              rel="noreferrer"
            >
              <ArrowLeftIcon size={16} className="rotate-180" /> GitHub
            </ButtonLink>
          }
        />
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
