import {
  Gradient,
  GradientCard,
} from '@trikern/react'
import type { Category } from './types'
import { Preview, SectionLabel } from './types'

export const brand: Category = {
  id: 'brand',
  title: 'Brand Reference',
  description: 'The separate gradient components. UI surfaces stay monochrome.',
  entries: [
    {
      slug: 'gradient',
      title: 'Gradient',
      description: 'Soft brand gradients as backgrounds, from the gradients token set.',
      Example: () => (
        <Preview>
          <SectionLabel>All gradients</SectionLabel>
          <div className="grid w-full grid-cols-2 gap-3 sm:grid-cols-3">
            {(['warm', 'pastel', 'teal', 'brand', 'sunset', 'indigo'] as const).map((g) => (
              <Gradient key={g} name={g} className="flex h-20 items-center justify-center rounded-[var(--radius-lg)]">
                <span className="text-sm font-semibold text-white">{g}</span>
              </Gradient>
            ))}
          </div>
        </Preview>
      ),
      usage: `import { Gradient } from '@trikern/react'

<Gradient name="pastel" className="h-40">Content</Gradient>`,
    },
    {
      slug: 'gradient-card',
      title: 'GradientCard',
      description: 'A card surface that is a soft gradient, with a solid or glass overlay.',
      Example: () => (
        <Preview>
          <GradientCard name="pastel" className="h-40 w-64"><span className="px-4 py-3 text-sm font-semibold text-white">Pastel</span></GradientCard>
          <GradientCard name="teal" overlay="glass" className="h-40 w-64"><span className="px-4 py-3 text-sm font-semibold text-white">Teal glass</span></GradientCard>
          <GradientCard name="warm" className="h-40 w-64"><span className="px-4 py-3 text-sm font-semibold text-white">Warm</span></GradientCard>
        </Preview>
      ),
      usage: `<GradientCard name="pastel">Content</GradientCard>
<GradientCard name="teal" overlay="glass">Content</GradientCard>`,
    },
  ],
}
