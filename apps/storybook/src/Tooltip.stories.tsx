import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button, Tooltip } from '@trikern/react'

const meta: Meta = {
  title: 'Primitives/Tooltip',
  component: Tooltip,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
  argTypes: {
    side: { control: 'select', options: ['top', 'right', 'bottom', 'left'] },
  },
}

export default meta
type Story = StoryObj<typeof Tooltip>

const trigger = (label: string) => (
  <Button variant="secondary">{label}</Button>
)

export const Sides: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-4">
      <Tooltip content="Appears on top" side="top">
        {trigger('Top')}
      </Tooltip>
      <Tooltip content="Appears to the right" side="right">
        {trigger('Right')}
      </Tooltip>
      <Tooltip content="Appears below" side="bottom">
        {trigger('Bottom')}
      </Tooltip>
      <Tooltip content="Appears to the left" side="left">
        {trigger('Left')}
      </Tooltip>
    </div>
  ),
}

export const OnButton: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Tooltip content="Hover or focus me — keyboard accessible">
        {trigger('Hover me')}
      </Tooltip>
      <Tooltip content="Tooltips also work on keyboard focus" side="right">
        {trigger('Focus me')}
      </Tooltip>
    </div>
  ),
}

export const Disabled: Story = {
  render: () => (
    <Tooltip content="This tooltip will not appear" disabled>
      {trigger('Disabled tooltip')}
    </Tooltip>
  ),
}
