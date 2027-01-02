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
  Button,
} from '@trikern/react'
import type { Category } from './types'
import { Preview } from './types'

export const patterns: Category = {
  id: 'patterns',
  title: 'Patterns',
  description: 'Overlays and drawers built on top of the atoms.',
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
  ],
}
