import type { Meta, StoryObj } from '@storybook/react-vite'
import * as React from 'react'
import {
  Combobox,
  Carousel,
  Stepper,
  Rating,
  List,
  ListItem,
  Timeline,
  TimelineItem,
  BottomNav,
  BottomNavItem,
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogHeader,
  AlertDialogFooter,
  DatePicker,
  Button,
} from '@trikern/react'
import {
  HomeIcon,
  UserIcon,
  BellIcon,
  ChartIcon,
  ShieldCheckIcon,
} from '@solar-icons/react/linear'

const meta: Meta = {
  title: 'Organisms/Expanded Blocks',
  parameters: { layout: 'padded' },
}

export default meta
type Story = StoryObj

const comboOptions = [
  { value: 'apple', label: 'Apple' },
  { value: 'banana', label: 'Banana' },
  { value: 'cherry', label: 'Cherry' },
  { value: 'date', label: 'Date' },
]

export const ComboboxStory: Story = {
  render: () => (
    <div className="w-full max-w-sm">
      <Combobox options={comboOptions} placeholder="Fruit…" />
    </div>
  ),
}

export const CarouselStory: Story = {
  render: () => (
    <Carousel autoplay={4000}>
      <div className="flex h-56 items-center justify-center bg-gradient-to-br from-[color:var(--tk-primary)] to-[color:var(--tk-primary-active)] text-white">Slide one</div>
      <div className="flex h-56 items-center justify-center bg-gradient-to-br from-[color:var(--tk-violet)] to-[color:var(--tk-primary)] text-white">Slide two</div>
      <div className="flex h-56 items-center justify-center bg-gradient-to-br from-[color:var(--tk-success)] to-[color:var(--tk-primary)] text-white">Slide three</div>
    </Carousel>
  ),
}

export const StepperStory: Story = {
  render: () => {
    const [current, setCurrent] = React.useState(0)
    return (
      <Stepper
        current={current}
        onStepChange={setCurrent}
        showDescription
        steps={[
          { title: 'Account', description: 'Your sign-in details' },
          { title: 'Profile', description: 'Personal information' },
          { title: 'Preferences', description: 'Tune your workspace' },
        ]}
      />
    )
  },
}

export const RatingStory: Story = {
  render: () => {
    const [val, setVal] = React.useState(3)
    return (
      <div className="flex flex-col gap-4">
        <Rating value={val} onChange={setVal} size="lg" />
        <Rating value={4} readOnly />
      </div>
    )
  },
}

export const ListStory: Story = {
  render: () => (
    <List className="w-full max-w-sm">
      <ListItem interactive leading={<HomeIcon className="h-4 w-4" />} trailing="new">Dashboard</ListItem>
      <ListItem interactive leading={<UserIcon className="h-4 w-4" />}>Account</ListItem>
      <ListItem interactive leading={<BellIcon className="h-4 w-4" />} trailing="3">Notifications</ListItem>
      <ListItem interactive leading={<ChartIcon className="h-4 w-4" />}>Analytics</ListItem>
    </List>
  ),
}

export const TimelineStory: Story = {
  render: () => (
    <Timeline className="w-full max-w-md">
      <TimelineItem item={{ id: '1', title: 'Deployed v2.4', description: 'Released to production', time: '2h ago', status: 'success' }} />
      <TimelineItem item={{ id: '2', title: 'Feature flag enabled', description: 'New checkout flow is live', time: '5h ago', status: 'info', icon: <ShieldCheckIcon className="h-3.5 w-3.5" /> }} />
      <TimelineItem item={{ id: '3', title: 'Build failed', description: 'Retrying CI pipeline', time: '1d ago', status: 'danger' }} />
    </Timeline>
  ),
}

export const BottomNavStory: Story = {
  render: () => (
    <div className="relative h-72 overflow-hidden rounded-[var(--radius-xl)] border border-[color:var(--tk-border)]">
      <div className="flex h-full items-center justify-center text-sm text-[color:var(--tk-text-tertiary)]">
        Screen content
      </div>
      <BottomNav>
        <BottomNavItem active icon={<HomeIcon className="h-5 w-5" />} label="Home" />
        <BottomNavItem icon={<ChartIcon className="h-5 w-5" />} label="Stats" />
        <BottomNavItem icon={<BellIcon className="h-5 w-5" />} label="Alerts" />
        <BottomNavItem icon={<UserIcon className="h-5 w-5" />} label="Me" />
      </BottomNav>
    </div>
  ),
}

export const AlertDialogStory: Story = {
  render: () => (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="destructive">Delete project</Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete this project?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. All data tied to this project will be permanently removed.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction destructive>Delete</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  ),
}

export const DatePickerStory: Story = {
  render: () => {
    const [date, setDate] = React.useState<string | undefined>(undefined)
    return (
      <div className="w-full max-w-sm">
        <DatePicker value={date} onChange={setDate} />
        <p className="mt-2 text-sm text-[color:var(--tk-text-secondary)]">Selected: {date ?? 'none'}</p>
      </div>
    )
  },
}
