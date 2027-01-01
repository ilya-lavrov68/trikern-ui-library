import type { Meta, StoryObj } from '@storybook/react-vite'
import { AgentCard, Button } from '@trikern/react'

const meta: Meta = { title: 'Brand/AgentCard', parameters: { layout: 'padded' } }
export default meta
type Story = StoryObj

export const ThinkingState: Story = {
  render: () => (
    <div className="w-96">
      <AgentCard header="User Query" headerTrailing="⚙ Single Agent" gradientName="teal" thinking>
        <p className="text-sm text-[color:var(--tk-text-secondary)]">
          Generating a plan based on your request and available connections.
        </p>
      </AgentCard>
    </div>
  ),
}

export const PlanSpec: Story = {
  render: () => (
    <div className="w-96">
      <AgentCard header="Plan Specification" headerTrailing="⚙ Auto-plan" gradientName="indigo">
        <div className="flex flex-col gap-3">
          <p className="text-sm text-[color:var(--tk-text-secondary)]">Steps derived from the query:</p>
          <div className="flex gap-2">
            <Button variant="soft" size="sm">Approve plan</Button>
            <Button variant="ghost" size="sm">Edit</Button>
          </div>
        </div>
      </AgentCard>
    </div>
  ),
}
