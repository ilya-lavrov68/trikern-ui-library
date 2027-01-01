import { Container, Stack, Flex, Grid, AspectRatio, ScrollArea } from '@trikern/react'
import type { Category } from './types'
import { Preview } from './types'

export const layout: Category = {
  id: 'layout',
  title: 'Layout',
  description: 'Primitive layout helpers for spacing, alignment and responsive grids.',
  entries: [
    {
      slug: 'container',
      title: 'Container',
      description: 'A centered, max-width wrapper with responsive padding.',
      Example: () => (
        <Preview>
          <div className="w-full">
            <Container size="lg" className="rounded-[var(--radius-lg)] bg-[color:var(--tk-surface-sunken)] p-6 text-sm">
              Container content spans a max-width with side padding.
            </Container>
          </div>
        </Preview>
      ),
      usage: `<Container size="lg">Content</Container>`,
    },
    {
      slug: 'stack',
      title: 'Stack',
      description: 'A vertical stack with a consistent gap scale.',
      Example: () => (
        <Preview>
          <div className="w-64">
            <Stack gap="md" className="rounded-[var(--radius-lg)] bg-[color:var(--tk-surface-sunken)] p-4">
              <div className="h-2 w-full rounded bg-[color:var(--tk-primary-soft)]" />
              <div className="h-2 w-4/5 rounded bg-[color:var(--tk-primary-soft)]" />
              <div className="h-2 w-3/5 rounded bg-[color:var(--tk-primary-soft)]" />
            </Stack>
          </div>
        </Preview>
      ),
      usage: `<Stack gap="md">
  <div>Row 1</div>
  <div>Row 2</div>
</Stack>`,
    },
    {
      slug: 'flex',
      title: 'Flex',
      description: 'A horizontal row with gap, alignment and direction.',
      Example: () => (
        <Preview>
          <Flex gap="md" align="center">
            <div className="rounded-[var(--radius-md)] bg-[color:var(--tk-primary-soft)] px-4 py-2 text-sm">Left</div>
            <div className="rounded-[var(--radius-md)] bg-[color:var(--tk-primary-soft)] px-4 py-2 text-sm">Middle</div>
            <div className="rounded-[var(--radius-md)] bg-[color:var(--tk-primary-soft)] px-4 py-2 text-sm">Right</div>
          </Flex>
        </Preview>
      ),
      usage: `<Flex gap="md" align="center">
  <div>A</div>
  <div>B</div>
</Flex>`,
    },
    {
      slug: 'grid',
      title: 'Grid',
      description: 'A responsive grid with a column count and gap.',
      Example: () => (
        <Preview>
          <Grid cols={3} gap="sm">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="flex h-20 items-center justify-center rounded-[var(--radius-md)] bg-[color:var(--tk-primary-soft)] text-sm">
                {i + 1}
              </div>
            ))}
          </Grid>
        </Preview>
      ),
      usage: `<Grid cols={3} gap="sm">
  <div>1</div>
  <div>2</div>
</Grid>`,
    },
    {
      slug: 'aspect-ratio',
      title: 'AspectRatio',
      description: 'A box that maintains a fixed aspect ratio.',
      Example: () => (
        <Preview>
          <div className="w-72">
            <AspectRatio ratio={16 / 9}>
              <div className="flex h-full w-full items-center justify-center rounded-[var(--radius-lg)] bg-[color:var(--tk-primary-soft)] text-sm">
                16:9
              </div>
            </AspectRatio>
          </div>
        </Preview>
      ),
      usage: `<AspectRatio ratio={16 / 9}>...</AspectRatio>`,
    },
    {
      slug: 'scroll-area',
      title: 'ScrollArea',
      description: 'A scrollable region with a constrained max height.',
      Example: () => (
        <Preview>
          <div className="w-64">
            <ScrollArea maxHeight={160} className="rounded-[var(--radius-lg)] bg-[color:var(--tk-surface-sunken)] p-4">
              <Stack gap="sm">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div key={i} className="h-2 w-full rounded bg-[color:var(--tk-primary-soft)]" />
                ))}
              </Stack>
            </ScrollArea>
          </div>
        </Preview>
      ),
      usage: `<ScrollArea maxHeight={160}>
  <Stack gap="sm">...</Stack>
</ScrollArea>`,
    },
  ],
}
