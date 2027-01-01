import type { Meta, StoryObj } from '@storybook/react-vite'
import * as React from 'react'
import {
  Container,
  Stack,
  Flex,
  Grid,
  AspectRatio,
  ScrollArea,
  Sidebar,
  SidebarBrand,
  SidebarSection,
  SidebarNavItem,
  SidebarFooter,
  Navbar,
  NavbarBrand,
  NavbarNav,
  NavbarLink,
  NavbarActions,
  PageHeader,
  SectionHeader,
  Footer,
  Button,
  Avatar,
} from '@trikern/react'
import {
  HomeIcon,
  ChartIcon,
  SettingsIcon,
  MagnifierIcon,
  BellIcon,
  ChevronLastIcon,
} from '@solar-icons/react/linear'

const meta: Meta = {
  title: 'Organisms/Layout & Navigation',
  parameters: { layout: 'padded' },
}

export default meta
type Story = StoryObj

export const LayoutHelpers: Story = {
  render: () => (
    <Stack gap="lg">
      <div className="rounded-[var(--radius-lg)] border border-[color:var(--tk-border)] p-6">
        <h3 className="mb-3 font-display text-sm font-semibold">Container (lg)</h3>
        <Container size="lg" className="rounded-[var(--radius-md)] bg-[color:var(--tk-surface-sunken)]/50 p-4">
          Max-width centered content.
        </Container>
      </div>
      <div className="rounded-[var(--radius-lg)] border border-[color:var(--tk-border)] p-6">
        <h3 className="mb-3 font-display text-sm font-semibold">Stack / Flex / Grid</h3>
        <Stack gap="sm">
          <Flex gap="sm" align="center">
            <span className="rounded-[var(--radius-md)] bg-[color:var(--tk-primary-soft)] px-3 py-1.5 text-sm text-[color:var(--tk-primary-soft-text)]">flex item</span>
            <span className="rounded-[var(--radius-md)] bg-[color:var(--tk-surface-raised)] px-3 py-1.5 text-sm">flex item</span>
          </Flex>
          <Grid cols={3} gap="sm">
            {[1, 2, 3].map((n) => (
              <div key={n} className="rounded-[var(--radius-md)] border border-[color:var(--tk-border)] p-3 text-center text-sm">{n}</div>
            ))}
          </Grid>
        </Stack>
      </div>
      <div className="rounded-[var(--radius-lg)] border border-[color:var(--tk-border)] p-6">
        <h3 className="mb-3 font-display text-sm font-semibold">AspectRatio & ScrollArea</h3>
        <Stack gap="sm">
          <AspectRatio ratio={16 / 9} className="bg-[color:var(--tk-surface-sunken)]/50">
            <div className="flex h-full items-center justify-center text-sm text-[color:var(--tk-text-tertiary)]">16:9</div>
          </AspectRatio>
          <ScrollArea maxHeight={140} className="rounded-[var(--radius-md)] border border-[color:var(--tk-border)] p-3">
            {Array.from({ length: 12 }).map((_, i) => (
              <p key={i} className="py-1 text-sm text-[color:var(--tk-text-secondary)]">Row {i + 1}</p>
            ))}
          </ScrollArea>
        </Stack>
      </div>
    </Stack>
  ),
}

export const SidebarStory: Story = {
  render: () => (
    <div className="flex h-[420px] overflow-hidden rounded-[var(--radius-xl)] border border-[color:var(--tk-border)]">
      <Sidebar>
        <SidebarBrand />
        <SidebarSection label="Workspace">
          <SidebarNavItem active icon={<HomeIcon className="h-4 w-4" />}>Dashboard</SidebarNavItem>
          <SidebarNavItem icon={<ChartIcon className="h-4 w-4" />}>Analytics</SidebarNavItem>
        </SidebarSection>
        <SidebarSection label="Settings">
          <SidebarNavItem icon={<SettingsIcon className="h-4 w-4" />}>Preferences</SidebarNavItem>
        </SidebarSection>
        <SidebarFooter>
          <div className="flex items-center gap-2 rounded-[var(--radius-md)] p-2">
            <Avatar size="sm" name="Ava">A</Avatar>
            <span className="text-sm">Ava Lee</span>
          </div>
        </SidebarFooter>
      </Sidebar>
      <div className="flex flex-1 flex-col items-center justify-center gap-2 text-center text-sm text-[color:var(--tk-text-tertiary)]">
        App content area
      </div>
    </div>
  ),
}

export const NavbarStory: Story = {
  render: () => (
    <div className="overflow-hidden rounded-[var(--radius-xl)] border border-[color:var(--tk-border)]">
      <Navbar>
        <NavbarBrand />
        <NavbarNav>
          <NavbarLink active>Product</NavbarLink>
          <NavbarLink>Pricing</NavbarLink>
          <NavbarLink>Docs</NavbarLink>
        </NavbarNav>
        <NavbarActions>
          <Button variant="ghost" size="icon" aria-label="Search">
            <MagnifierIcon className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" aria-label="Notifications">
            <BellIcon className="h-4 w-4" />
          </Button>
          <Avatar size="sm" name="Ava">A</Avatar>
        </NavbarActions>
      </Navbar>
      <div className="flex h-24 items-center justify-center text-sm text-[color:var(--tk-text-tertiary)]">
        Page content
      </div>
    </div>
  ),
}

export const PageHeaderStory: Story = {
  render: () => (
    <Stack gap="lg">
      <PageHeader
        breadcrumb={
          <nav className="flex items-center gap-1 text-sm text-[color:var(--tk-text-tertiary)]">
            <span>Workspace</span>
            <ChevronLastIcon className="h-3.5 w-3.5" />
            <span>Projects</span>
          </nav>
        }
        title="Project Overview"
        description="Track deliverables, milestones, and team activity across all projects."
        actions={<Button>New project</Button>}
      />
      <div className="rounded-[var(--radius-lg)] border border-[color:var(--tk-border)] p-6">
        <SectionHeader
          title="Recent activity"
          description="Latest updates from your team"
          action={<Button variant="ghost" size="sm">View all</Button>}
        />
      </div>
      <Footer
        links={
          <>
            <a className="text-sm text-[color:var(--tk-text-secondary)] hover:text-[color:var(--tk-text-primary)]">Privacy</a>
            <a className="text-sm text-[color:var(--tk-text-secondary)] hover:text-[color:var(--tk-text-primary)]">Terms</a>
            <a className="text-sm text-[color:var(--tk-text-secondary)] hover:text-[color:var(--tk-text-primary)]">Status</a>
          </>
        }
        copyright="© 2027 Trikern. All rights reserved."
      >
        <strong className="text-sm text-[color:var(--tk-text-primary)]">Trikern</strong>
        <span className="text-xs text-[color:var(--tk-text-tertiary)]">Matte-glass UI for modern products.</span>
      </Footer>
    </Stack>
  ),
}
