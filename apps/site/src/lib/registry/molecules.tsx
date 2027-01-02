import { useState } from 'react'
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardBody,
  CardFooter,
  Button,
  ButtonGroup,
  ToggleGroup,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  Accordion,
  AccordionItem,
  AccordionHeader,
  AccordionTrigger,
  AccordionContent,
  DropdownMenu,
  DropdownMenuLabel,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  Select,
  SelectGroup,
  SelectLabel,
  SelectItem,
} from '@trikern/react'
import {
  Settings,
  Download,
  Share,
  Bin2,
} from '@keyline-icons/react/fill'
import type { Category } from './types'
import { Preview, SectionLabel } from './types'

export const molecules: Category = {
  id: 'molecules',
  title: 'Molecules',
  description: 'Small compositions of atoms: cards, groups, tabs and menus.',
  entries: [
    {
      slug: 'card',
      title: 'Card',
      description: 'A raised surface with header, body and footer slots.',
      Example: () => (
        <Preview>
          <Card className="w-80">
            <CardHeader>
              <CardTitle>Project overview</CardTitle>
              <CardDescription>Status and next steps for Q1.</CardDescription>
            </CardHeader>
            <CardBody>
              <p className="text-sm text-[color:var(--tk-text-secondary)]">
                4 of 12 milestones completed. On track to ship by March.
              </p>
            </CardBody>
            <CardFooter>
              <ButtonGroup>
                <Button variant="ghost" size="sm">Cancel</Button>
                <Button variant="primary" size="sm">Continue</Button>
              </ButtonGroup>
            </CardFooter>
          </Card>
        </Preview>
      ),
      usage: `import { Card, CardHeader, CardTitle, CardBody, CardFooter } from '@trikern/react'

<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
    <CardDescription>Subtitle</CardDescription>
  </CardHeader>
  <CardBody>Content</CardBody>
  <CardFooter>Actions</CardFooter>
</Card>`,
    },
    {
      slug: 'button-group',
      title: 'ButtonGroup',
      description: 'A group of related actions, horizontal or vertical.',
      Example: () => (
        <Preview>
          <SectionLabel>Horizontal</SectionLabel>
          <ButtonGroup>
            <Button variant="secondary" size="sm">Save</Button>
            <Button variant="secondary" size="sm">Duplicate</Button>
            <Button variant="primary" size="sm">Publish</Button>
          </ButtonGroup>
        </Preview>
      ),
      usage: `import { Button, ButtonGroup } from '@trikern/react'

<ButtonGroup>
  <Button variant="secondary">Save</Button>
  <Button variant="primary">Publish</Button>
</ButtonGroup>`,
    },
    {
      slug: 'toggle-group',
      title: 'ToggleGroup',
      description: 'A single- or multi-select segmented control.',
      Example: () => {
        const [view, setView] = useState('grid')
        return (
          <Preview>
            <ToggleGroup value={view} onValueChange={setView}>
              <button value="grid">Grid</button>
              <button value="list">List</button>
              <button value="map">Map</button>
            </ToggleGroup>
          </Preview>
        )
      },
      usage: `const [view, setView] = useState('grid')
<ToggleGroup value={view} onValueChange={setView}>
  <button value="grid">Grid</button>
  <button value="list">List</button>
</ToggleGroup>`,
    },
    {
      slug: 'tabs',
      title: 'Tabs',
      description: 'Switch between panels of content.',
      Example: () => (
        <Preview>
          <Tabs defaultValue="overview" className="w-96">
            <TabsList>
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="activity">Activity</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>
            <TabsContent value="overview">
              <p className="text-sm text-[color:var(--tk-text-secondary)]">Project overview and stats.</p>
            </TabsContent>
            <TabsContent value="activity">
              <p className="text-sm text-[color:var(--tk-text-secondary)]">Recent activity feed.</p>
            </TabsContent>
            <TabsContent value="settings">
              <p className="text-sm text-[color:var(--tk-text-secondary)]">Configuration options.</p>
            </TabsContent>
          </Tabs>
        </Preview>
      ),
      usage: `<Tabs defaultValue="overview">
  <TabsList>
    <TabsTrigger value="overview">Overview</TabsTrigger>
    <TabsTrigger value="activity">Activity</TabsTrigger>
  </TabsList>
  <TabsContent value="overview">...</TabsContent>
</Tabs>`,
    },
    {
      slug: 'accordion',
      title: 'Accordion',
      description: 'A stack of collapsible sections.',
      Example: () => (
        <Preview>
          <Accordion type="single" collapsible className="w-96">
            <AccordionItem value="1">
              <AccordionHeader>
                <AccordionTrigger>What is Trikern UI?</AccordionTrigger>
              </AccordionHeader>
              <AccordionContent>
                A matte-glass component library for React 19 and React Native.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="2">
              <AccordionHeader>
                <AccordionTrigger>Does it support dark mode?</AccordionTrigger>
              </AccordionHeader>
              <AccordionContent>Yes — light and dark themes share the same tokens.</AccordionContent>
            </AccordionItem>
          </Accordion>
        </Preview>
      ),
      usage: `<Accordion type="single" collapsible>
  <AccordionItem value="1">
    <AccordionHeader>
      <AccordionTrigger>Question</AccordionTrigger>
    </AccordionHeader>
    <AccordionContent>Answer</AccordionContent>
  </AccordionItem>
</Accordion>`,
    },
    {
      slug: 'dropdown-menu',
      title: 'DropdownMenu',
      description: 'A menu that opens from a trigger.',
      Example: () => (
        <Preview>
          <DropdownMenu
            trigger={<Button variant="outline" size="sm">Actions</Button>}
          >
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <DropdownMenuGroup>
              <DropdownMenuItem><Settings className="h-4 w-4" /> Settings</DropdownMenuItem>
              <DropdownMenuItem><Download className="h-4 w-4" /> Download</DropdownMenuItem>
              <DropdownMenuItem><Share className="h-4 w-4" /> Share</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem><Bin2 className="h-4 w-4" /> Delete</DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenu>
        </Preview>
      ),
      usage: `<DropdownMenu trigger={<Button variant="outline">Actions</Button>}>
  <DropdownMenuLabel>Actions</DropdownMenuLabel>
  <DropdownMenuGroup>
    <DropdownMenuItem><Settings /> Settings</DropdownMenuItem>
  </DropdownMenuGroup>
</DropdownMenu>`,
    },
    {
      slug: 'select',
      title: 'Select',
      description: 'A dropdown select built on Radix, with groups and labels.',
      Example: () => {
        const [value, setValue] = useState('react')
        return (
          <Preview>
            <Select
              value={value}
              onValueChange={setValue}
              placeholder="Pick a framework"
              aria-label="Framework"
              triggerClassName="w-64"
            >
              <SelectGroup>
                <SelectLabel>Frontend</SelectLabel>
                <SelectItem value="react">React</SelectItem>
                <SelectItem value="vue">Vue</SelectItem>
                <SelectItem value="svelte">Svelte</SelectItem>
              </SelectGroup>
            </Select>
          </Preview>
        )
      },
      usage: `<Select value={value} onValueChange={setValue} placeholder="Pick a framework">
  <SelectGroup>
    <SelectLabel>Frontend</SelectLabel>
    <SelectItem value="react">React</SelectItem>
  </SelectGroup>
</Select>`,
    },
  ],
}
