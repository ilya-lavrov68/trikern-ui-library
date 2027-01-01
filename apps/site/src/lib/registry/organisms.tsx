import {
  Sidebar,
  SidebarSection,
  SidebarNavItem,
  SidebarBrand,
  SidebarFooter,
  Navbar,
  NavbarBrand,
  NavbarNav,
  NavbarLink,
  NavbarActions,
  PageHeader,
  SectionHeader,
  Footer,
  DataTable,
  Kanban,
  KanbanLane,
  KanbanCard,
  Chat,
  ChatMessage,
  AIThinking,
  ChatComposer,
  Wallet,
  WalletActions,
  TransactionRow,
  IntegrationCard,
  IntegrationGrid,
  Button,
  Badge,
} from '@trikern/react'
import { HomeIcon, StarIcon, FolderIcon, BoxIcon } from '@solar-icons/react/linear'
import type { Category } from './types'
import { Preview } from './types'

export const organisms: Category = {
  id: 'organisms',
  title: 'Organisms',
  description: 'Large composed blocks: navigation shells, tables, boards, chat and wallet.',
  entries: [
    {
      slug: 'sidebar',
      title: 'Sidebar',
      description: 'A glass navigation rail with brand, sections and a footer.',
      Example: () => (
        <Preview>
          <div className="w-64">
            <Sidebar>
              <SidebarBrand />
              <SidebarSection>
                <SidebarNavItem href="#" active><HomeIcon size={18} /> Home</SidebarNavItem>
                <SidebarNavItem href="#"><StarIcon size={18} /> Starred</SidebarNavItem>
              </SidebarSection>
              <SidebarFooter>
                <Button variant="ghost" size="sm" className="w-full">Sign out</Button>
              </SidebarFooter>
            </Sidebar>
          </div>
        </Preview>
      ),
      usage: `<Sidebar>
  <SidebarBrand />
  <SidebarSection>
    <SidebarNavItem href="#" active>Home</SidebarNavItem>
  </SidebarSection>
  <SidebarFooter>...</SidebarFooter>
</Sidebar>`,
    },
    {
      slug: 'navbar',
      title: 'Navbar',
      description: 'A top app bar with brand, links and actions.',
      Example: () => (
        <Preview>
          <div className="w-full">
            <Navbar>
              <NavbarBrand />
              <NavbarNav>
                <NavbarLink href="#">Dashboard</NavbarLink>
                <NavbarLink href="#">Projects</NavbarLink>
              </NavbarNav>
              <NavbarActions>
                <Button variant="primary" size="sm">New</Button>
              </NavbarActions>
            </Navbar>
          </div>
        </Preview>
      ),
      usage: `<Navbar>
  <NavbarBrand />
  <NavbarNav>
    <NavbarLink href="#">Dashboard</NavbarLink>
  </NavbarNav>
  <NavbarActions><Button>New</Button></NavbarActions>
</Navbar>`,
    },
    {
      slug: 'page-header',
      title: 'PageHeader',
      description: 'A title/description block with actions, and section headers.',
      Example: () => (
        <Preview>
          <div className="w-96 space-y-6">
            <PageHeader
              title="Projects"
              description="Manage and track all of your projects."
              actions={<Button variant="primary" size="sm">New project</Button>}
            />
            <SectionHeader title="Recent" description="Your latest activity" />
          </div>
        </Preview>
      ),
      usage: `<PageHeader
  title="Projects"
  description="Manage your projects."
  actions={<Button>New project</Button>}
/>
<SectionHeader title="Recent" />`,
    },
    {
      slug: 'footer',
      title: 'Footer',
      description: 'A site footer with links and meta.',
      Example: () => (
        <Preview>
          <div className="w-96">
            <Footer>
              <p className="text-sm text-[color:var(--tk-text-secondary)]">
                Trikern UI — matte-glass components for React & React Native.
              </p>
              <p className="mt-1 text-xs text-[color:var(--tk-text-tertiary)]">MIT Licensed</p>
            </Footer>
          </div>
        </Preview>
      ),
      usage: `<Footer>
  <p>© 2026 Trikern UI</p>
</Footer>`,
    },
    {
      slug: 'data-table',
      title: 'DataTable',
      description: 'A sortable, filterable table from columns and rows.',
      Example: () => {
        type Row = { name: string; role: string; status: string }
        const data: Row[] = [
          { name: 'Ada Lovelace', role: 'Engineer', status: 'Active' },
          { name: 'Grace Hopper', role: 'Lead', status: 'Active' },
          { name: 'Lin Torvalds', role: 'Maintainer', status: 'Away' },
        ]
        return (
          <Preview>
            <div className="w-96">
              <DataTable
                columns={[
                  { key: 'name', header: 'Name', cell: (r) => r.name, sortable: true },
                  { key: 'role', header: 'Role', cell: (r) => r.role },
                  { key: 'status', header: 'Status', cell: (r) => <Badge variant="soft">{r.status}</Badge> },
                ]}
                data={data}
                getRowKey={(row) => row.name}
              />
            </div>
          </Preview>
        )
      },
      usage: `<DataTable
  columns={[
    { key: 'name', header: 'Name', cell: (r) => r.name, sortable: true },
  ]}
  data={rows}
/>`,
    },
    {
      slug: 'kanban',
      title: 'Kanban',
      description: 'A lane-based task board composed of lanes and cards.',
      Example: () => (
        <Preview>
          <Kanban>
            <KanbanLane title="To do">
              <KanbanCard card={{ id: '1', title: 'Design tokens', priority: 'medium' }} />
              <KanbanCard card={{ id: '2', title: 'Onboarding flow', priority: 'high' }} />
            </KanbanLane>
            <KanbanLane title="Done">
              <KanbanCard card={{ id: '3', title: 'Glass primitive', priority: 'low' }} />
            </KanbanLane>
          </Kanban>
        </Preview>
      ),
      usage: `<Kanban>
  <KanbanLane title="To do">
    <KanbanCard card={{ id: '1', title: 'Design tokens', priority: 'medium' }} />
  </KanbanLane>
</Kanban>`,
    },
    {
      slug: 'chat',
      title: 'Chat',
      description: 'A conversation view with messages, AI thinking and a composer.',
      Example: () => (
        <Preview>
          <div className="w-96">
            <Chat>
              <ChatMessage message={{ id: '1', role: 'user', content: 'Summarise the latest changes.' }} />
              <AIThinking label="Thinking…" />
              <ChatMessage message={{ id: '2', role: 'assistant', content: 'Added gradient tokens and a new brand-reference set.' }} />
              <ChatComposer placeholder="Type a message…" />
            </Chat>
          </div>
        </Preview>
      ),
      usage: `<Chat>
  <ChatMessage message={{ id: '1', role: 'user', content: 'Hello' }} />
  <AIThinking label="Thinking…" />
  <ChatComposer placeholder="Type a message…" />
</Chat>`,
    },
    {
      slug: 'wallet',
      title: 'Wallet',
      description: 'A balance card with action buttons and transaction rows.',
      Example: () => (
        <Preview>
          <div className="w-96 space-y-4">
            <Wallet balance="12,480.75" currency="USD" change={{ value: "+2.4%", positive: true }} />
            <WalletActions />
            <div className="flex flex-col gap-1.5">
              <TransactionRow title="Salary" description="Acme Corp" amount="+4,200.00" positive time="Today" />
              <TransactionRow title="Subscription" description="Pro plan" amount="-19.00" time="Yesterday" />
            </div>
          </div>
        </Preview>
      ),
      usage: `<Wallet balance="12,480.75" currency="USD" change={{ value: "+2.4%", positive: true }} />
<WalletActions />
<TransactionRow title="Salary" amount="+4,200.00" positive />`,
    },
    {
      slug: 'integration-card',
      title: 'IntegrationCard',
      description: 'A connectable service card with icon, status and action.',
      Example: () => (
        <Preview>
          <IntegrationGrid>
            <IntegrationCard
              icon={<BoxIcon size={22} />}
              name="Stripe"
              description="Accept payments worldwide."
              status="connected"
            />
            <IntegrationCard
              icon={<FolderIcon size={22} />}
              name="GitHub"
              description="Sync repositories and deploys."
              status="disconnected"
            />
            <IntegrationCard
              icon={<StarIcon size={22} />}
              name="Slack"
              description="Send notifications to channels."
              status="beta"
            />
          </IntegrationGrid>
        </Preview>
      ),
      usage: `<IntegrationCard
  icon={<BoxIcon />}
  name="Stripe"
  description="Accept payments."
  status="connected"
/>`,
    },
  ],
}
