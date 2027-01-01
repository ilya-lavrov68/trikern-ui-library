import type { Meta, StoryObj } from '@storybook/react-vite'
import { ProgressCard } from '@trikern/react'

const meta: Meta = { title: 'Brand/ProgressCard', parameters: { layout: 'padded' } }
export default meta
type Story = StoryObj

export const OnboardingProgress: Story = {
  render: () => (
    <div className="flex w-96 flex-col gap-4">
      <ProgressCard value={4} title="Onboarding" description="Complete the steps to unlock all features." />
      <ProgressCard value={68} title="Setup" description="Almost there." />
      <ProgressCard value={100} title="Complete" description="All set." />
    </div>
  ),
}
