import { useState } from 'react'
import {
  Dialog,
  DialogTrigger,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  Popover,
  PopoverTrigger,
  PopoverContent,
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogAction,
  AlertDialogCancel,
  Combobox,
  Carousel,
  Stepper,
  Rating,
  List,
  ListItem,
  Timeline,
  TimelineItem,
  DatePicker,
  Button,
} from '@trikern/react'
import type { Category } from './types'
import { Preview } from './types'

export const patterns: Category = {
  id: 'patterns',
  title: 'Patterns',
  description: 'Overlays, drawers, pickers and content patterns built on top of the atoms.',
  entries: [
    {
      slug: 'dialog',
      title: 'Dialog',
      description: 'A modal overlay for focused interactions.',
      Example: () => (
        <Preview>
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="primary" size="sm">Open dialog</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Invite teammate</DialogTitle>
                <DialogDescription>Send an invitation to collaborate on this project.</DialogDescription>
              </DialogHeader>
              <p className="text-sm text-[color:var(--tk-text-secondary)]">
                Enter their email and they will receive an invite link.
              </p>
              <DialogFooter>
                <DialogClose asChild>
                  <Button variant="ghost" size="sm">Cancel</Button>
                </DialogClose>
                <DialogClose asChild>
                  <Button variant="primary" size="sm">Send invite</Button>
                </DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </Preview>
      ),
      usage: `<Dialog>
  <DialogTrigger asChild><Button>Open</Button></DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Title</DialogTitle>
      <DialogDescription>Subtitle</DialogDescription>
    </DialogHeader>
    <DialogFooter>
      <DialogClose asChild><Button variant="ghost">Cancel</Button></DialogClose>
    </DialogFooter>
  </DialogContent>
</Dialog>`,
    },
    {
      slug: 'sheet',
      title: 'Sheet',
      description: 'A side drawer that slides in, on any side.',
      Example: () => (
        <Preview>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="sm">Open sheet</Button>
            </SheetTrigger>
            <SheetContent side="right">
              <SheetHeader>
                <SheetTitle>Filters</SheetTitle>
              </SheetHeader>
              <div className="mt-4 flex flex-col gap-3 text-sm text-[color:var(--tk-text-secondary)]">
                <p>Sort by date, name or status.</p>
                <p>Apply filters to narrow the list.</p>
              </div>
            </SheetContent>
          </Sheet>
        </Preview>
      ),
      usage: `<Sheet>
  <SheetTrigger asChild><Button>Open</Button></SheetTrigger>
  <SheetContent side="right">
    <SheetHeader><SheetTitle>Filters</SheetTitle></SheetHeader>
    ...
  </SheetContent>
</Sheet>`,
    },
    {
      slug: 'popover',
      title: 'Popover',
      description: 'Floating content anchored to a trigger.',
      Example: () => (
        <Preview>
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="soft" size="sm">Open popover</Button>
            </PopoverTrigger>
            <PopoverContent variant="glass" hideArrow align="center" className="w-56">
              <div className="px-2 py-1.5 text-sm text-[color:var(--tk-text-secondary)]">
                Popovers anchor floating content without a modal scrim.
              </div>
            </PopoverContent>
          </Popover>
        </Preview>
      ),
      usage: `<Popover>
  <PopoverTrigger asChild><Button>Open</Button></PopoverTrigger>
  <PopoverContent variant="glass" align="center">
    Floating content
  </PopoverContent>
</Popover>`,
    },
    {
      slug: 'alert-dialog',
      title: 'AlertDialog',
      description: 'A modal for confirmations that require an explicit choice.',
      Example: () => (
        <Preview>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="destructive" size="sm">Delete project</Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Delete this project?</AlertDialogTitle>
                <AlertDialogDescription>
                  This action cannot be undone. All data will be permanently removed.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction>Delete</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </Preview>
      ),
      usage: `<AlertDialog>
  <AlertDialogTrigger asChild><Button variant="destructive">Delete</Button></AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>Are you sure?</AlertDialogTitle>
      <AlertDialogDescription>This cannot be undone.</AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogCancel>Cancel</AlertDialogCancel>
      <AlertDialogAction>Delete</AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>`,
    },
    {
      slug: 'combobox',
      title: 'Combobox',
      description: 'A searchable dropdown combining an input and a filtered menu.',
      Example: () => {
        const [value, setValue] = useState('')
        return (
          <Preview>
            <div className="w-64">
              <Combobox
                value={value}
                onValueChange={setValue}
                options={[
                  { value: 'react', label: 'React' },
                  { value: 'vue', label: 'Vue' },
                  { value: 'svelte', label: 'Svelte' },
                  { value: 'angular', label: 'Angular' },
                ]}
                placeholder="Search frameworks"
                aria-label="Framework"
              />
            </div>
          </Preview>
        )
      },
      usage: `<Combobox
  value={value}
  onValueChange={setValue}
  options={[{ value: 'react', label: 'React' }]}
  placeholder="Search…"
/>`,
    },
    {
      slug: 'carousel',
      title: 'Carousel',
      description: 'A slide carousel with optional autoplay, dots and arrows.',
      Example: () => (
        <Preview>
          <Carousel autoplay={0} className="w-96">
            <div className="flex h-32 items-center justify-center rounded-[var(--radius-lg)] bg-[color:var(--tk-primary-soft)] text-sm font-medium">Slide 1</div>
            <div className="flex h-32 items-center justify-center rounded-[var(--radius-lg)] bg-[color:var(--tk-primary-soft)] text-sm font-medium">Slide 2</div>
            <div className="flex h-32 items-center justify-center rounded-[var(--radius-lg)] bg-[color:var(--tk-primary-soft)] text-sm font-medium">Slide 3</div>
          </Carousel>
        </Preview>
      ),
      usage: `<Carousel autoplay={4000}>
  <div>Slide 1</div>
  <div>Slide 2</div>
  <div>Slide 3</div>
</Carousel>`,
    },
    {
      slug: 'stepper',
      title: 'Stepper',
      description: 'A horizontal progress indicator across a multi-step flow.',
      Example: () => {
        const [current, setCurrent] = useState(1)
        return (
          <Preview>
            <Stepper
              current={current}
              steps={[
                { title: 'Account' },
                { title: 'Profile' },
                { title: 'Confirm' },
              ]}
              onStepChange={setCurrent}
            />
          </Preview>
        )
      },
      usage: `const [current, setCurrent] = useState(1)
<Stepper
  current={current}
  onStepChange={setCurrent}
  steps={[{ title: 'Account' }, { title: 'Profile' }]}
/>`,
    },
    {
      slug: 'rating',
      title: 'Rating',
      description: 'A star rating, optionally interactive.',
      Example: () => {
        const [value, setValue] = useState(3)
        return (
          <Preview>
            <Rating value={value} onChange={setValue} />
            <Rating value={4} readOnly />
          </Preview>
        )
      },
      usage: `const [value, setValue] = useState(3)
<Rating value={value} onChange={setValue} />
<Rating value={4} readOnly />`,
    },
    {
      slug: 'list',
      title: 'List',
      description: 'A styled list for navigation, settings or content.',
      Example: () => (
        <Preview>
          <List className="w-80">
            <ListItem>Inbox <span className="ml-auto text-xs text-[color:var(--tk-text-tertiary)]">3</span></ListItem>
            <ListItem>Starred</ListItem>
            <ListItem>Archive</ListItem>
            <ListItem>Trash</ListItem>
          </List>
        </Preview>
      ),
      usage: `<List>
  <ListItem>Inbox</ListItem>
  <ListItem>Starred</ListItem>
</List>`,
    },
    {
      slug: 'timeline',
      title: 'Timeline',
      description: 'A vertical timeline of events.',
      Example: () => (
        <Preview>
          <Timeline className="w-96">
            <TimelineItem item={{ id: '1', title: 'Project created', time: '09:12', status: 'success' }} />
            <TimelineItem item={{ id: '2', title: 'First commit', time: '09:30', status: 'info' }} />
            <TimelineItem item={{ id: '3', title: 'Deployed to staging', time: '10:05', status: 'warning' }} />
          </Timeline>
        </Preview>
      ),
      usage: `<Timeline>
  <TimelineItem item={{ id: '1', title: 'Created', time: '09:12', status: 'success' }} />
</Timeline>`,
    },
    {
      slug: 'date-picker',
      title: 'DatePicker',
      description: 'A date input with a calendar popover.',
      Example: () => {
        const [date, setDate] = useState<string | undefined>(undefined)
        return (
          <Preview>
            <div className="w-64">
              <DatePicker
                value={date}
                onChange={setDate}
                placeholder="Pick a date"
                aria-label="Date"
              />
            </div>
          </Preview>
        )
      },
      usage: `const [date, setDate] = useState<string>()
<DatePicker value={date} onChange={setDate} placeholder="Pick a date" />`,
    },
  ],
}
