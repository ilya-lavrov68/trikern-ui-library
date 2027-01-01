import type { Meta, StoryObj } from '@storybook/react-vite'
import { Avatar, AvatarGroup } from '@trikern/react'

const meta: Meta = {
  title: 'Primitives/Avatar',
  parameters: { layout: 'padded' },
}

export default meta
type Story = StoryObj

// A small inline SVG data-URI so the image avatar renders without network.
const sample =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="80" height="80" fill="#1a58fb"/><circle cx="40" cy="32" r="14" fill="#fff"/><path d="M16 70c0-14 11-22 24-22s24 8 24 22z" fill="#fff"/></svg>',
  )

export const Initials: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-4">
      <Avatar name="Ada Lovelace">AL</Avatar>
      <Avatar name="Grace Hopper">GH</Avatar>
      <Avatar name="Alan Turing">AT</Avatar>
      <Avatar />
    </div>
  ),
}

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-wrap items-end gap-4">
      {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map((s) => (
        <Avatar key={s} size={s} name="Ada Lovelace">
          AL
        </Avatar>
      ))}
    </div>
  ),
}

export const Shapes: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-4">
      <Avatar shape="circle" name="Ada Lovelace">
        AL
      </Avatar>
      <Avatar shape="rounded-square" name="Ada Lovelace">
        AL
      </Avatar>
      <Avatar shape="rounded-square" size="lg" name="Ada Lovelace">
        AL
      </Avatar>
    </div>
  ),
}

export const WithImage: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-4">
      <Avatar src={sample} alt="User" name="Ada Lovelace" />
      <Avatar src={sample} alt="User" name="Ada Lovelace" shape="rounded-square" />
      <Avatar loading name="Ada Lovelace">
        AL
      </Avatar>
    </div>
  ),
}

export const AvatarGroupCmp: Story = {
  render: () => (
    <AvatarGroup max={4}>
      <Avatar name="Ada Lovelace">AL</Avatar>
      <Avatar name="Grace Hopper">GH</Avatar>
      <Avatar name="Alan Turing">AT</Avatar>
      <Avatar name="Linus Torvalds">LT</Avatar>
      <Avatar name="Margaret Hamilton">MH</Avatar>
      <Avatar name="Dennis Ritchie">DR</Avatar>
    </AvatarGroup>
  ),
}

export const AvatarGroupImages: Story = {
  render: () => (
    <AvatarGroup max={3}>
      <Avatar src={sample} alt="User" name="Ada Lovelace" />
      <Avatar src={sample} alt="User" name="Grace Hopper" />
      <Avatar src={sample} alt="User" name="Alan Turing" />
      <Avatar src={sample} alt="User" name="Linus Torvalds" />
      <Avatar src={sample} alt="User" name="Margaret Hamilton" />
    </AvatarGroup>
  ),
}
