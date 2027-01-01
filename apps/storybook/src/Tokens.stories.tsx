import type { Meta, StoryObj } from '@storybook/react-vite'
import { blueScale, neutralScale, successScale, warningScale, dangerScale } from '@trikern/react'

const meta: Meta = {
  title: 'Foundations/Tokens',
  parameters: { layout: 'padded' },
}

export default meta
type Story = StoryObj

function Swatches({ title, scale }: { title: string; scale: Record<string, string> }) {
  return (
    <div>
      <h3 className="mb-2 font-display text-sm font-semibold">{title}</h3>
      <div className="grid grid-cols-6 gap-2 sm:grid-cols-12">
        {Object.entries(scale).map(([step, hex]) => (
          <div key={step} className="group">
            <div
              className="aspect-square rounded-[var(--radius-sm)] border border-[color:var(--tk-border)]"
              style={{ backgroundColor: hex }}
              title={`${step} ${hex}`}
            />
            <p className="mt-1 text-center text-[10px] text-[color:var(--tk-text-tertiary)]">
              {step}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

export const ColourScales: Story = {
  render: () => (
    <div className="grid gap-8">
      <Swatches title="Blue — brand primary #1A58FB" scale={blueScale} />
      <Swatches title="Neutral — brand ink #1D1B20" scale={neutralScale} />
      <Swatches title="Success" scale={successScale} />
      <Swatches title="Warning" scale={warningScale} />
      <Swatches title="Danger" scale={dangerScale} />
    </div>
  ),
}

export const Radii: Story = {
  render: () => (
    <div className="flex flex-wrap items-end gap-6">
      {[
        ['xs', '0.375rem'],
        ['sm', '0.625rem'],
        ['md', '0.875rem'],
        ['lg', '1.125rem'],
        ['xl', '1.5rem'],
        ['2xl', '2rem'],
        ['3xl', '2.75rem'],
        ['pill', '999px'],
      ].map(([name, value]) => (
        <div key={name} className="text-center">
          <div
            className="h-16 w-16 bg-[color:var(--tk-primary-soft)]"
            style={{ borderRadius: value }}
          />
          <p className="mt-2 text-xs text-[color:var(--tk-text-secondary)]">
            {name}
            <br />
            {value}
          </p>
        </div>
      ))}
    </div>
  ),
}

export const Motion: Story = {
  render: () => (
    <div className="grid gap-3">
      {[
        ['instant', '80ms'],
        ['fast', '140ms'],
        ['base', '220ms'],
        ['slow', '360ms'],
        ['slower', '560ms'],
      ].map(([name, value]) => (
        <div key={name} className="flex items-center gap-4">
          <code className="w-20 text-xs">{name}</code>
          <div
            className="h-3 rounded-full bg-[color:var(--tk-primary)]"
            style={{ width: value, transition: `width ${value} var(--ease-out)` }}
          />
          <span className="text-xs text-[color:var(--tk-text-tertiary)]">{value}</span>
        </div>
      ))}
    </div>
  ),
}
