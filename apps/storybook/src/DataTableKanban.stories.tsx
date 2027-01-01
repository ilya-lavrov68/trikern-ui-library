import type { Meta, StoryObj } from '@storybook/react-vite'
import * as React from 'react'
import {
  DataTable,
  type DataTableColumn,
  Kanban,
  KanbanLane,
  KanbanCard,
  Badge,
  Avatar,
} from '@trikern/react'

const meta: Meta = {
  title: 'Organisms/Data Table & Kanban',
  parameters: { layout: 'padded' },
}

export default meta
type Story = StoryObj

const rows = [
  { id: '1', name: 'Aurora', owner: 'Ava Lee', status: 'active', revenue: 1280 },
  { id: '2', name: 'Nimbus', owner: 'Mik Diaz', status: 'pending', revenue: 640 },
  { id: '3', name: 'Vertex', owner: 'Noa Kim', status: 'active', revenue: 2100 },
  { id: '4', name: 'Orbit', owner: 'Sam Ray', status: 'idle', revenue: 320 },
]

const columns: DataTableColumn<typeof rows[number]>[] = [
  { key: 'name', header: 'Project', cell: (r) => r.name, sortable: true, sortValue: (r) => r.name },
  { key: 'owner', header: 'Owner', cell: (r) => r.owner, sortable: true },
  {
    key: 'status',
    header: 'Status',
    cell: (r) => (
      <Badge variant={r.status === 'active' ? 'success' : r.status === 'pending' ? 'warning' : 'soft'}>
        {r.status}
      </Badge>
    ),
  },
  { key: 'revenue', header: 'Revenue', cell: (r) => `$${r.revenue.toLocaleString()}`, sortable: true, sortValue: (r) => r.revenue },
]

export const DataTableStory: Story = {
  render: () => (
    <div className="max-w-3xl">
      <DataTable
        columns={columns}
        data={rows}
        filterable
        filterPlaceholder="Filter projects…"
        getRowKey={(r) => r.id}
      />
    </div>
  ),
}

const lanes = [
  {
    id: 'todo',
    title: 'To do',
    cards: [
      { id: 'a', title: 'Design landing hero', description: 'Wire up Hero + Bento blocks', priority: 'medium' as const, tags: <Badge variant="soft">design</Badge>, assignee: <Avatar size="sm" name="Ava">A</Avatar> },
      { id: 'b', title: 'API integration', description: 'Connect the wallet endpoints', priority: 'high' as const },
    ],
  },
  {
    id: 'doing',
    title: 'In progress',
    cards: [
      { id: 'c', title: 'Command palette', description: '⌘K keyboard flow', priority: 'high' as const, assignee: <Avatar size="sm" name="Mik">M</Avatar> },
    ],
  },
  {
    id: 'done',
    title: 'Done',
    cards: [
      { id: 'd', title: 'Theme tokens', description: 'Light + dark palette', priority: 'low' as const },
    ],
  },
]

export const KanbanStory: Story = {
  render: () => (
    <Kanban>
      {lanes.map((lane) => (
        <KanbanLane key={lane.id} title={lane.title} count={lane.cards.length}>
          {lane.cards.map((card) => (
            <KanbanCard key={card.id} card={card} />
          ))}
        </KanbanLane>
      ))}
    </Kanban>
  ),
}
