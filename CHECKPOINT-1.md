# Checkpoint 1 — Analysis & Foundation

**Stage 0 of the Trikern UI build.** Tokens, theme system, brand assets, and the
matte-glass signature — before any components.

## What was extracted from the brand assets

The four supplied logos were analysed pixel-by-pixel (ImageMagick histograms):

| Asset | Dominant colour | Role |
|---|---|---|
| `WebsiteHeaderLogo.png` (blue pill) | `#1A58FB` | **Primary brand blue** |
| `BlackTextTrikern.png` | `#1D1B20` | **Brand ink** (wordmark) |
| `WhiteTextTrikern.png` | `#F4F4F4` | Wordmark on dark |
| `LogotypeTrikernUI.png` | `#FAFAFA` | Library logotype |

**Brand anchors:** blue `#1A58FB`, ink `#1D1B20`, white `#FFFFFF`.

## Three-layer token system

```
packages/ui/src/styles/trikern.css
├── Layer 1 · Primitives   — 12-step colour scales (OKLab), radii, shadows,
│                            motion, blur, type
├── Layer 2 · Semantic     — surface / glass / primary / muted / status,
│                            light + dark via [data-theme]
└── Layer 3 · Component    — button / input / card / overlay / z-index aliases
```

Colour scales are **generated** from the brand anchors in OKLab space
(`scripts/generate-tokens.mjs` → `packages/ui/src/tokens/color.primitives.ts`)
so tints and shades are perceptually uniform rather than hand-picked.

## Matte glass (the signature)

`.tk-glass` pairs `backdrop-filter: blur()` with an **SVG fractal-noise**
overlay (`mix-blend-mode: overlay`). Noise is mandatory — it is what makes the
surface read as frosted/matte instead of glossy. Three strengths: `soft`,
`default`, `strong`.

## Foundation delivered

- `cn` (clsx + tailwind-merge)
- `ThemeProvider` / `useTheme` — system preference + manual toggle, persisted
- `Logo` / `LogoMark` — the three-armed "Y" as a single SVG path
- `Icon` — Solar Icons wrapper (Linear default, Duotone for accents)
- `GlassPanel` — the signature surface
- Storybook 11 with a11y addon + light/dark toolbar
- Build: ESM + CJS + types via tsup, fully tree-shakable

## Bundle size (Stage 0)

| Output | Size |
|---|---|
| `dist/index.js` (ESM) | 8.07 KB |
| `dist/index.cjs` | 9.11 KB |
| `dist/index.d.ts` | 8.87 KB |

## Decisions / proposals for alignment

1. **Package name** — `@trikern/ui` (scoped). Alternative: `trikern-ui`.
2. **Display font** — Sora (geometric, pairs with the wordmark); body Inter.
   Both self-hosted via Fontsource. Open to alternatives.
3. **Status colours** — success `#12A66B`, warning `#E0A11B`, danger `#E5484D`,
   info `#3D7BFF`, violet `#7C5CFF` (harmonised to the brand blue).
4. **Radii** — deliberately large (up to `2.75rem` + pill) for the "large,
   generous" character.
5. **No headless primitives yet** — Radix/React Aria will be introduced only
   where genuinely needed (Dialog, Select, Menu, Tabs) in later stages.

## Next: Stage 1 — Primitives + Base Components

Button, IconButton, Badge/Tag/Chip, Avatar, Separator, Spinner/Skeleton,
Progress, Switch, Checkbox, Radio, Slider, Input, Textarea, Label, Kbd,
Tooltip.
