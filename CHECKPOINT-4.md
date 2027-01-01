# Checkpoint 4 — Organisms & Complex Blocks

**Stage 3 of the Trikern UI build.** Larger composition blocks: layout shells,
overlays, data surfaces, and landing blocks — built entirely on the existing
atoms/molecules and the token system.

## Created components

| Component | Notes |
|---|---|
| `Dialog` + `Trigger`/`Close`/`Overlay`/`Content`/`Header`/`Title`/`Description`/`Footer` | Radix Dialog modal, glass/solid variants, auto close button |
| `Sheet` + `Trigger`/`Close`/`Overlay`/`Content`/`Header`/`Title`/`Description` | Side drawer (top/right/bottom/left), slide keyframes |
| `Sidebar` + `Section`/`NavItem`/`Brand`/`Footer` | Collapsible matte-glass nav rail |
| `Navbar` + `Brand`/`Nav`/`Link`/`Actions` | Sticky app header, glass/solid |
| `PageHeader` / `SectionHeader` / `Footer` | Page & section headers, page footer |
| `DataTable` | Sort + filter, empty state, comfortable/compact density — no heavy headless dep |
| `Kanban` + `Lane`/`Card` | Lane-based task board with priority badges |
| `Chat` / `ChatMessage` / `AIThinking` / `ChatComposer` | Message thread + animated thinking block + composer |
| `Wallet` / `WalletActions` / `TransactionRow` | Balance card + action grid + transaction list |
| `IntegrationCard` / `IntegrationGrid` | Connectable service cards with status |
| `Container` / `Stack` / `Flex` / `Grid` / `AspectRatio` / `ScrollArea` | Dependency-free layout helpers |
| `Hero` / `Bento` / `BentoCell` / `CTA` | Landing blocks |

## Headless primitives

Only `@radix-ui/react-dialog` was added (for `Dialog` + `Sheet` focus-trapping
and portals). Everything remains externalized and in `peerDependencies`.
`DataTable`, `Kanban`, `Chat`, and the layout helpers are **fully custom** —
no headless dependency.

## Bundle size (Stage 3)

| Output | Size | Gzipped |
|---|---|---|
| `dist/index.js` (ESM) | 129.2 KB | **22.87 KB** |

Radix stays external, so this is Trikern's own code. Tree-shaking keeps
per-component imports small.

## Tests

**49 tests passing** (4 files) — added `Organisms.test.tsx` covering
Container/Stack, DataTable (render/sort/filter/empty), Kanban, Dialog,
Sheet, Chat composer, PageHeader, Hero, and CTA.

## Storybook

**85 stories** live on the preview (port 6006), with new groups:
`Organisms/Layout & Navigation`, `Organisms/Dialog & Sheet`,
`Organisms/Data Table & Kanban`, `Organisms/Chat & Wallet`,
`Organisms/Landing Blocks`.

## Notes

- Radix Dialog `Root` is a plain `FC` (no `ref`) — `Dialog`/`Sheet` are plain
  function wrappers, not `forwardRef`.
- `DataTable` sorts and filters client-side with memoized state; columns opt
  into sorting with `sortable: true`.

## Next: Stage 4 — Final polish, docs, and package verification

README/docs, full token reference, accessibility pass, per-component bundle
analysis, and a final full build + test verification.
