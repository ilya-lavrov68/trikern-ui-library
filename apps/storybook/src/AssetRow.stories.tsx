import type { Meta, StoryObj } from '@storybook/react-vite'
import { AssetRow } from '@trikern/react'

const meta: Meta = { title: 'Brand/AssetRow', parameters: { layout: 'padded' } }
export default meta
type Story = StoryObj

export const StockList: Story = {
  render: () => (
    <div className="flex w-96 flex-col gap-2">
      <AssetRow name="Apple Inc." symbol="AAPL" amount="$189.42" change={1.24} icon={<span>🍎</span>} />
      <AssetRow name="Tesla Inc." symbol="TSLA" amount="$412.06" change={-0.82} icon={<span>🚗</span>} />
      <AssetRow name="NVIDIA Corp" symbol="NVDA" amount="$875.30" change={2.45} icon={<span>🎮</span>} />
      <AssetRow name="Microsoft" symbol="MSFT" amount="$418.91" change={0.31} icon={<span>🪟</span>} />
    </div>
  ),
}
