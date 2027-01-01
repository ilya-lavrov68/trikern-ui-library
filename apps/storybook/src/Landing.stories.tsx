import type { Meta, StoryObj } from '@storybook/react-vite'
import * as React from 'react'
import {
  Hero,
  Bento,
  BentoCell,
  CTA,
  IntegrationCard,
  IntegrationGrid,
  Button,
} from '@trikern/react'
import {
  SparklesIcon,
  BoltIcon,
  ShieldCheckIcon,
  PuzzleIcon,
  CloudIcon,
  DatabaseIcon,
} from '@solar-icons/react/linear'

const meta: Meta = {
  title: 'Organisms/Landing Blocks',
  parameters: { layout: 'padded' },
}

export default meta
type Story = StoryObj

export const HeroStory: Story = {
  render: () => (
    <Hero
      title="Build with matte-glass, without the guesswork"
      subtitle="Trikern is a React 19 component library — flat, blurred, noise-textured surfaces that feel soft-modern and technically precise at once."
      primaryAction={<Button>Get started</Button>}
      secondaryAction={<Button variant="ghost">View components</Button>}
    />
  ),
}

export const BentoStory: Story = {
  render: () => (
    <Bento cols={3}>
      <BentoCell
        emphasis="featured"
        icon={<SparklesIcon className="h-5 w-5" />}
        title="Matte-glass surfaces"
        description="Every panel combines backdrop blur with a subtle noise texture — never a flat fill."
      />
      <BentoCell
        icon={<BoltIcon className="h-5 w-5" />}
        title="Tree-shakeable"
        description="Import only what you use. Radix stays external."
      />
      <BentoCell
        icon={<ShieldCheckIcon className="h-5 w-5" />}
        title="WCAG 2.2 AA"
        description="Focus rings, contrast, and keyboard navigation built in."
      />
      <BentoCell
        emphasis="accent"
        icon={<BoltIcon className="h-5 w-5" />}
        title="Light + dark"
        description="A single token system that flips instantly."
      />
    </Bento>
  ),
}

export const IntegrationsStory: Story = {
  render: () => (
    <IntegrationGrid cols={3}>
      <IntegrationCard
        icon={<CloudIcon className="h-5 w-5" />}
        name="Stripe"
        description="Connect payments and subscriptions."
        status="connected"
      />
      <IntegrationCard
        icon={<PuzzleIcon className="h-5 w-5" />}
        name="Slack"
        description="Send notifications to your channels."
        status="connected"
      />
      <IntegrationCard
        icon={<DatabaseIcon className="h-5 w-5" />}
        name="Postgres"
        description="Read and write to your warehouse."
        status="disconnected"
      />
      <IntegrationCard
        icon={<ShieldCheckIcon className="h-5 w-5" />}
        name="Okta"
        description="Single sign-on for your team."
        status="beta"
      />
    </IntegrationGrid>
  ),
}

export const CTAStory: Story = {
  render: () => (
    <CTA
      variant="brand"
      title="Ready to ship a polished interface?"
      description="Drop in Trikern, import the stylesheet, and start composing."
      primaryAction={<Button variant="secondary">Get started</Button>}
      secondaryAction={<Button variant="ghost">Read the docs</Button>}
    />
  ),
}
