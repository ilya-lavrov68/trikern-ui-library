import type { Meta, StoryObj } from '@storybook/react-vite'
import { GlassPanel } from '@trikern/react'

const meta: Meta<typeof GlassPanel> = {
  title: 'Surfaces/GlassPanel',
  component: GlassPanel,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'The signature Trikern surface — flat matte glass. Backdrop blur plus a mandatory SVG fractal-noise texture so the surface reads as frosted/matte rather than glossy.',
      },
    },
  },
  argTypes: {
    strength: { control: 'select', options: ['soft', 'default', 'strong'] },
    radius: { control: 'select', options: ['sm', 'md', 'lg', 'xl', 'pill'] },
    elevation: { control: 'select', options: ['none', 'sm', 'md', 'lg', 'glass'] },
    padding: { control: 'select', options: ['none', 'sm', 'md', 'lg', 'xl'] },
  },
}

export default meta
type Story = StoryObj<typeof GlassPanel>

const backdrop = (
  <div
    aria-hidden
    className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-[inherit]"
    style={{
      background:
        'radial-gradient(60% 80% at 20% 20%, #1a58fb55, transparent 60%), radial-gradient(50% 70% at 80% 30%, #7c5cff44, transparent 60%), radial-gradient(70% 90% at 50% 100%, #12a66b33, transparent 60%)',
    }}
  />
)

export const Default: Story = {
  args: {
    children: (
      <>
        <h3 className="font-display text-lg font-semibold">Matte glass panel</h3>
        <p className="mt-1 text-sm text-[color:var(--tk-text-secondary)]">
          Backdrop blur plus a fractal-noise grain. The grain is what makes it matte.
        </p>
      </>
    ),
  },
  decorators: [
    (Story) => (
      <div className="relative">
        {backdrop}
        <Story />
      </div>
    ),
  ],
}

export const Strengths: Story = {
  render: () => (
    <div className="relative grid gap-4 sm:grid-cols-3">
      {backdrop}
      {(['soft', 'default', 'strong'] as const).map((s) => (
        <GlassPanel key={s} strength={s}>
          <p className="text-sm font-medium capitalize">{s}</p>
          <p className="text-xs text-[color:var(--tk-text-secondary)]">blur strength</p>
        </GlassPanel>
      ))}
    </div>
  ),
}

export const OnGradient: Story = {
  render: () => (
    <div
      className="relative overflow-hidden rounded-[var(--radius-2xl)] p-8"
      style={{
        background:
          'linear-gradient(135deg, #1a58fb, #7c5cff 55%, #12a66b)',
      }}
    >
      <GlassPanel strength="strong" className="max-w-sm">
        <p className="font-display font-semibold">Floating over colour</p>
        <p className="mt-1 text-sm text-[color:var(--tk-text-secondary)]">
          The noise grain keeps the surface legible and tactile over any backdrop.
        </p>
      </GlassPanel>
    </div>
  ),
}
