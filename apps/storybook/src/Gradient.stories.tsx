import type { Meta, StoryObj } from '@storybook/react-vite'
import { Gradient, GradientCard, Avatar } from '@trikern/react'

const meta: Meta = { title: 'Brand/Gradient', parameters: { layout: 'padded' } }
export default meta
type Story = StoryObj

export const AllGradients: Story = {
  render: () => (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
      {(['warm', 'pastel', 'teal', 'brand', 'sunset', 'indigo'] as const).map((g) => (
        <Gradient key={g} name={g} className="h-28">
          <span className="px-4 py-3 text-sm font-semibold text-white">{g}</span>
        </Gradient>
      ))}
    </div>
  ),
}

export const Directions: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      <Gradient name="brand" direction="to-right" className="h-20 w-40"><span className="px-3 py-2 text-xs text-white">right</span></Gradient>
      <Gradient name="brand" direction="to-left" className="h-20 w-40"><span className="px-3 py-2 text-xs text-white">left</span></Gradient>
      <Gradient name="brand" direction="to-top" className="h-20 w-40"><span className="px-3 py-2 text-xs text-white">top</span></Gradient>
      <Gradient name="brand" direction="to-bottom-right" className="h-20 w-40"><span className="px-3 py-2 text-xs text-white">br</span></Gradient>
    </div>
  ),
}

export const GradientCardShowcase: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      <GradientCard name="pastel" className="h-44 w-64"><span className="px-4 py-3 text-sm font-semibold text-white">Pastel glass</span></GradientCard>
      <GradientCard name="teal" overlay="glass" className="h-44 w-64"><span className="px-4 py-3 text-sm font-semibold text-white">Teal glass</span></GradientCard>
      <GradientCard name="warm" className="h-44 w-64"><span className="px-4 py-3 text-sm font-semibold text-white">Warm solid</span></GradientCard>
    </div>
  ),
}

export const GradientRingAvatar: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Avatar name="JD" size="lg" ring gradientRing="pastel" />
      <Avatar name="MK" size="lg" ring gradientRing="teal" />
      <Avatar name="AB" size="lg" ring gradientRing="warm" />
      <Avatar name="XY" size="lg" />
    </div>
  ),
}
