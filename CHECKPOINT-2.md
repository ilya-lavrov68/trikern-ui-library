# Checkpoint 2 — Primitives & Base Components

**Stage 1 of the Trikern UI build.** All atoms implemented, tested, and documented.

## Created components

| Component | Notes |
|---|---|
| `Button` | 9 variants (primary, secondary, solid, ghost, soft, outline, destructive, outline-destructive, **glass**), 4 sizes, `fullWidth`, `loading` spinner, `ButtonLink` anchor variant |
| `IconButton` | icon-only, 5 variants, 3 sizes, `IconButtonLink` anchor variant |
| `Badge` | 8 variants (outline, soft, primary, success, warning, danger, info, **glass**), 3 sizes |
| `StatusIndicator` | dot + label, 6 tones, optional pulse animation |
| `Avatar` | initials/image fallback, 5 sizes, circle + rounded-square, `AvatarGroup` with `+N` overflow |
| `Separator` | horizontal/vertical, optional centered label |
| `Spinner` | CSS-only rotating ring, 3 sizes |
| `Skeleton` | shimmering placeholder, `circle` option |
| `Progress` | linear, 4 tones, 3 thicknesses, `showValue`, value clamping |
| `CircularProgress` | SVG ring, `showValue` |
| `Switch` | `role=switch`, `aria-checked`, md/lg sizes |
| `Checkbox` | sr-only input + styled box, label associated via `htmlFor` |
| `Radio` / `RadioGroup` | `role=radiogroup`, value-based selection |
| `Slider` | native range, gradient fill, `showValue` |
| `Input` | sizes, error/success states, `prefix`/`suffix` adornments |
| `Textarea` | sizes, error/success states, `resize-y` |
| `Label` | `required` asterisk, `error` tone; `HelperText` + `ErrorText` |
| `Kbd` | keyboard-key indicator |
| `Tooltip` | dependency-free, hover + keyboard focus, 4 sides, `disabled` |

## Interaction & a11y

- Every control is a real semantic element (`<button>`, `<input>`, `<input type=radio>`, `<input type=checkbox>`) for keyboard + screen-reader support.
- Focus rings via `focus-visible` on all interactive primitives.
- Labels associated with inputs via `htmlFor`/`id`.
- `aria-checked`, `aria-busy`, `role=progressbar`, `role=switch`, `role=separator`, `role=tooltip` all wired.
- Reduced-motion respected via the global stylesheet.

## Tests (Vitest + Testing Library)

- **23 tests passing** across `Button.test.tsx` and `FormControls.test.tsx`.
- Covers rendering, variants, state toggling, adornments, value clamping, and a11y attributes.

## Bundle size (Stage 1)

| Output | Size | Gzipped |
|---|---|---|
| `dist/index.js` (ESM) | 43.4 KB | 9.12 KB |
| `dist/index.cjs` | 46.5 KB | — |
| `dist/index.d.ts` | 23.4 KB | — |

> Per-component footprint is far smaller: consumers import only what they use
> and tree-shaking drops the rest. The full index is the upper bound.

## Storybook

48 stories live at the preview (port 6006):
`Primitives/Button`, `Primitives/IconButton`, `Primitives/Badge`,
`Primitives/Avatar`, `Primitives/FormControls`, `Primitives/Indicators`,
`Primitives/Tooltip`, plus the Stage 0 foundations.

## Next: Stage 2 — Molecules & Patterns

Card, ButtonGroup/ToggleGroup, InputGroup/SearchField, Select/Combobox,
DropdownMenu, Tabs/SegmentedControl, Accordion, Breadcrumb, Pagination,
Toast, Alert, EmptyState, Stat/KPI, and the **CommandPalette** (high priority).
