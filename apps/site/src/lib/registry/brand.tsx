import {
  Gradient,
  GradientCard,
  BigNumber,
  Checklist,
  ChecklistItem,
  IconTray,
  IconTrayItem,
  PromoCard,
  AssetRow,
  AgentCard,
  ProgressCard,
} from '@trikern/react'
import { BoxIcon, FolderIcon, StarIcon } from '@solar-icons/react/linear'
import type { Category } from './types'
import { Preview, SectionLabel } from './types'

export const brand: Category = {
  id: 'brand',
  title: 'Brand Reference',
  description: 'The reference-mockup patterns: gradients, wallet metrics, onboarding, AI and content.',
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
    {
      slug: 'big-number',
      title: 'BigNumber',
      description: 'An oversized, high-hierarchy metric for balances and KPIs.',
      Example: () => (
        <Preview>
          <BigNumber value="12,480.75" prefix="$" label="Total balance" size="xl" />
          <BigNumber value="3,204.10" prefix="€" label="Available" size="lg" />
        </Preview>
      ),
      usage: `<BigNumber value="12,480.75" prefix="$" label="Total balance" size="xl" />`,
    },
    {
      slug: 'checklist',
      title: 'Checklist',
      description: 'An onboarding checklist with circular done / progress / idle markers.',
      Example: () => (
        <Preview>
          <div className="w-80">
            <Checklist>
              <ChecklistItem title="Connect your bank" state="done" description="Verified" />
              <ChecklistItem title="Add a payment method" state="done" />
              <ChecklistItem title="Complete KYC" state="active" progress={42} description="In progress" />
              <ChecklistItem title="Set up notifications" state="idle" />
            </Checklist>
          </div>
        </Preview>
      ),
      usage: `<Checklist>
  <ChecklistItem title="Connect bank" state="done" />
  <ChecklistItem title="Complete KYC" state="active" progress={42} />
</Checklist>`,
    },
    {
      slug: 'icon-tray',
      title: 'IconTray',
      description: 'A gradient tray of circular app-icon buttons for connections.',
      Example: () => (
        <Preview>
          <IconTray name="pastel" className="w-80">
            <div className="flex flex-wrap justify-center gap-3">
              <IconTrayItem label="ClickUp" badge="Connect ClickUp" active icon={<BoxIcon size={20} />} />
              <IconTrayItem label="GitHub" badge="Connect GitHub" icon={<FolderIcon size={20} />} />
              <IconTrayItem label="Slack" badge="Connect Slack" icon={<StarIcon size={20} />} />
            </div>
          </IconTray>
        </Preview>
      ),
      usage: `<IconTray name="pastel" className="w-80">
  <IconTrayItem label="GitHub" badge="Connect GitHub" icon={<FolderIcon />} />
</IconTray>`,
    },
    {
      slug: 'promo-card',
      title: 'PromoCard',
      description: 'A promotional card with a media area, text and an action.',
      Example: () => (
        <Preview>
          <div className="w-96">
            <PromoCard
              media={<div className="flex h-full w-full items-center justify-center text-3xl">💳</div>}
              title="Get a free virtual card"
              description="Instant setup, no monthly fees. Spend globally with confidence."
            />
          </div>
        </Preview>
      ),
      usage: `<PromoCard
  media={<div>💳</div>}
  title="Get a free virtual card"
  description="Instant setup, no fees."
/>`,
    },
    {
      slug: 'asset-row',
      title: 'AssetRow',
      description: 'A stock/asset row with name, amount and change badge.',
      Example: () => (
        <Preview>
          <div className="w-96">
            <AssetRow name="Apple Inc." symbol="AAPL" amount="$189.42" change={1.24} icon={<BoxIcon />} />
            <AssetRow name="Tesla Inc." symbol="TSLA" amount="$412.06" change={-0.82} icon={<BoxIcon />} />
            <AssetRow name="NVIDIA Corp" symbol="NVDA" amount="$875.30" change={2.45} icon={<BoxIcon />} />
          </div>
        </Preview>
      ),
      usage: `<AssetRow name="Apple" symbol="AAPL" amount="$189.42" change={1.24} />`,
    },
    {
      slug: 'agent-card',
      title: 'AgentCard',
      description: 'An AI interaction card with a gradient header and thinking state.',
      Example: () => (
        <Preview>
          <div className="w-96">
            <AgentCard header="User Query" headerTrailing="⚙ Single Agent" gradientName="teal" thinking>
              <p className="text-sm text-[color:var(--tk-text-secondary)]">
                Generating a plan based on your request and available connections.
              </p>
            </AgentCard>
          </div>
        </Preview>
      ),
      usage: `<AgentCard
  header="User Query"
  headerTrailing="Single Agent"
  gradientName="teal"
  thinking
>
  <p>Thinking…</p>
</AgentCard>`,
    },
    {
      slug: 'progress-card',
      title: 'ProgressCard',
      description: 'An onboarding progress block with a large percentage and track.',
      Example: () => (
        <Preview>
          <div className="w-96">
            <ProgressCard value={4} title="Onboarding" description="Complete the steps to unlock all features." />
            <ProgressCard value={68} title="Setup" description="Almost there." />
          </div>
        </Preview>
      ),
      usage: `<ProgressCard value={4} title="Onboarding" description="Complete the steps." />`,
    },
  ],
}
