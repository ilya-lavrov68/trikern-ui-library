import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Button,
  Input,
  InputGroup,
  InputGroupAddon,
  SearchField,
  ToastProvider,
  Toaster,
  useToast,
} from '@trikern/react'
import { MagnifierIcon, DownloadIcon } from '@solar-icons/react/linear'

const meta: Meta = {
  title: 'Molecules/Toast & InputGroup',
  parameters: { layout: 'padded' },
}

export default meta
type Story = StoryObj

export const InputGroupDemo: Story = {
  render: () => (
    <div className="w-full max-w-md space-y-4">
      <InputGroup>
        <InputGroupAddon position="start">
          <MagnifierIcon className="h-4 w-4" />
        </InputGroupAddon>
        <Input placeholder="Search projects…" aria-label="Search" />
      </InputGroup>

      <InputGroup>
        <Input placeholder="https://" aria-label="URL" />
        <InputGroupAddon position="end">
          <span className="text-sm text-[color:var(--tk-text-tertiary)]">.trikern.io</span>
        </InputGroupAddon>
      </InputGroup>

      <SearchField label="Search">
        <Input placeholder="Type to search…" aria-label="Search field" />
      </SearchField>
    </div>
  ),
}

function ToastTriggers() {
  const { toast } = useToast()
  const fire = (variant: 'default' | 'success' | 'warning' | 'danger' | 'info') => {
    toast({
      variant,
      title: `${variant} notification`,
      description: 'This is a sample toast message.',
    })
  }
  return (
    <div className="flex flex-wrap gap-2">
      <Button onClick={() => fire('default')}>Default</Button>
      <Button variant="soft" onClick={() => fire('success')}>Success</Button>
      <Button variant="soft" onClick={() => fire('warning')}>Warning</Button>
      <Button variant="destructive" onClick={() => fire('danger')}>Danger</Button>
      <Button variant="outline" onClick={() => fire('info')}>
        <DownloadIcon className="h-4 w-4" /> Info
      </Button>
    </div>
  )
}

export const Toasts: Story = {
  render: () => (
    <ToastProvider>
      <ToastTriggers />
      <Toaster />
    </ToastProvider>
  ),
}
