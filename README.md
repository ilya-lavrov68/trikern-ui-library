# Trikern UI

A flat **matte-glass** component library for **React 19 + TypeScript + Tailwind CSS v4**.

Large, generous, breathing interfaces. Soft semi-transparent surfaces built from
**backdrop blur + a mandatory noise texture** — blur alone reads as glossy,
blur + grain reads as matte/frosted. A 50/50 balance between soft modern
(wallet / fintech) and clean technical (command palette, AI agent interfaces).

## Quick start

```bash
npm install @trikern/ui
```

```tsx
import '@trikern/ui/styles'
import { ThemeProvider, Button, GlassPanel } from '@trikern/ui'

export function App() {
  return (
    <ThemeProvider>
      <GlassPanel>
        <Button>Continue</Button>
      </GlassPanel>
    </ThemeProvider>
  )
}
```

## Repository layout

```
packages/ui/        the @trikern/ui package (tokens, components, hooks)
apps/storybook/     Storybook 11 playground + docs
scripts/            token generators
```

## Commands

| Command | What |
|---|---|
| `npm run build` | Build `@trikern/ui` (ESM + CJS + types) |
| `npm run dev` | Start Storybook on http://localhost:6006 |
| `npm run typecheck` | Type-check all workspaces |
| `npm run test` | Run unit tests |
| `npm run tokens` | Regenerate colour scales from brand anchors |

## Brand

- Primary blue `#1A58FB`, ink `#1D1B20` — extracted from the Trikern logotype.
- Mark: the three-armed "Y" (tri-kern).

## Status

Stage 0 (foundation) complete — see [`CHECKPOINT-1.md`](./CHECKPOINT-1.md).
