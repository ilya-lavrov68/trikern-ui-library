import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Label,
  HelperText,
  ErrorText,
  Input,
  Textarea,
  Switch,
  Checkbox,
  Radio,
  RadioGroup,
  Slider,
} from '@trikern/react'
import { MagnifierIcon, CloseIcon } from '@solar-icons/react/linear'

const meta: Meta = {
  title: 'Primitives/FormControls',
  parameters: { layout: 'padded' },
}

export default meta
type Story = StoryObj

export const TextInput: Story = {
  render: () => (
    <div className="w-full max-w-sm space-y-4">
      <div className="space-y-1.5">
        <Label htmlFor="email" required>
          Email
        </Label>
        <Input id="email" type="email" placeholder="you@trikern.io" />
        <HelperText>We'll never share your email.</HelperText>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="search">Search</Label>
        <Input id="search" placeholder="Search anything…" prefix={<MagnifierIcon className="h-4 w-4" />} />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="code">Error field</Label>
        <Input id="code" state="error" placeholder="Invalid input" suffix={<CloseIcon className="h-4 w-4" />} />
        <ErrorText>This field is required.</ErrorText>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="success">Success field</Label>
        <Input id="success" state="success" defaultValue="Looks good" />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="notes">Notes</Label>
        <Textarea id="notes" placeholder="Write a longer message…" />
      </div>
    </div>
  ),
}

export const InputSizes: Story = {
  render: () => (
    <div className="w-full max-w-sm space-y-3">
      <Input size="sm" placeholder="Small" />
      <Input size="md" placeholder="Medium" />
      <Input size="lg" placeholder="Large" />
    </div>
  ),
}

export const Toggle: Story = {
  render: () => {
    const [emails, setEmails] = useState(true)
    const [beta, setBeta] = useState(false)
    return (
      <div className="flex flex-col gap-4">
        <Switch checked={emails} onCheckedChange={setEmails} label="Email notifications" />
        <Switch checked={beta} onCheckedChange={setBeta} size="lg" label="Beta features" />
        <Switch checked={false} onCheckedChange={() => {}} label="Disabled option" disabled />
      </div>
    )
  },
}

export const Checkboxes: Story = {
  render: () => {
    const [agree, setAgree] = useState(true)
    const [news, setNews] = useState(false)
    return (
      <div className="flex flex-col gap-3.5">
        <Checkbox checked={agree} onCheckedChange={setAgree} label="I agree to the terms and conditions" />
        <Checkbox checked={news} onCheckedChange={setNews} label="Send me product updates" />
        <Checkbox checked={false} onCheckedChange={() => {}} label="Disabled option" disabled />
      </div>
    )
  },
}

export const Radios: Story = {
  render: () => {
    const [plan, setPlan] = useState('pro')
    return (
      <RadioGroup name="plan" value={plan} onValueChange={setPlan}>
        <Radio value="starter" label="Starter — free" />
        <Radio value="pro" label="Pro — $24/mo" />
        <Radio value="enterprise" label="Enterprise — custom" />
      </RadioGroup>
    )
  },
}

export const SliderControl: Story = {
  render: () => {
    const [vol, setVol] = useState(40)
    return (
      <div className="w-full max-w-sm space-y-3">
        <Label>Volume</Label>
        <Slider value={vol} onChange={(e) => setVol(Number(e.target.value))} showValue />
        <HelperText>Drag to adjust. Current value: {vol}.</HelperText>
      </div>
    )
  },
}
