import type { Meta, StoryObj } from '@storybook/react-vite'
import { Badge, StatusIndicator } from '@trikern/react'

const meta: Meta = {
  title: 'Primitives/Badge',
  parameters: { layout: 'padded' },
}

export default meta
type Story = StoryObj

export const BadgeVariants: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-2.5">
      <Badge variant="outline">Outline</Badge>
      <Badge variant="soft">Neutral</Badge>
      <Badge variant="primary">Primary</Badge>
      <Badge variant="success">Success</Badge>
      <Badge variant="warning">Warning</Badge>
      <Badge variant="danger">Danger</Badge>
      <Badge variant="info">Info</Badge>
      <Badge variant="glass">Glass</Badge>
    </div>
  ),
}

export const BadgeSizes: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-2.5">
      <Badge size="sm">Small</Badge>
      <Badge size="md">Medium</Badge>
      <Badge size="lg">Large</Badge>
    </div>
  ),
}

export const BadgeWithStatus: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-2.5">
      <Badge variant="success">● Verified</Badge>
      <Badge variant="warning">● Pending</Badge>
      <Badge variant="danger">● Failed</Badge>
      <Badge variant="primary">New</Badge>
    </div>
  ),
}

export const StatusIndicatorTones: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-5">
      <StatusIndicator tone="neutral">Idle</StatusIndicator>
      <StatusIndicator tone="primary">Active</StatusIndicator>
      <StatusIndicator tone="success">Online</StatusIndicator>
      <StatusIndicator tone="warning" pulse>
        Processing
      </StatusIndicator>
      <StatusIndicator tone="danger">Offline</StatusIndicator>
      <StatusIndicator tone="info">Syncing</StatusIndicator>
    </div>
  ),
}
