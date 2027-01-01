import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Tabs, TabsList, TabsTrigger, TabsContent, Accordion, AccordionItem, AccordionHeader, AccordionTrigger, AccordionContent } from '@trikern/react'

const meta: Meta = {
  title: 'Molecules/Tabs & Accordion',
  parameters: { layout: 'padded' },
}

export default meta
type Story = StoryObj

export const TabsPill: Story = {
  render: () => (
    <Tabs defaultValue="overview" className="w-full max-w-md">
      <TabsList>
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="analytics">Analytics</TabsTrigger>
        <TabsTrigger value="settings">Settings</TabsTrigger>
      </TabsList>
      <TabsContent value="overview" className="rounded-[var(--radius-lg)] border border-[color:var(--tk-border)] p-4 text-sm text-[color:var(--tk-text-secondary)]">
        A high-level summary of your account.
      </TabsContent>
      <TabsContent value="analytics" className="rounded-[var(--radius-lg)] border border-[color:var(--tk-border)] p-4 text-sm text-[color:var(--tk-text-secondary)]">
        Detailed metrics and trends over time.
      </TabsContent>
      <TabsContent value="settings" className="rounded-[var(--radius-lg)] border border-[color:var(--tk-border)] p-4 text-sm text-[color:var(--tk-text-secondary)]">
        Manage your preferences and integrations.
      </TabsContent>
    </Tabs>
  ),
}

export const TabsLine: Story = {
  render: () => (
    <Tabs defaultValue="tab1" variant="line" className="w-full max-w-md">
      <TabsList>
        <TabsTrigger value="tab1">First</TabsTrigger>
        <TabsTrigger value="tab2">Second</TabsTrigger>
        <TabsTrigger value="tab3">Third</TabsTrigger>
      </TabsList>
      <TabsContent value="tab1" className="text-sm text-[color:var(--tk-text-secondary)]">
        First panel content.
      </TabsContent>
      <TabsContent value="tab2" className="text-sm text-[color:var(--tk-text-secondary)]">
        Second panel content.
      </TabsContent>
      <TabsContent value="tab3" className="text-sm text-[color:var(--tk-text-secondary)]">
        Third panel content.
      </TabsContent>
    </Tabs>
  ),
}

export const AccordionDefault: Story = {
  render: () => (
    <Accordion type="single" collapsible className="w-full max-w-lg">
      <AccordionItem value="item-1">
        <AccordionHeader>
          <AccordionTrigger>What is Trikern UI?</AccordionTrigger>
        </AccordionHeader>
        <AccordionContent>
          Trikern UI is a flat matte-glass component library built for React 19, TypeScript,
          and Tailwind CSS v4 — large, generous, and accessible.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionHeader>
          <AccordionTrigger>Is it accessible?</AccordionTrigger>
        </AccordionHeader>
        <AccordionContent>
          Yes. It targets WCAG 2.2 AA with full keyboard navigation, focus management,
          and ARIA semantics across every component.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-3">
        <AccordionHeader>
          <AccordionTrigger>Can I theme it?</AccordionTrigger>
        </AccordionHeader>
        <AccordionContent>
          Absolutely — light and dark themes are built in via CSS variables and a
          ThemeProvider, with system-preference detection and a manual toggle.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
}

export const AccordionGlass: Story = {
  render: () => (
    <Accordion type="multiple" variant="glass" className="w-full max-w-lg">
      <AccordionItem value="g1">
        <AccordionHeader>
          <AccordionTrigger>First section</AccordionTrigger>
        </AccordionHeader>
        <AccordionContent>Glass-styled accordion content.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="g2">
        <AccordionHeader>
          <AccordionTrigger>Second section</AccordionTrigger>
        </AccordionHeader>
        <AccordionContent>Multiple sections can be open at once.</AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
}

export const AccordionControlled: Story = {
  render: () => {
    const [open, setOpen] = useState('c1')
    return (
      <Accordion
        type="single"
        value={open}
        onValueChange={setOpen}
        className="w-full max-w-lg"
      >
        <AccordionItem value="c1">
          <AccordionHeader>
            <AccordionTrigger>Controlled section</AccordionTrigger>
          </AccordionHeader>
          <AccordionContent>This accordion is fully controlled.</AccordionContent>
        </AccordionItem>
      </Accordion>
    )
  },
}
