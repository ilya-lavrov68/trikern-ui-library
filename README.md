# Trikern UI

A flat **matte-glass** component library for **React 19 + TypeScript + Tailwind CSS v4**.

Large, generous, breathing interfaces. Soft semi-transparent surfaces built from
**backdrop blur + a mandatory noise texture** — blur alone reads as glossy,
blur + grain reads as matte/frosted. A 50/50 balance between soft modern
(wallet / fintech) and clean technical (command palette, AI agent interfaces).

> Deliberately **not** shadcn/ui — no copied structure, naming, radius scale,
> or colour patterns. Everything is authored from the Trikern token system.

## Quick start

> 📖 **Looking for a friendlier, in-depth guide?** See the bilingual
> [`docs/GUIDE.md`](./docs/GUIDE.md) — a human-friendly walkthrough in both
> Russian and English.

```bash
npm install @trikern/ui
# Radix primitives are peer dependencies — install once per app:
npm install @radix-ui/react-dialog @radix-ui/react-menu @radix-ui/react-select \
  @radix-ui/react-tabs @radix-ui/react-accordion @radix-ui/react-toast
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

The stylesheet is **not** bundled into the JS — import it once and you control
delivery. `@trikern/ui/styles` points at the Tailwind v4 stylesheet.

## Components

### Foundation
`Logo`, `Icon`, `GlassPanel`

### Atoms
`Button`, `IconButton`, `Badge` / `StatusIndicator`, `Avatar` / `AvatarGroup`,
`Separator`, `Spinner`, `Skeleton`, `Progress` / `CircularProgress`, `Switch`,
`Checkbox`, `Radio` / `RadioGroup`, `Slider`, `Label` / `HelperText` / `ErrorText`,
`Input` / `Textarea`, `Kbd`, `Tooltip`

### Molecules & patterns
`Card`, `ButtonGroup`, `ToggleGroup`, `SegmentedControl`, `Alert`, `EmptyState`,
`Stat`, `Breadcrumb`, `Pagination`, `Tabs`, `Accordion`, `DropdownMenu`,
`Select`, `Toast` (`ToastProvider` / `Toaster` / `useToast`), `InputGroup` /
`SearchField`, `CommandPalette`

### Organisms & complex blocks
`Dialog`, `Sheet`, `AlertDialog`, `Popover`, `Combobox`, `Sidebar`, `Navbar`,
`PageHeader` / `SectionHeader` / `Footer`, `DataTable`, `Kanban`, `Chat` /
`ChatMessage` / `AIThinking` / `ChatComposer`, `Wallet` / `WalletActions` /
`TransactionRow`, `IntegrationCard` / `IntegrationGrid`, `Carousel`,
`Stepper`, `Rating`, `List` / `ListItem`, `Timeline` / `TimelineItem`,
`DatePicker`, `BottomNav` / `BottomNavItem`, `SafeArea`, layout helpers
(`Container` / `Stack` / `Flex` / `Grid` / `AspectRatio` / `ScrollArea`), and
landing blocks (`Hero` / `Bento` / `BentoCell` / `CTA`).

### Hooks
`useTheme`, `useMediaQuery`, `useDebouncedValue`, `useControllable`

## The matte-glass effect

Every glass surface combines **backdrop blur with a noise texture** — the
grain is mandatory, never optional. The `.tk-glass` utility does both:

```css
backdrop-filter: blur(var(--blur-glass)) saturate(1.4);
/* ::before overlays an SVG fractal-noise layer at mix-blend-mode: overlay */
```

Control it with `--tk-glass-noise-opacity` and the `--blur-glass` scale.

## Tokens

Exposed as `@trikern/ui/tokens`:

- **Brand:** blue `#1A58FB`, ink `#1D1B20`, white `#FFFFFF`
- **Status:** success `#12A66B`, warning `#E0A11B`, danger `#E5484D`,
  info `#3D7BFF`, violet `#7C5CFF`
- **Radii** (large & generous — a Trikern signature): `xs` → `3xl` + `pill`
- **Motion:** durations (`instant` → `slower`) and easings (`out`, `inOut`,
  `spring`, `emphasized`)
- **Glass blur:** `sm`/`md`/`lg`/`xl`
- **Z-index scale:** `dropdown` → `tooltip`

## Accessibility

- WCAG 2.2 AA contrast across light + dark themes
- Visible focus rings (`focus-visible: shadow-[0_0_0_3px var(--tk-focus-ring)]`)
- Semantic roles: `alert`, `radiogroup`, `group`, `aria-current`, `aria-sort`
- Radix handles focus-trapping, roving focus, and portals where used
- `prefers-reduced-motion` respected globally

## Icons

Only **[Solar Icons](https://solar-icons.com)** — `@solar-icons/react`.
Linear for regular UI, Duotone for accents/special menus.

## Bundle

Radix primitives are **externalized** (`peerDependencies`) and tree-shaken.
The full ESM build is ~29 KB gzipped — per-component imports are far smaller.

## Repository layout

```
packages/ui/        the @trikern/ui package (tokens, components, hooks, styles)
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

## Checkpoints

Staged development is documented in the checkpoint reports:
[`CHECKPOINT-1.md`](./CHECKPOINT-1.md) ·
[`CHECKPOINT-2.md`](./CHECKPOINT-2.md) ·
[`CHECKPOINT-3.md`](./CHECKPOINT-3.md) ·
[`CHECKPOINT-4.md`](./CHECKPOINT-4.md)

## License

MIT
