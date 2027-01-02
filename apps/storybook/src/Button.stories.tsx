import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button, ButtonLink, IconButton, IconButtonLink } from '@trikern/react'
import {
  Search,
  ArrowRight,
  Download,
  Settings,
  Plus,
} from '@keyline-icons/react/fill'

const meta: Meta = {
  title: 'Primitives/Button',
  parameters: { layout: 'padded' },
}

export default meta
type Story = StoryObj

export const ButtonVariants: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="solid">Solid</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="soft">Soft</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="destructive">Destructive</Button>
      <Button variant="outline-destructive">Delete</Button>
      <Button variant="glass">Glass</Button>
    </div>
  ),
}

export const ButtonSizes: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
      <Button size="icon" aria-label="Settings">
        <Settings />
      </Button>
    </div>
  ),
}

export const ButtonWithIcon: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button>
        <ArrowRight className="h-4 w-4" />
        Continue
      </Button>
      <Button variant="soft">
        <Download className="h-4 w-4" />
        Export
      </Button>
      <Button variant="outline">
        <Plus className="h-4 w-4" />
        Add item
      </Button>
    </div>
  ),
}

export const ButtonLoading: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button loading>Saving</Button>
      <Button variant="outline" loading>
        Submit
      </Button>
      <Button disabled>Disabled</Button>
    </div>
  ),
}

export const ButtonFullWidth: Story = {
  render: () => (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <Button fullWidth>Full width</Button>
      <Button variant="outline" fullWidth>
        Outline full width
      </Button>
    </div>
  ),
}

export const ButtonAsLink: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <ButtonLink href="#docs">Documentation</ButtonLink>
      <ButtonLink variant="soft" href="#pricing">
        Pricing
      </ButtonLink>
      <ButtonLink variant="outline" href="#changelog" target="_blank" rel="noreferrer">
        Changelog
      </ButtonLink>
    </div>
  ),
}

export const IconButtonVariants: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <IconButton icon={Search} label="Search" />
      <IconButton icon={Settings} label="Settings" variant="soft" />
      <IconButton icon={Download} label="Download" variant="outline" />
      <IconButton icon={Plus} label="Add" variant="glass" />
      <IconButton icon={ArrowRight} label="Remove" variant="destructive" />
    </div>
  ),
}

export const IconButtonSizes: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <IconButton icon={Settings} label="Settings" size="sm" />
      <IconButton icon={Settings} label="Settings" size="md" />
      <IconButton icon={Settings} label="Settings" size="lg" />
    </div>
  ),
}

export const IconButtonAsLink: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <IconButtonLink icon={Search} label="Search" href="#search" />
      <IconButtonLink icon={Settings} label="Settings" href="#settings" variant="soft" />
    </div>
  ),
}
