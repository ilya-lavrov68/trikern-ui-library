import type { Meta, StoryObj } from '@storybook/react-vite'
import { Logo, LogoMark } from '@trikern/react'

const meta: Meta<typeof Logo> = {
  title: 'Brand/Logo',
  component: Logo,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: ['mark', 'lockup'] },
    tone: { control: 'select', options: ['auto', 'light', 'dark', 'brand'] },
    suffix: { control: 'boolean' },
  },
}

export default meta
type Story = StoryObj<typeof Logo>

export const Lockup: Story = {
  args: { variant: 'lockup', tone: 'auto' },
}

export const Mark: Story = {
  args: { variant: 'mark', tone: 'brand' },
}

export const OnBrand: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-6 rounded-[var(--radius-xl)] bg-[#1a58fb] p-8">
      <Logo tone="light" />
      <LogoMark className="h-10 w-10 text-white" />
    </div>
  ),
}

export const WithSuffix: Story = {
  args: { suffix: true },
}
