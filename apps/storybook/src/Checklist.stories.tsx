import type { Meta, StoryObj } from '@storybook/react-vite'
import { Checklist, ChecklistItem } from '@trikern/react'

const meta: Meta = { title: 'Brand/Checklist', parameters: { layout: 'padded' } }
export default meta
type Story = StoryObj

export const OnboardingChecklist: Story = {
  render: () => (
    <Checklist className="w-80">
      <ChecklistItem title="Connect your bank" state="done" description="Verified" />
      <ChecklistItem title="Add a payment method" state="done" />
      <ChecklistItem title="Complete KYC" state="active" progress={42} description="In progress" />
      <ChecklistItem title="Set up notifications" state="idle" />
    </Checklist>
  ),
}
