import {
  Hero,
  Bento,
  BentoCell,
  CTA,
  BottomNav,
  BottomNavItem,
  SafeArea,
  Button,
} from '@trikern/react'
import { HomeIcon, StarIcon, BoxIcon, FolderIcon, SettingsIcon } from '@solar-icons/react/linear'
import type { Category } from './types'
import { Preview } from './types'

export const landing: Category = {
  id: 'landing',
  title: 'Landing',
  description: 'Marketing-ready blocks: hero, bento grid and call-to-action bands.',
  entries: [
    {
      slug: 'hero',
      title: 'Hero',
      description: 'A large headline block with primary and secondary actions.',
      Example: () => (
        <Preview>
          <div className="w-full">
            <Hero
              align="center"
              title="Build beautiful interfaces"
              subtitle="Matte-glass components for React 19 and React Native — generous, accessible, theme-aware."
              primaryAction={<Button variant="primary">Get started</Button>}
              secondaryAction={<Button variant="ghost">View docs</Button>}
            />
          </div>
        </Preview>
      ),
      usage: `<Hero
  align="center"
  title="Build beautiful interfaces"
  subtitle="Matte-glass components for React."
  primaryAction={<Button variant="primary">Get started</Button>}
  secondaryAction={<Button variant="ghost">View docs</Button>}
/>`,
    },
    {
      slug: 'bento',
      title: 'Bento',
      description: 'A bento grid of feature cells with icons and descriptions.',
      Example: () => (
        <Preview>
          <div className="w-full">
            <Bento cols={3}>
              <BentoCell title="Matte glass" description="Blur + grain on every surface." icon={<BoxIcon size={20} />} />
              <BentoCell title="Theme-aware" description="Light and dark out of the box." icon={<StarIcon size={20} />} />
              <BentoCell title="Accessible" description="WCAG 2.2 AA, keyboard-first." icon={<HomeIcon size={20} />} />
              <BentoCell title="Web + RN" description="One token system, two platforms." icon={<FolderIcon size={20} />} />
            </Bento>
          </div>
        </Preview>
      ),
      usage: `<Bento cols={3}>
  <BentoCell title="Matte glass" description="Blur + grain." icon={<BoxIcon />} />
  <BentoCell title="Theme-aware" description="Light + dark." icon={<StarIcon />} />
</Bento>`,
    },
    {
      slug: 'cta',
      title: 'CTA',
      description: 'A call-to-action band with primary and secondary actions.',
      Example: () => (
        <Preview>
          <div className="w-96">
            <CTA
              variant="glass"
              title="Ready to build?"
              description="Install Trikern UI and ship your first screen in minutes."
              primaryAction={<Button variant="primary" size="sm">Install</Button>}
              secondaryAction={<Button variant="ghost" size="sm">Learn more</Button>}
            />
          </div>
        </Preview>
      ),
      usage: `<CTA
  variant="glass"
  title="Ready to build?"
  description="Install and ship in minutes."
  primaryAction={<Button>Install</Button>}
/>`,
    },
  ],
}

export const mobile: Category = {
  id: 'mobile',
  title: 'Mobile',
  description: 'Mobile-shell components: bottom tab bar and safe-area insets.',
  entries: [
    {
      slug: 'bottom-nav',
      title: 'BottomNav',
      description: 'A fixed bottom tab bar with safe-area insets.',
      Example: () => (
        <Preview>
          <div className="relative h-40 w-72 overflow-hidden rounded-[var(--radius-xl)] bg-[color:var(--tk-surface-raised)]">
            <div className="flex h-full flex-col items-center justify-center gap-2 text-sm text-[color:var(--tk-text-tertiary)]">
              <p>Screen content</p>
              <p className="text-xs">The bar below is fixed to the bottom.</p>
            </div>
            <BottomNav>
              <BottomNavItem label="Home" active icon={<HomeIcon size={22} />} />
              <BottomNavItem label="Projects" icon={<FolderIcon size={22} />} />
              <BottomNavItem label="Saved" icon={<StarIcon size={22} />} />
              <BottomNavItem label="Settings" icon={<SettingsIcon size={22} />} />
            </BottomNav>
          </div>
        </Preview>
      ),
      usage: `<BottomNav>
  <BottomNavItem label="Home" active icon={<HomeIcon />} />
  <BottomNavItem label="Settings" icon={<SettingsIcon />} />
</BottomNav>`,
    },
    {
      slug: 'safe-area',
      title: 'SafeArea',
      description: 'Pads content for notches and home indicators.',
      Example: () => (
        <Preview>
          <div className="w-72">
            <SafeArea edges={['top', 'bottom']} className="rounded-[var(--radius-lg)] bg-[color:var(--tk-surface-sunken)] p-4">
              <p className="text-sm">Content padded for safe-area insets.</p>
            </SafeArea>
          </div>
        </Preview>
      ),
      usage: `<SafeArea edges={['top', 'bottom']}>
  Content
</SafeArea>`,
    },
  ],
}
