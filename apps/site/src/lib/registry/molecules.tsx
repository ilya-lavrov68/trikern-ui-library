import { useState } from 'react'
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardBody,
  CardFooter,
  Button,
  ButtonGroup,
  ToggleGroup,
  SegmentedControl,
  Alert,
  EmptyState,
  Stat,
  Breadcrumb,
  Pagination,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  Accordion,
  AccordionItem,
  AccordionHeader,
  AccordionTrigger,
  AccordionContent,
  DropdownMenu,
  DropdownMenuLabel,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  Select,
  SelectGroup,
  SelectLabel,
  SelectItem,
  ToastProvider,
  Toaster,
  useToast,
  InputGroup,
  InputGroupAddon,
  SearchField,
  CommandPalette,
  Input,
} from '@trikern/react'
import {
  SettingsIcon,
  DownloadIcon,
  ShareIcon,
  TrashBin2Icon,
  FolderIcon,
  StarIcon,
  MagnifierIcon,
} from '@solar-icons/react/linear'
import type { Category } from './types'
import { Preview, SectionLabel } from './types'

export const molecules: Category = {
  id: 'molecules',
  title: 'Molecules',
  description: 'Small compositions of atoms: cards, menus, tabs, alerts and search.',
  entries: [
    {
      slug: 'card',
      title: 'Card',
      description: 'A raised surface with header, body and footer slots.',
      Example: () => (
        <Preview>
          <Card className="w-80">
            <CardHeader>
              <CardTitle>Project overview</CardTitle>
              <CardDescription>Status and next steps for Q1.</CardDescription>
            </CardHeader>
            <CardBody>
              <p className="text-sm text-[color:var(--tk-text-secondary)]">
                4 of 12 milestones completed. On track to ship by March.
              </p>
            </CardBody>
            <CardFooter>
              <ButtonGroup>
                <Button variant="ghost" size="sm">Cancel</Button>
                <Button variant="primary" size="sm">Continue</Button>
              </ButtonGroup>
            </CardFooter>
          </Card>
        </Preview>
      ),
      usage: `import { Card, CardHeader, CardTitle, CardBody, CardFooter } from '@trikern/react'

<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
    <CardDescription>Subtitle</CardDescription>
  </CardHeader>
  <CardBody>Content</CardBody>
  <CardFooter>Actions</CardFooter>
</Card>`,
    },
    {
      slug: 'button-group',
      title: 'ButtonGroup',
      description: 'A group of related actions, horizontal or vertical.',
      Example: () => (
        <Preview>
          <SectionLabel>Horizontal</SectionLabel>
          <ButtonGroup>
            <Button variant="secondary" size="sm">Save</Button>
            <Button variant="secondary" size="sm">Duplicate</Button>
            <Button variant="primary" size="sm">Publish</Button>
          </ButtonGroup>
        </Preview>
      ),
      usage: `import { Button, ButtonGroup } from '@trikern/react'

<ButtonGroup>
  <Button variant="secondary">Save</Button>
  <Button variant="primary">Publish</Button>
</ButtonGroup>`,
    },
    {
      slug: 'toggle-group',
      title: 'ToggleGroup',
      description: 'A single- or multi-select segmented control.',
      Example: () => {
        const [view, setView] = useState('grid')
        return (
          <Preview>
            <ToggleGroup value={view} onValueChange={setView}>
              <button value="grid">Grid</button>
              <button value="list">List</button>
              <button value="map">Map</button>
            </ToggleGroup>
          </Preview>
        )
      },
      usage: `const [view, setView] = useState('grid')
<ToggleGroup value={view} onValueChange={setView}>
  <button value="grid">Grid</button>
  <button value="list">List</button>
</ToggleGroup>`,
    },
    {
      slug: 'segmented-control',
      title: 'SegmentedControl',
      description: 'A labelled segmented selector with options.',
      Example: () => {
        const [interval, setInterval] = useState('week')
        return (
          <Preview>
            <SegmentedControl
              value={interval}
              onValueChange={setInterval}
              options={[
                { value: 'day', label: 'Day' },
                { value: 'week', label: 'Week' },
                { value: 'month', label: 'Month' },
              ]}
            />
          </Preview>
        )
      },
      usage: `<SegmentedControl
  value={interval}
  onValueChange={setInterval}
  options={[
    { value: 'day', label: 'Day' },
    { value: 'week', label: 'Week' },
  ]}
/>`,
    },
    {
      slug: 'alert',
      title: 'Alert',
      description: 'A contextual banner with a title, body and optional dismiss.',
      Example: () => {
        const [open, setOpen] = useState(true)
        return (
          <Preview>
            <div className="w-96">
              {open && (
                <Alert variant="info" title="New version available" onDismiss={() => setOpen(false)}>
                  Version 0.2 is ready. Review the changelog to update.
                </Alert>
              )}
            </div>
          </Preview>
        )
      },
      usage: `<Alert variant="info" title="New version available" onDismiss={() => setOpen(false)}>
  Version 0.2 is ready.
</Alert>`,
    },
    {
      slug: 'empty-state',
      title: 'EmptyState',
      description: 'A friendly placeholder shown when there is nothing to display.',
      Example: () => (
        <Preview>
          <div className="w-96">
            <EmptyState
              icon={<FolderIcon size={22} />}
              title="No projects yet"
              description="Create your first project to get started."
              action={<Button variant="primary" size="sm">New project</Button>}
            />
          </div>
        </Preview>
      ),
      usage: `<EmptyState
  icon={<FolderIcon />}
  title="No projects yet"
  description="Create your first project."
  action={<Button variant="primary">New project</Button>}
/>`,
    },
    {
      slug: 'stat',
      title: 'Stat',
      description: 'A headline metric with an animated value and optional trend.',
      Example: () => (
        <Preview>
          <div className="flex gap-6">
            <Stat label="Monthly active" value={18420} trend={{ value: '+12%', positive: true }} />
            <Stat label="Bounce rate" value={3.2} decimals={1} suffix="%" trend={{ value: '-0.4%', positive: false }} />
          </div>
        </Preview>
      ),
      usage: `<Stat
  label="Monthly active"
  value={18420}
  trend={{ value: '+12%', positive: true }}
/>`,
    },
    {
      slug: 'breadcrumb',
      title: 'Breadcrumb',
      description: 'A path of links showing where the user is.',
      Example: () => (
        <Preview>
          <Breadcrumb
            items={[
              { label: 'Home', href: '/' },
              { label: 'Library', href: '/docs' },
              { label: 'Card' },
            ]}
          />
        </Preview>
      ),
      usage: `<Breadcrumb
  items={[
    { label: 'Home', href: '/' },
    { label: 'Library', href: '/docs' },
    { label: 'Card' },
  ]}
/>`,
    },
    {
      slug: 'pagination',
      title: 'Pagination',
      description: 'Page navigation with a current page and total count.',
      Example: () => {
        const [page, setPage] = useState(3)
        return (
          <Preview>
            <Pagination page={page} totalPages={8} onPageChange={setPage} />
          </Preview>
        )
      },
      usage: `const [page, setPage] = useState(3)
<Pagination page={page} totalPages={8} onPageChange={setPage} />`,
    },
    {
      slug: 'tabs',
      title: 'Tabs',
      description: 'Switch between panels of content.',
      Example: () => (
        <Preview>
          <Tabs defaultValue="overview" className="w-96">
            <TabsList>
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="activity">Activity</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>
            <TabsContent value="overview">
              <p className="text-sm text-[color:var(--tk-text-secondary)]">Project overview and stats.</p>
            </TabsContent>
            <TabsContent value="activity">
              <p className="text-sm text-[color:var(--tk-text-secondary)]">Recent activity feed.</p>
            </TabsContent>
            <TabsContent value="settings">
              <p className="text-sm text-[color:var(--tk-text-secondary)]">Configuration options.</p>
            </TabsContent>
          </Tabs>
        </Preview>
      ),
      usage: `<Tabs defaultValue="overview">
  <TabsList>
    <TabsTrigger value="overview">Overview</TabsTrigger>
    <TabsTrigger value="activity">Activity</TabsTrigger>
  </TabsList>
  <TabsContent value="overview">...</TabsContent>
</Tabs>`,
    },
    {
      slug: 'accordion',
      title: 'Accordion',
      description: 'A stack of collapsible sections.',
      Example: () => (
        <Preview>
          <Accordion type="single" collapsible className="w-96">
            <AccordionItem value="1">
              <AccordionHeader>
                <AccordionTrigger>What is Trikern UI?</AccordionTrigger>
              </AccordionHeader>
              <AccordionContent>
                A matte-glass component library for React 19 and React Native.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="2">
              <AccordionHeader>
                <AccordionTrigger>Does it support dark mode?</AccordionTrigger>
              </AccordionHeader>
              <AccordionContent>Yes — light and dark themes share the same tokens.</AccordionContent>
            </AccordionItem>
          </Accordion>
        </Preview>
      ),
      usage: `<Accordion type="single" collapsible>
  <AccordionItem value="1">
    <AccordionHeader>
      <AccordionTrigger>Question</AccordionTrigger>
    </AccordionHeader>
    <AccordionContent>Answer</AccordionContent>
  </AccordionItem>
</Accordion>`,
    },
    {
      slug: 'dropdown-menu',
      title: 'DropdownMenu',
      description: 'A menu that opens from a trigger.',
      Example: () => (
        <Preview>
          <DropdownMenu
            trigger={<Button variant="outline" size="sm">Actions</Button>}
          >
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <DropdownMenuGroup>
              <DropdownMenuItem><SettingsIcon className="h-4 w-4" /> Settings</DropdownMenuItem>
              <DropdownMenuItem><DownloadIcon className="h-4 w-4" /> Download</DropdownMenuItem>
              <DropdownMenuItem><ShareIcon className="h-4 w-4" /> Share</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem><TrashBin2Icon className="h-4 w-4" /> Delete</DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenu>
        </Preview>
      ),
      usage: `<DropdownMenu trigger={<Button variant="outline">Actions</Button>}>
  <DropdownMenuLabel>Actions</DropdownMenuLabel>
  <DropdownMenuGroup>
    <DropdownMenuItem><SettingsIcon /> Settings</DropdownMenuItem>
  </DropdownMenuGroup>
</DropdownMenu>`,
    },
    {
      slug: 'select',
      title: 'Select',
      description: 'A dropdown select built on Radix, with groups and labels.',
      Example: () => {
        const [value, setValue] = useState('react')
        return (
          <Preview>
            <Select
              value={value}
              onValueChange={setValue}
              placeholder="Pick a framework"
              aria-label="Framework"
              triggerClassName="w-64"
            >
              <SelectGroup>
                <SelectLabel>Frontend</SelectLabel>
                <SelectItem value="react">React</SelectItem>
                <SelectItem value="vue">Vue</SelectItem>
                <SelectItem value="svelte">Svelte</SelectItem>
              </SelectGroup>
            </Select>
          </Preview>
        )
      },
      usage: `<Select value={value} onValueChange={setValue} placeholder="Pick a framework">
  <SelectGroup>
    <SelectLabel>Frontend</SelectLabel>
    <SelectItem value="react">React</SelectItem>
  </SelectGroup>
</Select>`,
    },
    {
      slug: 'toast',
      title: 'Toast',
      description: 'Transient notifications pushed via useToast and rendered by Toaster.',
      Example: () => {
        return (
          <Preview>
            <ToastDemo />
          </Preview>
        )
      },
      usage: `const { toast } = useToast()
toast({ variant: 'success', title: 'Saved', description: 'Your changes are live.' })

// render <Toaster /> once at the app root`,
    },
    {
      slug: 'input-group',
      title: 'InputGroup / SearchField',
      description: 'Inputs with leading or trailing addons, plus a ready-made search field.',
      Example: () => (
        <Preview>
          <div className="w-96 space-y-3">
            <InputGroup>
              <InputGroupAddon position="start"><StarIcon className="h-4 w-4" /></InputGroupAddon>
              <Input placeholder="Favorite framework" />
            </InputGroup>
            <SearchField label="Search">
              <Input placeholder="Search…" aria-label="Search" />
            </SearchField>
          </div>
        </Preview>
      ),
      usage: `<InputGroup>
  <InputGroupAddon position="start"><StarIcon /></InputGroupAddon>
  <Input placeholder="Favorite framework" />
</InputGroup>

<SearchField label="Search">
  <Input placeholder="Search…" />
</SearchField>`,
    },
    {
      slug: 'command-palette',
      title: 'CommandPalette',
      description: 'A ⌘K-style command menu for quick actions.',
      Example: () => {
        const [open, setOpen] = useState(false)
        return (
          <Preview>
            <CommandPalette
              open={open}
              onOpenChange={setOpen}
              commands={[
                { id: 'new', label: 'New project', group: 'Actions', icon: <FolderIcon className="h-4 w-4" /> },
                { id: 'settings', label: 'Open settings', group: 'Actions', icon: <SettingsIcon className="h-4 w-4" /> },
                { id: 'star', label: 'Star a project', group: 'Recent', icon: <StarIcon className="h-4 w-4" /> },
                { id: 'search', label: 'Search everything', group: 'Recent', icon: <MagnifierIcon className="h-4 w-4" /> },
              ]}
            />
            <Button variant="soft" size="sm" onClick={() => setOpen(true)}>
              Open command palette
            </Button>
          </Preview>
        )
      },
      usage: `const [open, setOpen] = useState(false)
<CommandPalette
  open={open}
  onOpenChange={setOpen}
  commands={[{ id: 'new', label: 'New project', group: 'Actions' }]}
/>`,
    },
  ],
}

/** Toast example wrapped in its provider + toaster. */
function ToastDemo() {
  const { toast } = useToast()
  return (
    <ToastProvider>
      <div className="flex flex-col items-start gap-3">
        <Button
          variant="soft"
          size="sm"
          onClick={() => toast({ variant: 'success', title: 'Saved', description: 'Your changes are live.' })}
        >
          Show toast
        </Button>
        <Button
          variant="soft"
          size="sm"
          onClick={() => toast({ variant: 'info', title: 'Synced', description: 'All devices are up to date.' })}
        >
          Show info toast
        </Button>
      </div>
      <Toaster />
    </ToastProvider>
  )
}
