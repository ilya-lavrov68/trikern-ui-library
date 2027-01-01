import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Spinner as SpinnerCmp,
  Skeleton as SkeletonCmp,
  Progress,
  CircularProgress,
  Separator as SeparatorCmp,
  Kbd as KbdCmp,
} from '@trikern/react'

const meta: Meta = {
  title: 'Primitives/Indicators',
  parameters: { layout: 'padded' },
}

export default meta
type Story = StoryObj

export const Spinner: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-4">
      <SpinnerCmp size="sm" />
      <SpinnerCmp size="md" />
      <SpinnerCmp size="lg" />
      <span className="text-sm text-[color:var(--tk-text-secondary)]">Loading…</span>
    </div>
  ),
}

export const Skeleton: Story = {
  render: () => (
    <div className="w-full max-w-sm space-y-3">
      <SkeletonCmp className="h-5 w-2/3" />
      <SkeletonCmp className="h-4 w-full" />
      <SkeletonCmp className="h-4 w-5/6" />
      <SkeletonCmp className="h-4 w-4/6" />
      <div className="flex items-center gap-3 pt-2">
        <SkeletonCmp circle className="h-10 w-10" />
        <div className="flex-1 space-y-2">
          <SkeletonCmp className="h-4 w-1/3" />
          <SkeletonCmp className="h-3 w-2/3" />
        </div>
      </div>
    </div>
  ),
}

export const ProgressLinear: Story = {
  render: () => (
    <div className="w-full max-w-md space-y-5">
      <Progress value={35} />
      <Progress value={68} showValue />
      <Progress value={90} tone="success" showValue />
      <Progress value={42} tone="warning" />
      <Progress value={76} tone="danger" showValue />
    </div>
  ),
}

export const ProgressCircular: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-6">
      <CircularProgress value={68} showValue />
      <CircularProgress value={40} size={72} tone="success" showValue />
      <CircularProgress value={85} size={80} tone="warning" showValue />
      <CircularProgress value={52} size={64} tone="danger" />
    </div>
  ),
}

export const Separator: Story = {
  render: () => (
    <div className="w-full max-w-md space-y-6">
      <SeparatorCmp />
      <SeparatorCmp label="or" />
      <div className="flex h-24 items-center gap-6">
        <SeparatorCmp orientation="vertical" className="h-full" />
        <span className="text-sm text-[color:var(--tk-text-secondary)]">Vertical divider</span>
      </div>
    </div>
  ),
}

export const Kbd: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-2.5">
      <span className="text-sm text-[color:var(--tk-text-secondary)]">
        Press <KbdCmp>⌘</KbdCmp> <KbdCmp>K</KbdCmp> to open the command palette.
      </span>
      <KbdCmp size="sm">Esc</KbdCmp>
      <KbdCmp size="md">Enter</KbdCmp>
    </div>
  ),
}
