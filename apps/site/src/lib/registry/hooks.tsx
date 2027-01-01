import { useState } from 'react'
import { useTheme, useMediaQuery, useDebouncedValue, useControllable, Button, Input } from '@trikern/react'
import type { Category } from './types'
import { Preview } from './types'

export const hooks: Category = {
  id: 'hooks',
  title: 'Hooks',
  description: 'Small composable utilities for theme, responsive breakpoints and controllable state.',
  entries: [
    {
      slug: 'use-theme',
      title: 'useTheme',
      description: 'Read and switch the light/dark theme (persisted to localStorage).',
      Example: () => {
        const { theme, toggle } = useTheme()
        return (
          <Preview>
            <div className="flex items-center gap-3">
              <span className="text-sm text-[color:var(--tk-text-secondary)]">
                Current theme: <span className="font-semibold text-[color:var(--tk-text-primary)]">{theme}</span>
              </span>
              <Button variant="soft" size="sm" onClick={toggle}>Toggle</Button>
            </div>
          </Preview>
        )
      },
      usage: `import { useTheme } from '@trikern/react'

const { theme, toggle, setPreference } = useTheme()
<Button onClick={toggle}>Toggle {theme}</Button>`,
    },
    {
      slug: 'use-media-query',
      title: 'useMediaQuery',
      description: 'Reactive boolean for a CSS media query.',
      Example: () => {
        const isDesktop = useMediaQuery('(min-width: 768px)')
        return (
          <Preview>
            <div className="text-sm text-[color:var(--tk-text-secondary)]">
              {isDesktop ? 'Desktop layout (≥ 768px)' : 'Mobile layout (< 768px)'}
            </div>
          </Preview>
        )
      },
      usage: `const isDesktop = useMediaQuery('(min-width: 768px)')

<div>{isDesktop ? 'Desktop' : 'Mobile'}</div>`,
    },
    {
      slug: 'use-debounced-value',
      title: 'useDebouncedValue',
      description: 'Returns a value that only updates after a delay — ideal for search inputs.',
      Example: () => {
        const [text, setText] = useState('')
        const debounced = useDebouncedValue(text, 400)
        return (
          <Preview>
            <div className="w-80 space-y-2">
              <Input value={text} onChange={(e) => setText(e.target.value)} placeholder="Type to debounce…" />
              <div className="text-xs text-[color:var(--tk-text-tertiary)]">
                Debounced: <span className="font-medium text-[color:var(--tk-text-secondary)]">{debounced || '—'}</span>
              </div>
            </div>
          </Preview>
        )
      },
      usage: `const [text, setText] = useState('')
const debounced = useDebouncedValue(text, 400)

<Input value={text} onChange={(e) => setText(e.target.value)} />`,
    },
    {
      slug: 'use-controllable',
      title: 'useControllable',
      description: 'A controlled-or-uncontrolled state helper for components.',
      Example: () => {
        const [open, setOpen] = useControllable<boolean>(undefined, false)
        return (
          <Preview>
            <div className="flex items-center gap-3">
              <Button variant="soft" size="sm" onClick={() => setOpen((v) => !v)}>
                {open ? 'Closed' : 'Open'}
              </Button>
              <span className="text-sm text-[color:var(--tk-text-secondary)]">
                State: <span className="font-semibold text-[color:var(--tk-text-primary)]">{String(open)}</span>
              </span>
            </div>
          </Preview>
        )
      },
      usage: `const [open, setOpen] = useControllable<boolean>(undefined, false)

<Button onClick={() => setOpen((v) => !v)}>{open ? 'Close' : 'Open'}</Button>`,
    },
  ],
}
