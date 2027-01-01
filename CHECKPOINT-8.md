# CHECKPOINT-8 — Stage 7: Brand-Reference Alignment

**Branch:** `arena/9217f3b0-trikern-ui-library`
**Status:** ✅ complete & committed

## Objective

The user provided a detailed **textual description of the reference design mockups** (the agent has no
vision capability, so this text is the authoritative visual source of truth). Mandate:

> «Это самая база ui бренда, сверь с текущими ВСЕМИ компонентами и расширь пакет RN и React для веба»

Cross-check **all** current components against the references and **expand both the React Native package
and the React (web) package**.

## Reference coverage

The references require these brand patterns; all are now implemented in **both** packages:

| Reference pattern | Web (`@trikern/react`) | RN (`@trikern/react-native`) |
|---|---|---|
| Matte-glass surfaces (blur + noise + 1px border) | `.tk-glass` (existing) | `GlassPanel` / `Card glass` (existing) |
| Soft gradients (warm, pastel, teal, brand, sunset, indigo) | `Gradient` + `gradients` tokens | `Gradient` + `LinearGradient` helper |
| Gradient card surface | `GradientCard` | `GradientCard` |
| Large bold metrics | `BigNumber` | `BigNumber` |
| Color-ring avatar | `Avatar ring` + `gradientRing` | `Avatar ring` + `gradientRing` |
| Onboarding progress + checklists | `ProgressCard`, `Checklist` | `ProgressCard`, `Checklist` |
| Connection icon trays on gradient | `IconTray` + `IconTrayItem` | `IconTray` + `IconTrayItem` |
| Promo / content cards | `PromoCard` | `PromoCard` |
| Asset / stock rows | `AssetRow` | `AssetRow` |
| AI query + "Thinking…" / plan blocks | `AgentCard` (reuses `AIThinking`) | `AgentCard` + `AgentThinking` |

## Cross-cutting rules honoured

- **Matte-glass is mandatory** — backdrop blur + noise texture on all surfaces (web `.tk-glass`;
  RN uses `GlassPanel`/`glass` card surface).
- **Soft gradients used sparingly** — only on brand-highlight surfaces (headers, trays, promo media).
- **Medium-to-large rounded shapes** (`--tk-card-radius`, `2xl`) — not extreme pills.
- **Large bold metrics** — `BigNumber` renders oversized display figures.
- **Generous spacing / large touch targets** — `IconTrayItem` is 48 px on RN, 48 px on web.
- **Both dark and light themes** — all components read colours from `useColors()` / CSS vars.

## What changed

### `packages/tokens`
- Added `gradients` token set: `warm`, `pastel`, `teal`, `brand`, `sunset`, `indigo` (ordered colour-stop
  arrays) + `GradientName` type, exported on the `tokens` aggregate.

### `packages/react` (web)
- **New components:** `Gradient`, `GradientCard`, `Checklist` (+`ChecklistItem`), `IconTray`
  (+`IconTrayItem`), `PromoCard`, `AssetRow`, `AgentCard`, `BigNumber`, `ProgressCard`.
- **Extended:** `Avatar` gained `ring` + `gradientRing` props (gradient-ring avatar).
- All 9 exported from `src/index.ts`.
- Fixed type errors: `GradientName` import source, `Badge` uses `variant` (not `tone`), `Tooltip` uses
  `content` (not `label`/`align`), `Omit` conflicting `HTMLAttributes` props (`title`, `prefix`), narrowed
  `ChecklistItem` `state` null-union.

### `packages/react-native`
- **New components:** `LinearGradient` (dependency-free gradient helper — interpolated colour bands, no
  `expo-linear-gradient` required), `Gradient`, `GradientCard`, `BigNumber`, `ProgressCard`, `Checklist`
  (+`ChecklistItem`), `IconTray` (+`IconTrayItem`), `PromoCard`, `AssetRow`, `AgentCard` (+`AgentThinking`).
- **Extended:** `Avatar` gained `ring` + `gradientRing` props.
- All exported from `src/index.ts`.
- RN has no SVG by default, so `Checklist` markers and `ProgressCard` track use View-based approximations
  (a react-native-svg circular variant can be layered on top if needed).

### `apps/storybook`
- 8 new story files (9 new stories) demonstrating every new brand-reference pattern: `Gradient`,
  `Checklist`, `IconTray`, `PromoCard`, `AssetRow`, `AgentCard`, `BigNumber`, `ProgressCard`.

## Verification

- `@trikern/tokens` build: ✅ ESM/CJS/DTS green.
- `@trikern/react` build + typecheck: ✅ 0 errors.
- `@trikern/react` tests: ✅ **65/65**.
- `@trikern/react-native` build + typecheck: ✅ 0 errors.
- Root typecheck (4 workspaces): ✅ 0 errors.
- Storybook build: ✅ success, **102 stories** (was 94, +8).

## Notes / decisions

- `gradients` in tokens are `readonly` arrays; the RN `LinearGradient` helper accepts `readonly string[]`.
- RN `Tooltip` is not available, so `IconTrayItem` exposes an accessible label + optional caption badge
  instead of a hover tooltip.
- `Badge` does not accept a `tone` prop (it uses `variant`); `tone` belongs to `StatusIndicator`.
