# Checkpoint 6 — Expanded Coverage & Platform Reality

**Stage 5.** Audit of component coverage beyond the Radix primitives, plus an
honest accounting of the React Native question raised by the user.

## React Native — honest assessment

**`@trikern/ui` is a web library and does NOT run in React Native.** It is
built on React DOM + Tailwind CSS v4 (CSS, `backdrop-filter`, SVG noise, DOM
events). React Native is a fundamentally different platform — no DOM, no CSS,
native rendering. This cannot be resolved by "adding components"; it requires
a separate native implementation.

**Options, not decided unilaterally:**

- **(a)** Keep `@trikern/ui` web-only. The design tokens already ship via
  `@trikern/ui/tokens`, so a future `@trikern/ui-native` could share the same
  visual system (matte-glass look, radii, motion) with native primitives.
- **(b)** Scope a dedicated React Native package as a separate workstream.

This is recorded as an **open deviation**, not silently assumed. The original
spec was React 19 + Tailwind v4 (web); React Native was not in scope and is a
new direction.

## Coverage audit & what was added

Radix only provides primitives (dialog, menu, select, tabs, accordion, toast).
A real library for mobile + desktop needs far more. The following gaps were
identified and filled:

| Component | Notes |
|---|---|
| `Popover` + `Trigger`/`Anchor`/`Close`/`Content`/`Arrow`/`Title`/`Description` | Radix Popover — floating anchored content |
| `AlertDialog` + `Trigger`/`Content`/`Action`/`Cancel`/`Header`/`Title`/`Description`/`Footer` | Radix AlertDialog — confirmation modal for destructive actions |
| `Combobox` | Autocomplete input with filtering + ↑/↓/Enter/Esc (built on Popover `Anchor`) |
| `Carousel` | Slider with prev/next, dots, autoplay — pure CSS, no dependency |
| `Stepper` | Onboarding/wizard flow with numbered steps + Back/Continue |
| `Rating` | Star rating, read-only or interactive |
| `List` / `ListItem` | Generic styled list with leading/trailing slots |
| `Timeline` / `TimelineItem` | Vertical activity feed with status markers |
| `DatePicker` | Calendar date picker (Popover-based, month navigation, disabled dates) |
| `BottomNav` / `BottomNavItem` | Mobile bottom tab bar with safe-area padding |
| `SafeArea` | Wrapper for mobile safe-area insets (notch, home indicator) |
| Hooks: `useMediaQuery`, `useDebouncedValue`, `useControllable` | SSR-safe utility hooks |

**Mobile-specific additions**: `BottomNav`, `SafeArea` (with
`env(safe-area-inset-*)`), and `Sheet` (bottom drawer) give the mobile shell
patterns. Desktop retains the full organism set.

## Radix peer-dependency bug — fixed

The audit surfaced a real package bug: `peerDependencies` declared
`^2.1.0` for `react-accordion`, `react-dialog`, and `react-toast`, but those
packages' latest versions are **1.x** (1.3.8 / 1.3.8 / 1.3.8). A consumer
installing `@trikern/ui` would get an **unsatisfiable peer-dependency error**.
Ranges corrected to the real versions, and `react-popover` (^1.5.0) and
`react-alert-dialog` (^1.2.0) added.

## API notes

- Radix Popover v1 has **no `Overlay`** component (unlike Dialog) — removed.
- Combobox uses `PopoverPrimitive.Anchor` (not `Trigger`) so the native
  `<input>` `onChange` works and the popover opens on typing/focus.

## Verification (all green)

| Check | Result |
|---|---|
| `npm run build --workspace=@trikern/ui` | ✅ ESM + CJS + DTS |
| `npm run typecheck` (all workspaces) | ✅ No errors |
| `npm run test --workspace=@trikern/ui` | ✅ **65 tests / 5 files** |
| Storybook | ✅ **94 stories** on port 6006 |

## Bundle (Stage 5)

| Output | Size | Gzipped |
|---|---|---|
| `dist/index.js` (ESM, all components) | 163.2 KB | **29.30 KB** |

Radix remains external and tree-shakeable.

## Updated docs

- `README.md` — component inventory now lists all new components + hooks;
  bundle figure updated to ~29 KB.
- `docs/GUIDE.md` — bundle figure updated to ~29 KB.

## Coverage status

Core mobile + desktop needs are now covered: navigation (Sidebar, Navbar,
BottomNav, Breadcrumb, Pagination, Stepper), data-entry (Input, Select,
Combobox, DatePicker, all form controls), feedback (Alert, Toast, AlertDialog,
Popover, Skeleton, Progress), data display (DataTable, Kanban, List,
Timeline, Carousel, Stat), overlays (Dialog, Sheet, Popover, DropdownMenu,
Tooltip, CommandPalette), and layout/landing blocks. Remaining advanced
components (TreeView, Masonry, FileUpload, OTP, advanced Calendar) can be added
on demand.
