import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Button,
  ButtonGroup,
  ToggleGroup,
  SegmentedControl,
  Alert,
  EmptyState,
  Stat,
  Breadcrumb,
  Pagination,
} from '@trikern/react'
import { MagnifierIcon } from '@solar-icons/react/linear'

const meta: Meta = {
  title: 'Molecules/Patterns',
  parameters: { layout: 'padded' },
}

export default meta
type Story = StoryObj

export const ButtonGroups: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <ButtonGroup>
        <Button>Cancel</Button>
        <Button variant="outline">Save draft</Button>
        <Button>Publish</Button>
      </ButtonGroup>
      <ButtonGroup connected>
        <Button size="sm">1</Button>
        <Button size="sm">2</Button>
        <Button size="sm">3</Button>
      </ButtonGroup>
    </div>
  ),
}

export const ToggleGroupDemo: Story = {
  render: () => {
    const [view, setView] = useState('grid')
    return (
      <ToggleGroup value={view} onValueChange={setView}>
        <button value="grid">Grid</button>
        <button value="list">List</button>
        <button value="map">Map</button>
      </ToggleGroup>
    )
  },
}

export const SegmentedControlDemo: Story = {
  render: () => {
    const [range, setRange] = useState('7d')
    return (
      <div className="flex flex-col gap-3">
        <SegmentedControl
          value={range}
          onValueChange={setRange}
          options={[
            { value: '24h', label: '24h' },
            { value: '7d', label: '7 days' },
            { value: '30d', label: '30 days' },
            { value: '1y', label: '1 year' },
          ]}
        />
        <p className="text-sm text-[color:var(--tk-text-tertiary)]">Selected: {range}</p>
      </div>
    )
  },
}

export const Alerts: Story = {
  render: () => (
    <div className="flex w-full max-w-xl flex-col gap-3">
      <Alert variant="info" title="Heads up">
        A new version of the library is available with improved glass rendering.
      </Alert>
      <Alert variant="success" title="Saved">
        Your changes have been saved successfully.
      </Alert>
      <Alert variant="warning" title="Almost there">
        Complete your profile to unlock all features.
      </Alert>
      <Alert variant="danger" title="Something went wrong">
        We couldn't process your request. Please try again.
      </Alert>
    </div>
  ),
}

export const EmptyStateDemo: Story = {
  render: () => (
    <div className="w-full max-w-md">
      <EmptyState
        icon={<MagnifierIcon className="h-6 w-6" />}
        title="No results found"
        description="Try adjusting your search or filters to find what you're looking for."
        action={<Button variant="outline">Clear filters</Button>}
      />
    </div>
  ),
}

export const Stats: Story = {
  render: () => (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <Stat
        label="Monthly revenue"
        value={128450}
        prefix="$"
        trend={{ value: '+12.4%', positive: true }}
        sublabel="vs last month"
      />
      <Stat
        label="Active users"
        value={8420}
        trend={{ value: '+8.1%', positive: true }}
        variant="glass"
      />
      <Stat
        label="Error rate"
        value={0.42}
        decimals={2}
        suffix="%"
        trend={{ value: '-0.3%', positive: false }}
        variant="glass"
      />
    </div>
  ),
}

export const BreadcrumbDemo: Story = {
  render: () => (
    <Breadcrumb
      items={[
        { label: 'Home', href: '/' },
        { label: 'Projects', href: '/projects' },
        { label: 'Trikern UI' },
      ]}
    />
  ),
}

export const PaginationDemo: Story = {
  render: () => {
    const [page, setPage] = useState(3)
    return (
      <div className="flex flex-col items-center gap-3">
        <Pagination page={page} totalPages={10} onPageChange={setPage} />
        <p className="text-sm text-[color:var(--tk-text-tertiary)]">Page {page} of 10</p>
      </div>
    )
  },
}
