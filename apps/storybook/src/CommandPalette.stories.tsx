import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button, CommandPalette, type Command } from '@trikern/react'

const meta: Meta = {
  title: 'Molecules/CommandPalette',
  parameters: { layout: 'padded' },
}

export default meta
type Story = StoryObj

const commands: Command[] = [
  { id: 'new-project', label: 'New project', group: 'Projects', hint: '⌘N', onSelect: () => {} },
  { id: 'new-file', label: 'New file', group: 'File', hint: '⌘P', onSelect: () => {} },
  { id: 'open', label: 'Open recent', group: 'File', onSelect: () => {} },
  { id: 'settings', label: 'Settings', group: 'System', onSelect: () => {} },
  { id: 'theme', label: 'Toggle theme', group: 'System', hint: '⌘⇧L', onSelect: () => {} },
  { id: 'deploy', label: 'Deploy to production', group: 'Actions', onSelect: () => {} },
]

export const CommandPaletteDemo: Story = {
  render: () => {
    const [open, setOpen] = useState(false)
    return (
      <>
        <Button onClick={() => setOpen(true)}>Open command palette (⌘K)</Button>
        <CommandPalette open={open} onOpenChange={setOpen} commands={commands} label="Command palette" />
      </>
    )
  },
}

export const CommandPaletteSolid: Story = {
  render: () => {
    const [open, setOpen] = useState(false)
    return (
      <>
        <Button variant="outline" onClick={() => setOpen(true)}>
          Open solid palette
        </Button>
        <CommandPalette
          open={open}
          onOpenChange={setOpen}
          commands={commands}
          variant="solid"
          label="Command palette"
        />
      </>
    )
  },
}
