import type { Meta, StoryObj } from '@storybook/react-vite'
import { BigNumber } from '@trikern/react'

const meta: Meta = { title: 'Brand/BigNumber', parameters: { layout: 'padded' } }
export default meta
type Story = StoryObj

export const WalletBalance: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <BigNumber value="12,480.75" prefix="$" label="Total balance" size="xl" />
      <BigNumber value="3,204.10" prefix="€" label="Available" size="lg" />
      <BigNumber value="98.2" suffix="%" label="Monthly growth" size="md" />
    </div>
  ),
}
