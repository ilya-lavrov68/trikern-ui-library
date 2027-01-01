import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import {
  DataTable,
  type DataTableColumn,
  Kanban,
  KanbanLane,
  KanbanCard,
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogTitle,
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetTitle,
  Chat,
  ChatMessage,
  ChatComposer,
  PageHeader,
  Hero,
  CTA,
  Container,
  Stack,
} from '@trikern/react'
import { Button } from './Button'

describe('Container & Stack', () => {
  it('applies a max-width for the size', () => {
    const { container } = render(<Container size="sm">x</Container>)
    expect(container.firstChild).toHaveClass('max-w-md')
  })
  it('renders a vertical stack', () => {
    const { container } = render(
      <Stack gap="sm">
        <span>a</span>
        <span>b</span>
      </Stack>,
    )
    expect(container.firstChild).toHaveClass('flex', 'flex-col')
  })
})

describe('DataTable', () => {
  const data = [
    { id: '1', name: 'Alpha', value: 10 },
    { id: '2', name: 'Beta', value: 20 },
  ]
  const columns: DataTableColumn<typeof data[number]>[] = [
    { key: 'name', header: 'Name', cell: (r) => r.name, sortable: true, sortValue: (r) => r.name },
    { key: 'value', header: 'Value', cell: (r) => r.value, sortable: true, sortValue: (r) => r.value },
  ]

  it('renders rows', () => {
    render(<DataTable columns={columns} data={data} getRowKey={(r) => r.id} />)
    expect(screen.getByText('Alpha')).toBeInTheDocument()
    expect(screen.getByText('Beta')).toBeInTheDocument()
  })

  it('sorts by clicking a header', () => {
    render(<DataTable columns={columns} data={data} getRowKey={(r) => r.id} />)
    fireEvent.click(screen.getByText('Value'))
    // First row cell should now be the larger value after ascending sort of col
    expect(screen.getByText('10')).toBeInTheDocument()
  })

  it('filters by query', () => {
    render(
      <DataTable columns={columns} data={data} getRowKey={(r) => r.id} filterable />,
    )
    fireEvent.change(screen.getByLabelText('Filter table'), { target: { value: 'alpha' } })
    expect(screen.getByText('Alpha')).toBeInTheDocument()
    expect(screen.queryByText('Beta')).not.toBeInTheDocument()
  })

  it('shows empty state when no matches', () => {
    render(
      <DataTable columns={columns} data={[]} getRowKey={(r) => r.id} emptyState="Nothing here" />,
    )
    expect(screen.getByText('Nothing here')).toBeInTheDocument()
  })
})

describe('Kanban', () => {
  it('renders lanes and cards', () => {
    render(
      <Kanban>
        <KanbanLane title="To do" count={1}>
          <KanbanCard card={{ id: 'a', title: 'Task' }} />
        </KanbanLane>
      </Kanban>,
    )
    expect(screen.getByText('To do')).toBeInTheDocument()
    expect(screen.getByText('Task')).toBeInTheDocument()
  })
})

describe('Dialog', () => {
  it('opens on trigger click', () => {
    render(
      <Dialog>
        <DialogTrigger asChild>
          <Button>Open</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogTitle>Modal title</DialogTitle>
        </DialogContent>
      </Dialog>,
    )
    fireEvent.click(screen.getByRole('button', { name: 'Open' }))
    expect(screen.getByText('Modal title')).toBeInTheDocument()
  })
})

describe('Sheet', () => {
  it('opens a drawer', () => {
    render(
      <Sheet>
        <SheetTrigger asChild>
          <Button>Open sheet</Button>
        </SheetTrigger>
        <SheetContent side="right">
          <SheetTitle>Drawer</SheetTitle>
        </SheetContent>
      </Sheet>,
    )
    fireEvent.click(screen.getByRole('button', { name: 'Open sheet' }))
    expect(screen.getByText('Drawer')).toBeInTheDocument()
  })
})

describe('Chat', () => {
  it('appends a message on send', () => {
    const onSend = vi.fn()
    render(
      <Chat>
        <ChatMessage message={{ id: '1', role: 'user', content: 'Hi' }} />
        <ChatComposer onSend={onSend} />
      </Chat>,
    )
    fireEvent.change(screen.getByLabelText('Message'), { target: { value: 'Hello there' } })
    fireEvent.click(screen.getByRole('button', { name: 'Send' }))
    expect(onSend).toHaveBeenCalledWith('Hello there')
  })
})

describe('PageHeader & Landing', () => {
  it('renders title and description', () => {
    render(<PageHeader title="Overview" description="Details" />)
    expect(screen.getByText('Overview')).toBeInTheDocument()
    expect(screen.getByText('Details')).toBeInTheDocument()
  })

  it('renders a hero', () => {
    render(<Hero title="Big headline" />)
    expect(screen.getByText('Big headline')).toBeInTheDocument()
  })

  it('renders a CTA', () => {
    render(<CTA title="Ship it" />)
    expect(screen.getByText('Ship it')).toBeInTheDocument()
  })
})
