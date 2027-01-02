import { useState } from 'react'
import {
  Button,
  IconButton,
  Badge,
  StatusIndicator,
  Avatar,
  AvatarGroup,
  Separator,
  Spinner,
  Skeleton,
  Progress,
  CircularProgress,
  Snackbar,
  SnackbarAction,
  Switch,
  Checkbox,
  Radio,
  RadioGroup,
  Slider,
  Label,
  HelperText,
  ErrorText,
  Input,
  Textarea,
  Kbd,
  Tooltip,
} from '@trikern/react'
import {
  Settings,
  Star,
  Bin2,
  Heart,
} from '@keyline-icons/react/fill'
import type { Category } from './types'
import { Preview, SectionLabel } from './types'

export const atoms: Category = {
  id: 'atoms',
  title: 'Atoms',
  description: 'The smallest reusable pieces: buttons, labels, inputs and status indicators.',
  entries: [
    {
      slug: 'button',
      title: 'Button',
      description: 'MD3 tonal buttons — filled, filled-tonal, elevated, outlined, text, plus soft, ghost and glass. Monochrome, square.',
      Example: () => (
        <Preview>
          <SectionLabel>Variants</SectionLabel>
          <Button variant="filled">Filled</Button>
          <Button variant="filled-tonal">Tonal</Button>
          <Button variant="elevated">Elevated</Button>
          <Button variant="outlined">Outlined</Button>
          <Button variant="text">Text</Button>
          <Button variant="soft">Soft</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="glass">Glass</Button>
          <SectionLabel className="mt-2">Sizes</SectionLabel>
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
        </Preview>
      ),
      usage: `import { Button } from '@trikern/react'

<Button variant="filled" size="md">Filled</Button>
<Button variant="outlined">Outlined</Button>
<Button variant="glass">Glass</Button>`,
    },
    {
      slug: 'icon-button',
      title: 'IconButton',
      description: 'A square button that renders a single icon, with a label for accessibility.',
      Example: () => (
        <Preview>
          <SectionLabel>Icon buttons</SectionLabel>
          <IconButton variant="ghost" icon={Settings} label="Settings" />
          <IconButton variant="soft" icon={Star} label="Star" />
          <IconButton variant="soft" icon={Heart} label="Like" />
          <IconButton variant="outline" icon={Bin2} label="Delete" />
        </Preview>
      ),
      usage: `import { IconButton } from '@trikern/react'
import { Settings } from '@keyline-icons/react/fill'

<IconButton variant="ghost" icon={Settings} label="Settings" />`,
    },
    {
      slug: 'badge',
      title: 'Badge',
      description: 'A small label for status, categories and counts.',
      Example: () => (
        <Preview>
          <SectionLabel>Variants</SectionLabel>
          <Badge variant="soft">Neutral</Badge>
          <Badge variant="primary">Primary</Badge>
          <Badge variant="success">Success</Badge>
          <Badge variant="warning">Warning</Badge>
          <Badge variant="danger">Danger</Badge>
          <Badge variant="info">Info</Badge>
          <Badge variant="glass">Glass</Badge>
        </Preview>
      ),
      usage: `import { Badge } from '@trikern/react'

<Badge variant="success">Verified</Badge>`,
    },
    {
      slug: 'status-indicator',
      title: 'StatusIndicator',
      description: 'A coloured dot with an optional label and a pulsing "live" state.',
      Example: () => (
        <Preview>
          <SectionLabel>Tones</SectionLabel>
          <StatusIndicator tone="neutral">Idle</StatusIndicator>
          <StatusIndicator tone="primary">Active</StatusIndicator>
          <StatusIndicator tone="success">Online</StatusIndicator>
          <StatusIndicator tone="warning" pulse>Processing</StatusIndicator>
          <StatusIndicator tone="danger">Offline</StatusIndicator>
        </Preview>
      ),
      usage: `import { StatusIndicator } from '@trikern/react'

<StatusIndicator tone="success">Online</StatusIndicator>
<StatusIndicator tone="warning" pulse>Processing</StatusIndicator>`,
    },
    {
      slug: 'avatar',
      title: 'Avatar',
      description: 'Circular initials avatars, optionally grouped or wrapped in a gradient ring.',
      Example: () => (
        <Preview>
          <SectionLabel>Avatars</SectionLabel>
          <Avatar name="Ada Lovelace" />
          <Avatar name="Grace Hopper" size="lg" />
          <Avatar name="Lin Torvalds" ring gradientRing="teal" />
          <AvatarGroup><Avatar name="Ada Lovelace" /><Avatar name="Grace Hopper" /><Avatar name="Lin Torvalds" /><Avatar name="KD Vector" /></AvatarGroup>
        </Preview>
      ),
      usage: `import { Avatar, AvatarGroup } from '@trikern/react'

<Avatar name="Ada Lovelace" />
<Avatar name="Grace Hopper" ring gradientRing="teal" />
<AvatarGroup names={['Ada', 'Grace', 'Lin']} />`,
    },
    {
      slug: 'separator',
      title: 'Separator',
      description: 'A thin divider, optionally with a centered label between segments.',
      Example: () => (
        <Preview>
          <SectionLabel>Separators</SectionLabel>
          <div className="flex w-full flex-col items-center gap-3">
            <Separator />
            <Separator label="Or continue with" />
            <Separator orientation="vertical" className="h-10" />
          </div>
        </Preview>
      ),
      usage: `import { Separator } from '@trikern/react'

<Separator />
<Separator label="Or continue with" />`,
    },
    {
      slug: 'spinner',
      title: 'Spinner',
      description: 'An indeterminate loading indicator in a few sizes.',
      Example: () => (
        <Preview>
          <SectionLabel>Sizes</SectionLabel>
          <Spinner size="sm" />
          <Spinner size="md" />
          <Spinner size="lg" />
        </Preview>
      ),
      usage: `import { Spinner } from '@trikern/react'

<Spinner size="md" />`,
    },
    {
      slug: 'skeleton',
      title: 'Skeleton',
      description: 'A shimmering placeholder used while content loads.',
      Example: () => (
        <Preview>
          <SectionLabel>Skeletons</SectionLabel>
          <div className="w-64 space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-10 w-full rounded-lg" />
          </div>
        </Preview>
      ),
      usage: `import { Skeleton } from '@trikern/react'

<Skeleton className="h-4 w-full" />`,
    },
    {
      slug: 'progress',
      title: 'Progress / CircularProgress',
      description: 'Linear and circular progress indicators.',
      Example: () => (
        <Preview>
          <SectionLabel>Linear & circular</SectionLabel>
          <div className="w-64 space-y-2">
            <Progress value={42} />
            <Progress value={78} />
          </div>
          <div className="flex gap-4">
            <CircularProgress value={42} />
            <CircularProgress value={78} />
          </div>
        </Preview>
      ),
      usage: `import { Progress, CircularProgress } from '@trikern/react'

<Progress value={42} />
<CircularProgress value={78} />`,
    },
    {
      slug: 'snackbar',
      title: 'Snackbar',
      description: 'A transient, bottom-anchored notification with an optional action (MD3 inverse-surface).',
      Example: () => {
        const [open, setOpen] = useState(true)
        return (
          <Preview>
            <Button variant="soft" size="sm" onClick={() => setOpen(true)}>
              Show snackbar
            </Button>
            <Snackbar open={open} onOpenChange={setOpen} action={<SnackbarAction onAction={() => setOpen(false)}>Undo</SnackbarAction>}>
              Message saved
            </Snackbar>
          </Preview>
        )
      },
      usage: `import { Snackbar, SnackbarAction } from '@trikern/react'

<Snackbar open={open} onOpenChange={setOpen} action={<SnackbarAction onAction={...}>Undo</SnackbarAction>}>
  Message saved
</Snackbar>`,
    },
    {
      slug: 'switch',
      title: 'Switch',
      description: 'A toggle for a single on/off state.',
      Example: () => {
        const [on, setOn] = useState(true)
        return (
          <Preview>
            <Switch checked={on} onCheckedChange={setOn} aria-label="Notifications" />
            <Switch checked={false} onCheckedChange={() => {}} aria-label="Dark mode" />
          </Preview>
        )
      },
      usage: `const [on, setOn] = useState(true)
<Switch checked={on} onCheckedChange={setOn} aria-label="Notifications" />`,
    },
    {
      slug: 'checkbox',
      title: 'Checkbox',
      description: 'A checkbox for binary selection within a list.',
      Example: () => {
        const [checked, setChecked] = useState(true)
        return (
          <Preview>
            <Checkbox checked={checked} onCheckedChange={setChecked} aria-label="Accept terms" />
            <Checkbox checked={false} onCheckedChange={() => {}} aria-label="Subscribe" />
          </Preview>
        )
      },
      usage: `const [checked, setChecked] = useState(true)
<Checkbox checked={checked} onCheckedChange={setChecked} />`,
    },
    {
      slug: 'radio',
      title: 'Radio',
      description: 'Radio group for choosing one option from a set.',
      Example: () => {
        const [value, setValue] = useState('standard')
        return (
          <Preview>
            <RadioGroup value={value} onValueChange={setValue} name="plan">
              <Radio value="standard" label="Standard" />
              <Radio value="express" label="Express" />
              <Radio value="overnight" label="Overnight" />
            </RadioGroup>
          </Preview>
        )
      },
      usage: `const [value, setValue] = useState('standard')
<RadioGroup value={value} onValueChange={setValue} name="plan">
  <Radio value="standard" label="Standard" />
  <Radio value="express" label="Express" />
</RadioGroup>`,
    },
    {
      slug: 'slider',
      title: 'Slider',
      description: 'A range slider with an optional value label.',
      Example: () => {
        const [value, setValue] = useState(40)
        return (
          <Preview>
            <Slider
              value={value}
              onChange={(v) => setValue(Number(v))}
              showValue
              aria-label="Volume"
              className="w-64"
            />
          </Preview>
        )
      },
      usage: `const [value, setValue] = useState(40)
<Slider value={value} onChange={(v) => setValue(Number(v))} showValue />`,
    },
    {
      slug: 'label',
      title: 'Label',
      description: 'Form field label with helper and error text variants.',
      Example: () => (
        <Preview>
          <div className="w-64 space-y-1.5">
            <Label htmlFor="name">Full name</Label>
            <Input id="name" placeholder="Ada Lovelace" />
            <HelperText>Shown as it appears on your ID.</HelperText>
            <Label htmlFor="email" tone="error">Email</Label>
            <Input id="email" placeholder="ada@example.com" state="error" />
            <ErrorText>Please enter a valid email address.</ErrorText>
          </div>
        </Preview>
      ),
      usage: `import { Label, HelperText, ErrorText, Input } from '@trikern/react'

<Label htmlFor="name">Full name</Label>
<Input id="name" placeholder="Ada Lovelace" />
<HelperText>Shown as it appears on your ID.</HelperText>`,
    },
    {
      slug: 'input',
      title: 'Input / Textarea',
      description: 'Text inputs and multi-line textareas with sizes and states.',
      Example: () => (
        <Preview>
          <div className="w-64 space-y-3">
            <Input placeholder="Standard input" />
            <Input size="sm" placeholder="Small input" />
            <Input state="error" placeholder="Error state" />
            <Textarea placeholder="Multi-line" rows={3} />
          </div>
        </Preview>
      ),
      usage: `import { Input, Textarea } from '@trikern/react'

<Input placeholder="Standard input" />
<Input state="error" placeholder="Error state" />
<Textarea placeholder="Multi-line" rows={3} />`,
    },
    {
      slug: 'kbd',
      title: 'Kbd',
      description: 'A keyboard-key badge, useful in shortcut hints.',
      Example: () => (
        <Preview>
          <div className="flex items-center gap-2">
            <Kbd>⌘</Kbd>
            <Kbd>K</Kbd>
            <span className="text-sm text-[color:var(--tk-text-secondary)]">Open command palette</span>
          </div>
        </Preview>
      ),
      usage: `import { Kbd } from '@trikern/react'

<Kbd>⌘</Kbd><Kbd>K</Kbd>`,
    },
    {
      slug: 'tooltip',
      title: 'Tooltip',
      description: 'A floating label on hover or focus.',
      Example: () => (
        <Preview>
          <div className="flex items-center gap-4">
            <Tooltip content="Saves your draft automatically" side="top">
              <Button variant="soft" size="sm">Hover me</Button>
            </Tooltip>
            <Tooltip content="Delete permanently" side="bottom">
              <IconButton variant="ghost" icon={Bin2} label="Delete" />
            </Tooltip>
          </div>
        </Preview>
      ),
      usage: `import { Tooltip } from '@trikern/react'

<Tooltip content="Saves your draft" side="top">
  <Button variant="soft">Hover me</Button>
</Tooltip>`,
    },
  ],
}
