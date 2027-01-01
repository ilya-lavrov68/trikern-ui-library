import type { Meta, StoryObj } from '@storybook/react-vite'
import { IconTray, IconTrayItem } from '@trikern/react'

const meta: Meta = { title: 'Brand/IconTray', parameters: { layout: 'padded' } }
export default meta
type Story = StoryObj

export const Connections: Story = {
  render: () => (
    <IconTray name="pastel" className="w-80">
      <div className="flex flex-wrap justify-center gap-3">
        <IconTrayItem label="ClickUp" badge="Connect ClickUp" active icon={<span className="text-sm">📋</span>} />
        <IconTrayItem label="Slack" badge="Connect Slack" icon={<span className="text-sm">💬</span>} />
        <IconTrayItem label="GitHub" badge="Connect GitHub" icon={<span className="text-sm">🐙</span>} />
        <IconTrayItem label="Notion" badge="Connect Notion" icon={<span className="text-sm">📓</span>} />
        <IconTrayItem label="Figma" badge="Connect Figma" icon={<span className="text-sm">🎨</span>} />
      </div>
    </IconTray>
  ),
}
