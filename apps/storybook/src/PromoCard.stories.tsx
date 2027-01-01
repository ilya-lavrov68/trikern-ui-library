import type { Meta, StoryObj } from '@storybook/react-vite'
import { PromoCard } from '@trikern/react'

const meta: Meta = { title: 'Brand/PromoCard', parameters: { layout: 'padded' } }
export default meta
type Story = StoryObj

export const WalletPromo: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <PromoCard
        media={<div className="flex h-full w-full items-center justify-center text-3xl">💳</div>}
        title="Get a free virtual card"
        description="Instant setup, no monthly fees. Spend globally with confidence."
      />
      <PromoCard
        layout="column"
        tone="glass"
        media={<div className="flex h-full w-full items-center justify-center text-3xl">🎁</div>}
        title="New year cashback"
        description="Earn up to 5% back on selected merchants this month."
      />
    </div>
  ),
}
