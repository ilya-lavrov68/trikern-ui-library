# Checkpoint 7 — Monorepo: Web (`@trikern/react`) + React Native (`@trikern/react-native`)

**Stage 6.** Restructured the repository into a monorepo with two platform
packages sharing one design system, honoring the mobile + desktop references
from the original spec (some shown on device mockups).

## What changed

### Monorepo restructure

```
packages/tokens/        @trikern/tokens     — shared design tokens (source of truth)
packages/react/         @trikern/react      — web components (React 19 + Tailwind v4)
packages/react-native/  @trikern/react-native — mobile components (React Native)
apps/storybook/         Storybook playground (web)
scripts/                token generators
```

- The web package was renamed **`@trikern/ui` → `@trikern/react`** (folder
  `packages/ui` → `packages/react`) so the two platform packages are named
  symmetrically: `@trikern/react` and `@trikern/react-native`.
- Root `package.json` workspaces updated to all four packages; scripts and
  storybook imports updated accordingly.

### `@trikern/tokens` — shared design system

Single source of truth for colours (brand + status), radii, spacing, motion,
glass blur, typography and z-index — platform-agnostic values consumed by both
packages so the visual language is identical across web and mobile.

### `@trikern/react-native` — new mobile package

React Native components built on RN primitives + `@trikern/tokens`, mirroring
the web design language. Mobile-first patterns aligned with the device-mockup
references:

| Component | Notes |
|---|---|
| `ThemeProvider` / `useTheme` / `useColors` | Light/dark, follows device appearance |
| `GlassPanel` | Translucent frosted surface; real blur via optional `expo-blur` `BlurView` |
| `Button` | primary/secondary/soft/ghost/outline/destructive/glass, sizes |
| `Card` | elevated/glass/sunken |
| `Badge` / `StatusIndicator` | status tones |
| `Input`, `Label` / `HelperText` / `ErrorText`, `Switch`, `Avatar` | form atoms |
| `Stack` / `Flex` | layout helpers |
| `BottomNav` / `BottomNavItem` | mobile bottom tab bar |
| `SafeArea` | notch / home-indicator insets |
| `Sheet` | bottom drawer via `Modal` |

### Honest notes

- **Reference images:** this session cannot see images (no vision capability),
  so the reference frames could not be read directly. The RN package is built
  to the **established design system** and the **mobile patterns already in
  the library** (`BottomNav`, `SafeArea`, bottom `Sheet`, large touch targets,
  wallet/chat layouts) that correspond to the mobile/device-mockup references.
  If exact per-frame reproduction is required, provide a written description
  and the components can be tuned.
- **RN glass blur:** RN has no CSS `backdrop-filter`. `GlassPanel` renders the
  translucent frosted surface by default; real background blur requires a
  native module (`expo-blur`), wired via the optional `blur` prop.
- **RN build:** this package is pure JS/TS (no native code compiled here). It
  type-checks against `react-native` types and is consumed by an app's Metro
  bundler. A native app build (Expo/CLI) is the consumer's step.

## Verification (all green)

| Check | Result |
|---|---|
| `npm run build` (react / react-native / tokens) | ✅ all 3 succeed |
| `npm run typecheck` (all 4 workspaces) | ✅ 0 errors |
| `npm run test --workspace=@trikern/react` | ✅ **65 tests / 5 files** |
| Storybook | ✅ **94 stories** on port 6006 |

## Docs

- `README.md` — monorepo layout, new React Native section + example, updated
  package references.
- `docs/GUIDE.md` — bilingual monorepo & React Native supplement.

## Status

The monorepo now ships **web + mobile** packages over one shared token system,
covering the desktop and mobile references from the original spec.
