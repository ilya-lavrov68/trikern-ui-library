import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Button,
  DropdownMenu,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  Select,
  SelectItem,
  SelectLabel,
  SelectGroup,
  SelectSeparator,
} from '@trikern/react'
import { SettingsIcon, DownloadIcon, ShareIcon, TrashBin2Icon } from '@solar-icons/react/linear'

const meta: Meta = {
  title: 'Molecules/Dropdown & Select',
  parameters: { layout: 'padded' },
}

export default meta
type Story = StoryObj

export const DropdownMenuDemo: Story = {
  render: () => (
    <DropdownMenu
      trigger={<Button variant="outline">Open menu</Button>}
    >
      <DropdownMenuLabel>Actions</DropdownMenuLabel>
      <DropdownMenuGroup>
        <DropdownMenuItem>
          <SettingsIcon className="h-4 w-4" /> Settings
        </DropdownMenuItem>
        <DropdownMenuItem>
          <DownloadIcon className="h-4 w-4" /> Download
        </DropdownMenuItem>
        <DropdownMenuItem>
          <ShareIcon className="h-4 w-4" /> Share
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <TrashBin2Icon className="h-4 w-4" /> Delete
        </DropdownMenuItem>
      </DropdownMenuGroup>
    </DropdownMenu>
  ),
}

export const DropdownMenuGlass: Story = {
  render: () => (
    <div className="relative flex h-40 items-center justify-center overflow-hidden rounded-[var(--radius-xl)]"
      style={{ background: 'radial-gradient(60% 80% at 20% 20%, #1a58fb55, transparent 60%), radial-gradient(50% 70% at 80% 30%, #7c5cff44, transparent 60%)' }}
    >
      <DropdownMenu
        variant="glass"
        trigger={<Button>Glass menu</Button>}
      >
        <DropdownMenuGroup>
          <DropdownMenuItem>New file</DropdownMenuItem>
          <DropdownMenuItem>Open recent</DropdownMenuItem>
          <DropdownMenuItem>Export as…</DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenu>
    </div>
  ),
}

export const SelectDemo: Story = {
  render: () => {
    const [value, setValue] = useState('react')
    return (
      <div className="w-full max-w-sm space-y-4">
        <Select value={value} onValueChange={setValue} placeholder="Pick a framework" aria-label="Framework">
          <SelectGroup>
            <SelectLabel>Frontend</SelectLabel>
            <SelectItem value="react">React</SelectItem>
            <SelectItem value="vue">Vue</SelectItem>
            <SelectItem value="svelte">Svelte</SelectItem>
          </SelectGroup>
          <SelectSeparator />
          <SelectGroup>
            <SelectLabel>Backend</SelectLabel>
            <SelectItem value="node">Node.js</SelectItem>
            <SelectItem value="python">Python</SelectItem>
          </SelectGroup>
        </Select>
        <p className="text-sm text-[color:var(--tk-text-tertiary)]">Selected: {value}</p>
      </div>
    )
  },
}
