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
npm install @trikern/react
# Radix primitives are peer dependencies — install once per app:
npm install @radix-ui/react-dialog @radix-ui/react-menu @radix-ui/react-select \
  @radix-ui/react-tabs @radix-ui/react-accordion @radix-ui/react-toast
```

```tsx
import '@trikern/react/styles'
import { ThemeProvider, Button, GlassPanel } from '@trikern/react'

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
delivery. `@trikern/react/styles` points at the Tailwind v4 stylesheet.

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

### Brand-reference patterns (Stage 7)
`Gradient` / `GradientCard`, `BigNumber`, `Checklist` / `ChecklistItem`, `IconTray` /
`IconTrayItem`, `PromoCard`, `AssetRow`, `AgentCard` / `AgentThinking`,
`ProgressCard` — plus gradient-ring `Avatar` (`ring` + `gradientRing`). These mirror
the wallet / fintech / AI-planning reference mockups and ship in **both** the web and
React Native packages.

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

Exposed as `@trikern/react/tokens`:

- **Brand:** blue `#1A58FB`, ink `#1D1B20`, white `#FFFFFF`
- **Status:** success `#12A66B`, warning `#E0A11B`, danger `#E5484D`,
  info `#3D7BFF`, violet `#7C5CFF`
- **Gradients:** `warm`, `pastel`, `teal`, `brand`, `sunset`, `indigo` (ordered
  colour-stop arrays) — used on brand-highlight surfaces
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

A monorepo with two platform packages sharing one design system:

```
packages/tokens/       @trikern/tokens — shared design tokens (single source of truth)
packages/react/        @trikern/react — web components (React 19 + Tailwind CSS v4)
packages/react-native/ @trikern/react-native — mobile components (React Native)
apps/storybook/        Storybook 11 playground + docs (for the web package)
apps/site/             Landing + documentation site (Vite + React + react-router)
scripts/               token generators
```

The web (`@trikern/react`) and mobile (`@trikern/react-native`) packages share
the **same design language** via `@trikern/tokens`: identical brand/status
colours, radii, spacing, motion and typography — so a screen looks coherent
across desktop and mobile.

The **site** (`apps/site`) is a Vite + React + react-router SPA that dogfoods
`@trikern/react`: a clean landing page describing the library, plus a full
documentation section with a sidebar and a top-popover navigation menu on
mobile. Run it with `npm run site`.

### Deploying to GitHub Pages

The site is deployed to GitHub Pages via CI (`.github/workflows/deploy.yml`).
The workflow builds `@trikern/react`, then the site with a `/trikern-ui-library/`
base, adds an SPA 404 fallback, and publishes via `actions/deploy-pages`.

1. In the GitHub repo, open **Settings → Pages → Build and deployment → Source**
   and select **GitHub Actions**.
2. The workflow runs automatically on pushes to `main`, or you can trigger it
   manually from the **Actions** tab ("Deploy site to GitHub Pages → Run
   workflow") from any branch.

The deployed site lives at
`https://ilya-lavrov68.github.io/trikern-ui-library/`.

## React Native

`@trikern/react-native` brings the same matte-glass design system to mobile,
built on React Native primitives and sharing `@trikern/tokens`.

```bash
npm install @trikern/react-native
```

```tsx
import { ThemeProvider, GlassPanel, Button, BottomNav, BottomNavItem } from '@trikern/react-native'

export function App() {
  return (
    <ThemeProvider>
      <GlassPanel>
        <Button>Continue</Button>
      </GlassPanel>
      <BottomNav>
        <BottomNavItem label="Home" active icon={<HomeIcon />} />
        <BottomNavItem label="Profile" icon={<UserIcon />} />
      </BottomNav>
    </ThemeProvider>
  )
}
```

**Mobile-first components** align with device-mockup references: `BottomNav`
(bottom tab bar), `SafeArea` (notch / home-indicator insets), `Sheet`
(bottom drawer), plus the core atoms — `Button`, `Card`, `Input`, `Badge`,
`Switch`, `Avatar`, `GlassPanel` and layout helpers. The same brand-reference
patterns ship here as web: `Gradient` / `GradientCard`, `BigNumber`,
`Checklist`, `IconTray`, `PromoCard`, `AssetRow`, `AgentCard`, `ProgressCard`
(gradient-ring `Avatar` included).

> **Note on glass blur:** React Native has no CSS `backdrop-filter`. The
> `GlassPanel` renders the translucent frosted surface by default; pass a
> `blur` prop (a `BlurView` from `expo-blur`) to composite real background
> blur when a native blur module is available.

Both packages share the same tokens, so colours, radii and motion stay
consistent across web and mobile.

## Commands

| Command | What |
|---|---|
| `npm run build` | Build `@trikern/react` (ESM + CJS + types) |
| `npm run dev` | Start Storybook on http://localhost:6006 |
| `npm run site` | Start the landing + docs site on http://localhost:5173 |
| `npm run site:build` | Build the landing + docs site |
| `npm run site:preview` | Preview the production build locally |
| `npm run typecheck` | Type-check all workspaces |
| `npm run test` | Run unit tests |
| `npm run tokens` | Regenerate colour scales from brand anchors |

## Checkpoints

Staged development is documented in the checkpoint reports:
[`CHECKPOINT-1.md`](./CHECKPOINT-1.md) ·
[`CHECKPOINT-2.md`](./CHECKPOINT-2.md) ·
[`CHECKPOINT-3.md`](./CHECKPOINT-3.md) ·
[`CHECKPOINT-4.md`](./CHECKPOINT-4.md) ·
[`CHECKPOINT-5.md`](./CHECKPOINT-5.md) ·
[`CHECKPOINT-6.md`](./CHECKPOINT-6.md) ·
[`CHECKPOINT-7.md`](./CHECKPOINT-7.md) ·
[`CHECKPOINT-8.md`](./CHECKPOINT-8.md)

## License

MIT
