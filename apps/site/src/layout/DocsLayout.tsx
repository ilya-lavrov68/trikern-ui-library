import { Outlet } from 'react-router-dom'
import { Popover, PopoverTrigger, PopoverContent, PopoverClose, IconButton } from '@trikern/react'
import { BookIcon } from '@solar-icons/react/linear'
import { DocsSidebar } from './DocsSidebar'

/** Mobile-only bar that opens the docs navigation as a top popover. */
function MobileDocsNav() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <IconButton
          variant="soft"
          size="sm"
          icon={BookIcon}
          label="Contents"
          className="lg:hidden"
        />
      </PopoverTrigger>
      <PopoverContent variant="glass" hideArrow align="start" sideOffset={8} className="w-64 max-h-[70vh] overflow-y-auto">
        <PopoverClose asChild>
          <div className="p-1">
            <DocsSidebar />
          </div>
        </PopoverClose>
      </PopoverContent>
    </Popover>
  )
}

export function DocsLayout() {
  return (
    <div className="mx-auto flex max-w-6xl gap-8 px-4 sm:px-6">
      <aside className="sticky top-20 hidden h-fit w-60 shrink-0 lg:block">
        <DocsSidebar />
      </aside>

      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-3 py-4 lg:hidden">
          <MobileDocsNav />
        </div>
        <Outlet />
      </div>
    </div>
  )
}
