import { Logo, Icon, GlassPanel, Button } from '@trikern/react'
import { SettingsIcon, StarIcon, BoxIcon } from '@solar-icons/react/linear'
import type { Category } from './types'
import { Preview, SectionLabel } from './types'

export const foundation: Category = {
  id: 'foundation',
  title: 'Foundation',
  description: 'Core building blocks: brand mark, iconography and the glass surface primitive.',
  entries: [
    {
      slug: 'logo',
      title: 'Logo',
      description: 'The Trikern brand mark and wordmark, in a few tones.',
      Example: () => (
        <Preview>
          <SectionLabel>Variants</SectionLabel>
          <Logo suffix />
          <Logo tone="brand" />
          <Logo variant="mark" tone="auto" />
          <Logo tone="light" className="[&_span]:!text-white" />
        </Preview>
      ),
      usage: `import { Logo } from '@trikern/react'

<Logo suffix />          {/* Trikern UI */}
<Logo tone="brand" />     {/* blue mark */}
<Logo variant="mark" />   {/* mark only */}`,
    },
    {
      slug: 'icon',
      title: 'Icon',
      description: 'A thin wrapper around Solar Icons with sizing and accessible labels.',
      Example: () => (
        <Preview>
          <SectionLabel>Solar icons</SectionLabel>
          <Icon icon={SettingsIcon} size={20} label="Settings" />
          <Icon icon={StarIcon} size={24} label="Star" />
          <Icon icon={BoxIcon} size={28} label="Box" />
        </Preview>
      ),
      usage: `import { Icon } from '@trikern/react'
import { SettingsIcon, StarIcon } from '@solar-icons/react/linear'

<Icon icon={SettingsIcon} size={20} label="Settings" />`,
    },
    {
      slug: 'glass-panel',
      title: 'GlassPanel',
      description: 'The matte-glass surface primitive — backdrop blur plus a mandatory noise texture.',
      Example: () => (
        <Preview>
          <GlassPanel className="w-72 p-6">
            <p className="font-display text-base font-semibold">Matte glass</p>
            <p className="text-sm text-[color:var(--tk-text-secondary)]">
              Blur + grain + a 1px border. The signature Trikern surface.
            </p>
            <div className="mt-4">
              <Button size="sm">Inside glass</Button>
            </div>
          </GlassPanel>
        </Preview>
      ),
      usage: `import { GlassPanel } from '@trikern/react'

<GlassPanel className="w-72 p-6">
  <p>Frosted surface</p>
</GlassPanel>`,
    },
  ],
}
