# Руководство по Trikern UI / Trikern UI Guide

> Документация на двух языках. Первая часть — по-русски, ниже — полный
> английский вариант. Оба раздела самодостаточны.
>
> *Documentation in two languages. The first part is in Russian, below is the
> full English version. Both sections are self-contained.*

---

# 🇷🇺 Раздел 1. Trikern UI — подробно

## Что это такое

Trikern UI — это библиотека компонентов для **React 19**, написанная на
**TypeScript** с стилизацией через **Tailwind CSS v4**. Её главная особенность —
это **плоское матовое стекло**: поверхности выглядят мягко,  semi-прозрачно,
с размытым фоном и **обязательной текстурой шума**.

Почему важен шум? Если применить только `backdrop-filter: blur(...)`, поверхность
выглядит глянцевой и «мыльной». Если добавить к размытию лёгкую текстуру шума,
получается матовый, ледяное-ополченный фурнитурный эффект — именно то, что
вы видите в настоящих современных интерфейсах. В Trikern шум **не опциональный**:
любое стеклянное поверхность всегда получает и размытие, и шум.

Дизайн балансирует на 50/50 между двумя стилями: **мягкая современность**
(банковские приложения, финтех, wallet-экран) и **чистая техничность**
(командный палетка, интерфейсы ИИ-агентов). Интерфейсы строятся «с запасом» —
большие отступы, крупные заголовки, комфортные клики.

Библиотека **не является копией shadcn/ui** — ни структуры, ни названий, ни
системы радиусов, ни цветов. Всё написано с нуля на базе собственной системы
токенов Trikern.

## Что нужно, чтобы начать

**Установите пакет и стили:**

```bash
npm install @trikern/react
```

Radix — это «головные» примитивы, которые используются только где это
действительно нужно (модалки, меню, выбор, аккордеоны, всплывающие уведомления).
Они не пакуются в дистрибутив, а идут как `peerDependencies` — установите их
один раз в своём приложении:

```bash
npm install @radix-ui/react-dialog @radix-ui/react-menu @radix-ui/react-select \
  @radix-ui/react-tabs @radix-ui/react-accordion @radix-ui/react-toast
```

**Подключите стили один раз** в корневой компонент приложения. Стилишник
*не* пакуется в JS — вы контролируете, как его отдавать:

```tsx
import '@trikern/react/styles'
```

## Первый экран

Всё начинается с `ThemeProvider` — он задаёт тему (светлая/тёмная) и делает
токены доступными. Окружайте ваше приложение один раз:

```tsx
import '@trikern/react/styles'
import { ThemeProvider, GlassPanel, Button } from '@trikern/react'

export function App() {
  return (
    <ThemeProvider>
      <GlassPanel>
        <Button>Продолжить</Button>
      </GlassPanel>
    </ThemeProvider>
  )
}
```

`GlassPanel` — это базовая стеклянная поверхность. А `Button` — кнопка в
брендовом синем цвете. Всё, первый компонент уже работает.

## Как работают темы

Trikern умеет **светлую и тёмную темы**. Переключение происходит через
`useTheme` хук или атрибуты `data-theme` на контейнере:

```tsx
import { useTheme, ThemeProvider } from '@trikern/react'

function Toggle() {
  const { theme, toggle } = useTheme()
  return <button onClick={toggle}>Сейчас: {theme}</button>
}
```

Все цветовые токены определены для обеих тем. Переклютив тему — и вся
библиотека мгновенно адаптируется, ничего вручную менять не нужно.

## Как выглядит «матовое стекло»

Всё стеклянное в библиотеке опирается на один CSS-класс — `.tk-glass`. Он
делает сразу две вещи:

1. **Размывает фон** через `backdrop-filter: blur(...) saturate(1.4)`
2. **Накладывает шум** — SVG-слой с фрактальным шумом через `::before`
   с режимом наложения `overlay`

Шум настраивается переменной `--tk-glass-noise-opacity`, степень размытия —
`--blur-glass`. Если вы видите компонент с классом `tk-glass`, можете быть
уверены: у него и размытие, и шум есть.

## Компоненты — что и для чего

Библиотека делится на четыре слоя, от простых к сложным.

### 1. Основа (foundation)
- **`Logo`** — брендовый «Y»-маркер Trikern
- **`Icon`** — универсальная обёртка для иконы (почти всегда с Solar Icons)
- **`GlassPanel`** — базовая матовая стеклянная поверхность

### 2. Атомы (atoms) — простые элементы
- **`Button`**, **`IconButton`** — кнопки (primary, secondary, ghost, soft, outline, glass, destructive)
- **`Badge`** / **`StatusIndicator`** — метки и индикаторы статуса
- **`Avatar`** / **`AvatarGroup`** — аватары
- **`Input`**, **`Textarea`**, **`Label`**, **`HelperText`**, **`ErrorText`** — поля формы
- **`Checkbox`**, **`Radio`** / **`RadioGroup`**, **`Switch`**, **`Slider`** — выбор и переключатели
- **`Spinner`**, **`Skeleton`**, **`Progress`** / **`CircularProgress`** — загрузка и прогресс
- **`Separator`**, **`Kbd`**, **`Tooltip`** — вспомогательные элементы

### 3. Молекулы и паттерны (molecules & patterns)
- **`Card`** — контейнер с несколькими вариантами (elevated, bordered, glass, interactive)
- **`ButtonGroup`**, **`ToggleGroup`**, **`SegmentedControl`** — группы кнопок и переключателей
- **`Alert`** — уведомление-предупреждение
- **`EmptyState`** — пустое состояние
- **`Stat`** — индикатор цифры с анимацией count-up
- **`Breadcrumb`**, **`Pagination`** — навигация
- **`Tabs`**, **`Accordion`** — вкладки и аккордеоны
- **`DropdownMenu`**, **`Select`** — выпадающие меню и селект
- **`Toast`** (`ToastProvider` / `Toaster` / `useToast`) — всплывающие уведомления
- **`InputGroup`** / **`SearchField`** — поля с украшениями (иконки до/после)
- **`CommandPalette`** — командная палетка по ⌘K с фильтром и навигацией с клавиатуры

### 4. Организмы и сложные блоки (organisms & blocks)
- **`Dialog`**, **`Sheet`** — модалка и выезжающая панель
- **`Sidebar`**, **`Navbar`** — скелеты приложения
- **`PageHeader`**, **`SectionHeader`**, **`Footer`** — заголовки страниц и футер
- **`DataTable`** — таблица с сортировкой и фильтром (без тяжёлых зависимостей)
- **`Kanban`** — доска с задачами
- **`Chat`** / **`ChatMessage`** / **`AIThinking`** / **`ChatComposer`** — чат и «думка» ИИ
- **`Wallet`** / **`WalletActions`** / **`TransactionRow`** — карточка баланса и операции
- **`IntegrationCard`** / **`IntegrationGrid`** — карточки интеграций
- Layout-хелперы: **`Container`**, **`Stack`**, **`Flex`**, **`Grid`**, **`AspectRatio`**, **`ScrollArea`**
- Landing-блоки: **`Hero`**, **`Bento`**, **`BentoCell`**, **`CTA`**

## Пример: соберём экран

Представьте экран «обзор проекта»: заголовок, таблица проектов и всплывающее
уведомление. Соберём это из готовых блоков:

```tsx
import {
  PageHeader, Button, DataTable, ToastProvider, Toaster, useToast,
} from '@trikern/react'

function ProjectsPage() {
  const toast = useToast()

  return (
    <div className="mx-auto max-w-5xl p-6">
      <PageHeader
        title="Проекты"
        description="Состояние дел, миленьких и команды."
        actions={<Button onClick={() => toast.toast({ title: 'Новый проект' })}>+ Проект</Button>}
      />

      <DataTable
        filterable
        getRowKey={(r) => r.id}
        columns={[
          { key: 'name', header: 'Название', cell: (r) => r.name, sortable: true },
          { key: 'status', header: 'Статус', cell: (r) => r.status },
        ]}
        data={projects}
      />

      <Toaster />
    </div>
  )
}

// Окружайте приложение одним провайдером:
// <ToastProvider><App /></ToastProvider>
```

Компоненты compose-ятся между собой: atoms строят molecules, molecules —
organisms. Вы не зависите от конкретной структуры — берите только то, что
нужно.

## Иконки

Иконки берутся **только из Solar Icons** (`@solar-icons/react`). Для обычного
UI — Linear, для акцентов и особых меню — Duotone. Подключайте нужную иконку и
просто передайте её в компонент через проп `icon`:

```tsx
import { HomeIcon } from '@solar-icons/react/linear'
import { SidebarNavItem } from '@trikern/react'

<SidebarNavItem icon={<HomeIcon className="h-4 w-4" />}>Главная</SidebarNavItem>
```

## Доступность

Bibлиотека стремится к **WCAG 2.2 AA**:

- Все интерактивные элементы имеют **видимые фокусные кольца**
  (`focus-visible`), которые хорошо видны на любом фоне.
- Поддерживаются правильные ARIA-атрибуты и семантические роли:
  `alert`, `radiogroup`, `status`, `progressbar`, `aria-sort` и другие.
- Где это критично, используются Radix-примитивы — они берут на себя
  перехват фокуса, навигацию с клавиатуры и порталы.
- При строгом отключении анимации (`prefers-reduced-motion`) всё
  автоматически замедляется или отключается.

## Размер пакета

Radix-примитивы **не пакуются** в дистрибутив — они внешние и tree-shakeable.
Полный ESM-бандл всех компонентов — около **23 КБ в gzip**. А при
импорте одного компонента тратится ещё меньше: например, `Button` — ~1.5 КБ,
`Badge` — ~0.8 КБ, `Card` — ~0.8 КБ (в gzip). Благодаря tree-shaking вы
платите только за то, что реально используете.

## Команды для разработки

| Команда | Зачем |
|---|---|
| `npm run build` | Собрать `@trikern/react` (ESM + CJS + типы) |
| `npm run dev` | Запустить Storybook на http://localhost:6006 |
| `npm run typecheck` | Проверить типы во всех workspaces |
| `npm run test` | Запустить unit-тесты |
| `npm run tokens` | Пересобрать цветовые шкалы из бренд-якорей |

## Итог

Trikern UI — это готовый набор ~45 компонентов, который даёт вам единый,
согласованный стиль: плоское матовое стекло, просторные интерфейсы, светлая и
тёмная темы, доступность и малый бандл. Вы тратите меньше времени на
стилизацию и больше — на бизнес-логику.

---

# 🇬🇧 Part 2. Trikern UI — in depth

## What it is

Trikern UI is a component library for **React 19**, written in **TypeScript**
with styling powered by **Tailwind CSS v4**. Its defining feature is **flat
matte glass**: surfaces look soft, semi-transparent, with a blurred background
and a **mandatory noise texture**.

Why does the noise matter? If you apply only `backdrop-filter: blur(...)`, a
surface reads as glossy and "soapy". Adding a subtle noise texture on top of
the blur produces a matte, frosted effect — the kind you see in genuinely
modern interfaces. In Trikern the noise is **not optional**: every glass surface
always gets both blur and noise.

The design strikes a 50/50 balance between two moods: **soft modern** (banking
apps, fintech, wallet screens) and **clean technical** (command palettes, AI
agent interfaces). Interfaces are built generously — large spacing, big
headings, comfortable tap targets.

The library is **deliberately not shadcn/ui** — no copied structure, naming,
radius scale, or colour patterns. Everything is authored from scratch on top
of Trikern's own token system.

## Getting started

**Install the package and the styles:**

```bash
npm install @trikern/react
```

Radix provides the "headless" primitives, used only where it is truly needed
(dialogs, menus, selects, accordions, toasts). They are not bundled into the
distribution — they ship as `peerDependencies`, so install them once in your
app:

```bash
npm install @radix-ui/react-dialog @radix-ui/react-menu @radix-ui/react-select \
  @radix-ui/react-tabs @radix-ui/react-accordion @radix-ui/react-toast
```

**Import the stylesheet once** at your app root. The stylesheet is *not* bundled
into the JS — you control how it is delivered:

```tsx
import '@trikern/react/styles'
```

## Your first screen

Everything starts with `ThemeProvider`, which sets the theme (light/dark) and
makes the tokens available. Wrap your app once:

```tsx
import '@trikern/react/styles'
import { ThemeProvider, GlassPanel, Button } from '@trikern/react'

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

`GlassPanel` is the base glass surface, and `Button` is the brand-blue button.
That's it — your first component is working.

## How themes work

Trikern supports **light and dark themes**. Switching happens through the
`useTheme` hook or `data-theme` attributes on a container:

```tsx
import { useTheme } from '@trikern/react'

function Toggle() {
  const { theme, toggle } = useTheme()
  return <button onClick={toggle}>Current: {theme}</button>
}
```

Every colour token is defined for both themes. Flip the theme and the whole
library adapts instantly — no manual tweaking required.

## What "matte glass" is

Every glass surface in the library relies on a single CSS class — `.tk-glass`.
It does two things at once:

1. **Blurs the background** via `backdrop-filter: blur(...) saturate(1.4)`
2. **Overlays noise** — an SVG layer with fractal noise via `::before`
   at `mix-blend-mode: overlay`

The noise is tuned by the `--tk-glass-noise-opacity` variable, the blur by
`--blur-glass`. If you see a component with the `tk-glass` class, you can be
sure it has both blur and noise.

## The components — what and why

The library is organised into four layers, from simple to complex.

### 1. Foundation
- **`Logo`** — the Trikern "Y" brand mark
- **`Icon`** — a universal icon wrapper (almost always with Solar Icons)
- **`GlassPanel`** — the base matte glass surface

### 2. Atoms — simple elements
- **`Button`**, **`IconButton`** — buttons (primary, secondary, ghost, soft, outline, glass, destructive)
- **`Badge`** / **`StatusIndicator`** — labels and status indicators
- **`Avatar`** / **`AvatarGroup`** — avatars
- **`Input`**, **`Textarea`**, **`Label`**, **`HelperText`**, **`ErrorText`** — form fields
- **`Checkbox`**, **`Radio`** / **`RadioGroup`**, **`Switch`**, **`Slider`** — selection & toggles
- **`Spinner`**, **`Skeleton`**, **`Progress`** / **`CircularProgress`** — loading & progress
- **`Separator`**, **`Kbd`**, **`Tooltip`** — helper elements

### 3. Molecules & patterns
- **`Card`** — container with several variants (elevated, bordered, glass, interactive)
- **`ButtonGroup`**, **`ToggleGroup`**, **`SegmentedControl`** — button groups & toggles
- **`Alert`** — alert banner
- **`EmptyState`** — empty state
- **`Stat`** — a number indicator with count-up animation
- **`Breadcrumb`**, **`Pagination`** — navigation
- **`Tabs`**, **`Accordion`** — tabs and accordions
- **`DropdownMenu`**, **`Select`** — dropdowns and selects
- **`Toast`** (`ToastProvider` / `Toaster` / `useToast`) — toast notifications
- **`InputGroup`** / **`SearchField`** — fields with adornments (icons before/after)
- **`CommandPalette`** — a ⌘K command palette with filtering and keyboard navigation

### 4. Organisms & complex blocks
- **`Dialog`**, **`Sheet`** — modal and sliding drawer
- **`Sidebar`**, **`Navbar`** — app shells
- **`PageHeader`**, **`SectionHeader`**, **`Footer`** — page headers and footer
- **`DataTable`** — table with sorting and filtering (no heavy dependency)
- **`Kanban`** — task board
- **`Chat`** / **`ChatMessage`** / **`AIThinking`** / **`ChatComposer`** — chat and AI "thinking"
- **`Wallet`** / **`WalletActions`** / **`TransactionRow`** — balance card and transactions
- **`IntegrationCard`** / **`IntegrationGrid`** — integration cards
- Layout helpers: **`Container`**, **`Stack`**, **`Flex`**, **`Grid`**, **`AspectRatio`**, **`ScrollArea`**
- Landing blocks: **`Hero`**, **`Bento`**, **`BentoCell`**, **`CTA`**

## Example: building a screen

Imagine a "project overview" screen: a header, a table of projects, and a toast
notification. Let's compose it from ready-made blocks:

```tsx
import {
  PageHeader, Button, DataTable, ToastProvider, Toaster, useToast,
} from '@trikern/react'

function ProjectsPage() {
  const toast = useToast()

  return (
    <div className="mx-auto max-w-5xl p-6">
      <PageHeader
        title="Projects"
        description="Status of your work, milestones and team activity."
        actions={<Button onClick={() => toast.toast({ title: 'New project' })}>+ Project</Button>}
      />

      <DataTable
        filterable
        getRowKey={(r) => r.id}
        columns={[
          { key: 'name', header: 'Name', cell: (r) => r.name, sortable: true },
          { key: 'status', header: 'Status', cell: (r) => r.status },
        ]}
        data={projects}
      />

      <Toaster />
    </div>
  )
}

// Wrap the app in one provider:
// <ToastProvider><App /></ToastProvider>
```

Components compose: atoms build molecules, molecules build organisms. You are
not tied to any fixed structure — take only what you need.

## Icons

Icons come **only from Solar Icons** (`@solar-icons/react`). Linear for regular
UI, Duotone for accents and special menus. Import the icon you need and pass it
to a component via the `icon` prop:

```tsx
import { HomeIcon } from '@solar-icons/react/linear'
import { SidebarNavItem } from '@trikern/react'

<SidebarNavItem icon={<HomeIcon className="h-4 w-4" />}>Home</SidebarNavItem>
```

## Accessibility

The library aims for **WCAG 2.2 AA**:

- Every interactive element has a **visible focus ring** (`focus-visible`)
  that stands out on any background.
- Correct ARIA attributes and semantic roles are supported: `alert`,
  `radiogroup`, `status`, `progressbar`, `aria-sort`, and more.
- Where it matters, Radix primitives take over focus-trapping, keyboard
  navigation, and portals.
- Under strict motion reduction (`prefers-reduced-motion`) everything
  automatically slows down or disables.

## Bundle size

Radix primitives are **not bundled** into the distribution — they are external
and tree-shakeable. The full ESM bundle of all components is about **29 KB
gzipped**. Importing a single component costs even less: for example, `Button`
is ~1.5 KB, `Badge` ~0.8 KB, `Card` ~0.8 KB (gzipped). Thanks to tree-shaking
you only pay for what you actually use.

## Development commands

| Command | What it does |
|---|---|
| `npm run build` | Build `@trikern/react` (ESM + CJS + types) |
| `npm run dev` | Start Storybook at http://localhost:6006 |
| `npm run typecheck` | Type-check all workspaces |
| `npm run test` | Run unit tests |
| `npm run tokens` | Regenerate colour scales from brand anchors |

## The takeaway

Trikern UI is a complete set of ~45 components that gives you a single,
coherent style: flat matte glass, generous interfaces, light and dark themes,
accessibility, and a small bundle. You spend less time styling and more time on
your product's logic.

---

# Дополнение: моно-репозиторий и React Native

Библиотека lives в моно-репозитории с двумя пакетами и общей системой токенов:

- **`@trikern/tokens`** — общие токены дизайна (единый источник истины).
- **`@trikern/react`** — веб-компоненты (React 19 + Tailwind CSS v4). Всё,
  что описано выше в этом руководстве.
- **`@trikern/react-native`** — мобильные компоненты (React Native), sharing
  те же токены. Мобильные паттерны — `BottomNav`, `SafeArea`, `Sheet`
  (нижний抽屉), atoms — `Button`, `Card`, `Input`, `Badge`, `Switch`,
  `Avatar`, `GlassPanel`.

Визуал на мобильном и десктопе единый: одинаковые цвета, радиусы, спейсинги,
моушен. В RN нет CSS `backdrop-filter`, поэтому `GlassPanel` рендерит
полупрозрачную поверхность, а реальное blur подключается через `expo-blur`.

---

# Supplement: monorepo & React Native

The library lives in a monorepo with two platform packages and one shared
token system:

- **`@trikern/tokens`** — shared design tokens (single source of truth).
- **`@trikern/react`** — web components (React 19 + Tailwind CSS v4).
  Everything described above in this guide.
- **`@trikern/react-native`** — mobile components (React Native), sharing the
  same tokens. Mobile patterns — `BottomNav`, `SafeArea`, `Sheet` (bottom
  drawer) — plus the atoms: `Button`, `Card`, `Input`, `Badge`, `Switch`,
  `Avatar`, `GlassPanel`.

The look is unified across mobile and desktop: the same colours, radii,
spacing and motion. RN has no CSS `backdrop-filter`, so `GlassPanel` renders a
translucent surface, with real blur available via `expo-blur`.

---

# Supplement: brand-reference patterns (Stage 7)

The reference mockups define the visual base of the brand. Every pattern below is
available in **both** `@trikern/react` (web) and `@trikern/react-native` (mobile):

- **`Gradient` / `GradientCard`** — soft brand gradients from the `gradients`
  token set (`warm`, `pastel`, `teal`, `brand`, `sunset`, `indigo`). RN ships a
  dependency-free `LinearGradient` helper (interpolated colour bands), so no
  `expo-linear-gradient` is required.
- **`BigNumber`** — oversized bold metrics (wallet balances, KPIs).
- **`Checklist` / `ChecklistItem`** — onboarding checklists with circular
  done / active-progress / idle markers.
- **`IconTray` / `IconTrayItem`** — connection trays on a pastel gradient with
  circular app-icon buttons.
- **`PromoCard`** — media + text + action promotional cards.
- **`AssetRow`** — stock / asset rows with amount and change badge.
- **`AgentCard` / `AgentThinking`** — AI planning cards with a gradient header
  and a "Thinking…" state.
- **`ProgressCard`** — onboarding progress with a large percentage + track.
- **`Avatar`** — gained `ring` + `gradientRing` for the gradient-ring avatar.

Cross-cutting rules: matte-glass surfaces are mandatory (blur + noise + 1px
border), gradients are used sparingly on highlight surfaces, shapes are
medium-to-large rounded (not extreme pills), metrics are large and bold, and
both dark and light themes are supported via the shared tokens / `useColors()`.

On RN, which has no SVG by default, `Checklist` markers and the `ProgressCard`
track use View-based approximations; layer `react-native-svg` for a circular
progress ring if needed.
