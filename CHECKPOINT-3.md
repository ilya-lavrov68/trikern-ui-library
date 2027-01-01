# Checkpoint 3 — Molecules & Patterns

**Stage 2 of the Trikern UI build.** Composition patterns built on the atoms,
including the high-priority **CommandPalette**.

## Created components

| Component | Notes |
|---|---|
| `Card` + `CardHeader`/`Title`/`Description`/`Body`/`Footer` | 6 variants (elevated, bordered, **glass**, glass-interactive, interactive, sunken) |
| `ButtonGroup` | horizontal/vertical, optional connected look |
| `ToggleGroup` | single/multiple toggles, radiogroup/checkbox semantics |
| `SegmentedControl` | full-width segmented selector with active highlight |
| `Alert` | info/success/warning/danger, title + body + dismiss |
| `EmptyState` | icon, title, description, action |
| `Stat` | KPI card with count-up animation, trend indicator, prefix/suffix |
| `Breadcrumb` | path nav with chevron separators, `aria-current` |
| `Pagination` | prev/next + numbered pages with ellipsis |
| `Tabs` / `TabsList`/`Trigger`/`Content` | Radix Tabs, pill + line variants |
| `Accordion` / `Item`/`Header`/`Trigger`/`Content` | Radix Accordion, default + glass, single/multiple |
| `DropdownMenu` + `Group`/`Item`/`Label`/`Separator` | Radix Menu (v2 Anchor API), glass/solid |
| `Select` + `Group`/`Label`/`Item`/`Separator` | Radix Select, sizes + error state |
| `Toast` / `ToastProvider` / `Toaster` / `useToast` | Radix Toast, 5 variants, auto-dismiss, swipe |
| `InputGroup` / `InputGroupAddon` / `SearchField` | adornment-aware input wrapper |
| `CommandPalette` | ⌘K-style menu: filter, ↑/↓ nav, Enter, Esc, grouped results |

## Headless primitives

Radix is used **only** where behavior genuinely requires it (focus traps,
roving focus, portals): Tabs, Accordion, Menu, Select, Dialog (CommandPalette),
Toast. Everything is fully restyled for Trikern. Radix is **externalized** in
the build and declared as `peerDependencies` — consumers install it once and
tree-shake per component.

## Bundle size (Stage 2)

| Output | Size | Gzipped |
|---|---|---|
| `dist/index.js` (ESM) | 89.6 KB | **16.91 KB** |
| `dist/index.cjs` | 97.1 KB | — |

> Radix is external — the 89.6 KB is Trikern's own code. Per-component imports
> are far smaller via tree-shaking.

## Tests

**36 tests passing** (3 files): Button, FormControls, and the new Molecules
file covering Card, Alert, Stat, SegmentedControl, ToggleGroup, Breadcrumb,
Pagination, InputGroup, EmptyState, and CommandPalette filtering.

## Storybook

**71 stories** live at the preview (port 6006), including new groups:
`Molecules/Card`, `Molecules/Patterns`, `Molecules/Tabs & Accordion`,
`Molecules/Dropdown & Select`, `Molecules/Toast & InputGroup`,
`Molecules/CommandPalette`.

## Notes

- Radix Menu v2 uses a controlled `open` + `Anchor` API (no `Trigger`), so
  `DropdownMenu` wraps the trigger in an `Anchor` and toggles via state.
- The CommandPalette is fully keyboard-driven and grouped by section.

## Next: Stage 3 — Organisms & Complex Blocks

Sidebar, Navbar/Topbar, Modal/Dialog/Drawer/Sheet, DataTable, Kanban,
Chat/AI-thinking block, Wallet balance, Integration cards, PageHeader,
Footer, and landing blocks (Hero, Bento, CTA).
