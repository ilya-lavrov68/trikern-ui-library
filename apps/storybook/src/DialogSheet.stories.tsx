import type { Meta, StoryObj } from '@storybook/react-vite'
import * as React from 'react'
import {
  Dialog,
  DialogTrigger,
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
  SheetDescription,
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogAction,
  AlertDialogCancel,
  Button,
} from '@trikern/react'

const meta: Meta = {
  title: 'Organisms/Dialog & Sheet',
  parameters: { layout: 'padded' },
}

export default meta
type Story = StoryObj

export const DialogVariants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      <DialogTrigger asChild>
        <Button>Open glass dialog</Button>
      </DialogTrigger>
      <Dialog open>
        <DialogContent variant="glass">
          <DialogHeader>
            <DialogTitle>Matte-glass dialog</DialogTitle>
            <DialogDescription>
              Radix-powered modal with blur and noise texture, focus-trapped.
            </DialogDescription>
          </DialogHeader>
          <p className="mt-2 text-sm text-[color:var(--tk-text-secondary)]">
            This surface uses the glass variant with the scrim overlay behind it.
          </p>
          <DialogFooter>
            <Button variant="ghost">Cancel</Button>
            <Button>Confirm</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  ),
}

export const SheetVariants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      <SheetTrigger asChild>
        <Button>Open right sheet</Button>
      </SheetTrigger>
      <Sheet open>
        <SheetContent side="right">
          <SheetHeader>
            <SheetTitle>Filters</SheetTitle>
            <SheetDescription>Slide-in drawer for filtering content.</SheetDescription>
          </SheetHeader>
          <div className="mt-4 flex flex-col gap-3">
            {['All', 'Active', 'Archived'].map((f) => (
              <label key={f} className="flex items-center gap-2 text-sm">
                <input type="checkbox" defaultChecked={f === 'Active'} className="accent-[color:var(--tk-primary)]" />
                {f}
              </label>
            ))}
          </div>
        </SheetContent>
      </Sheet>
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
