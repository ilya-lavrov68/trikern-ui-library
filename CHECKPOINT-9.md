# CHECKPOINT-9 — Stage 8: Landing + Documentation Site

**Branch:** `arena/9217f3b0-trikern-ui-library`
**Status:** ✅ complete & committed

## Objective

The user asked for a **site** that is a **landing page + documentation with a sidebar**,
describing the library **without marketing fluff** — simple, clear and, above all,
**beautiful**, with **no neuro-slop details**. On mobile, navigation must be a
**popover menu from the top** (like tryliner.fun).

The user confirmed three decisions before the build:

| Decision | Choice |
|---|---|
| Tech stack | **Vite + React + react-router (SPA)** |
| Mobile nav | **Popover from the top** (hamburger → top popover) |
| Docs scope | **All components (~70)** |

## What was built

A new workspace **`apps/site`** — a Vite + React 19 + Tailwind CSS v4 + react-router
SPA that **dogfoods** `@trikern/react` (the site is itself a live showcase of the
component library).

### Structure
```
apps/site/
  package.json          @trikern/site — Vite + React + react-router-dom
  vite.config.ts        react + tailwind plugins, allowedHosts for preview
  index.html
  src/
    main.tsx            BrowserRouter + ThemeProvider
    index.css           Tailwind v4 + @trikern/react/styles + fonts + site styles
    App.tsx             Routes
    layout/
      SiteHeader.tsx    sticky glass header; desktop nav + mobile hamburger popover
      DocsLayout.tsx    docs shell: desktop sidebar + mobile contents popover
      DocsSidebar.tsx   category → component nav
    pages/
      Landing.tsx       landing: hero, live showcase, features, packages, CTA, footer
      DocsHome.tsx      introduction + install + quick start + category overview
      ComponentDoc.tsx  per-component page: preview + usage + prev/next
      NotFound.tsx      404
    lib/registry/       the full docs registry (all ~70 components, 10 categories)
```

### Landing page (no marketing, clean)
- Hero with a glass badge, headline, subtitle and two actions.
- A live showcase strip built from `GlassPanel` + `Gradient` + `BigNumber` (the site
  renders real components, not mockups).
- A "What this is" section with a 6-cell bento of factual features.
- Two package cards (`@trikern/react`, `@trikern/react-native`) with install commands.
- A glass CTA and a footer. No marketing superlatives — just what the library is.

### Documentation (sidebar)
- **10 categories** covering **all components** (~70): Getting Started, Foundation,
  Atoms, Molecules, Patterns, Organisms, Layout, Brand Reference, Landing, Mobile,
  Hooks.
- Each component page has a **live, interactive example** and a **usage snippet**.
- Desktop: a sticky left **sidebar**. Mobile: a **Contents popover** from the top.

### Mobile navigation (popover from the top)
- The header hamburger opens a **glass popover** (library `Popover`) anchored to the
  button, dropping from the top — matching the requested tryliner.fun pattern.
- It contains the top-level nav (Home, Docs) plus a theme toggle.

## Design fidelity
- The site **uses the library's own tokens and components** — matte-glass surfaces
  (`GlassPanel`, `tk-glass`), gradients, the display/body fonts — so it is on-brand by
  construction.
- Both light and dark themes via `ThemeProvider`.
- No neuro-slop: restrained gradients, generous spacing, clean hierarchy.

## Verification
- `@trikern/site` typecheck: ✅ 0 errors.
- `@trikern/site` production build: ✅ (Vite, 1898 modules).
- Root typecheck (all 5 workspaces): ✅ 0 errors.
- Dev server: ✅ running on port 5173, preview host accepted (`server.allowedHosts`).

## Commands
- `npm run site` — start the dev server (http://localhost:5173)
- `npm run site:build` — production build
- `npm run site:preview` — preview the build

## Notes
- Interactive examples that need state (Switch, Checkbox, Radio, Slider, Combobox,
  DatePicker, etc.) use internal `useState` so they work standalone on each page.
- `ButtonLink` / `buttonVariants` are used for in-app links to avoid nesting a
  `<button>` inside an `<a>` (invalid DOM) while keeping SPA client-side navigation.
- Solar icons are imported from `@solar-icons/react/linear` (the linear family the
  library uses); the hamburger icon is `HamburgerMenuIcon` (there is no `MenuIcon`
  in the linear family).

---

## Stage 8b — GitHub Pages deployment via CI

Added automated deployment of the site to **GitHub Pages** through GitHub Actions.

### Changes
- **`apps/site/vite.config.ts`** — `base` is now configurable via the `DEPLOY_BASE`
  env var (default `/` for local dev/preview). The CI build sets
  `DEPLOY_BASE=/trikern-ui-library/` so asset URLs align with the Pages subpath.
- **`apps/site/src/main.tsx`** — `BrowserRouter` now derives its `basename` from
  `import.meta.env.BASE_URL` (trailing slash stripped), so client-side routing works
  under the `/trikern-ui-library` subpath on Pages while staying at root locally.
- **`apps/site/src/vite-env.d.ts`** — added `vite/client` types so `import.meta.env`
  is typed.
- **`.github/workflows/deploy.yml`** — two-job workflow:
  - `build`: checkout → `npm ci` → build `@trikern/react` (the site imports its
    `dist/`) → typecheck the site → build the site with `DEPLOY_BASE` → copy
    `index.html` → `404.html` (SPA fallback so deep links / refreshes on `/docs/…`
    boot the SPA instead of a hard 404) → upload Pages artifact.
  - `deploy`: `actions/deploy-pages` to the `github-pages` environment.

### Triggers
- Auto-deploy on push to `main`.
- Manual deploy via `workflow_dispatch` from any branch (useful to preview the
  current branch from the Actions tab).

### Required repo setting
GitHub Pages → Settings → **Build and deployment → Source → GitHub Actions** must be
selected before the workflow can publish.

### Verification
- Deploy-mode build (`DEPLOY_BASE=/trikern-ui-library/`) succeeds; built `index.html`
  references `/trikern-ui-library/assets/…`; `404.html` fallback created.
- Local dev/preview still serves at root (`base=/`).
- Root typecheck (all workspaces): 0 errors.
