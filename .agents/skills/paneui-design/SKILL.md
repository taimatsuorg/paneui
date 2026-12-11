---
name: paneui-design
description: Create PaneUI components and compose them into blocks, layouts, and pages using semantic tokens and desktop-density conventions.
---

# PaneUI design

Use this guide when creating a new PaneUI component or assembling existing components into blocks, layouts, and pages.

## Install

```bash
npx skills add taimatsuorg/paneui --skill paneui-design
npx shadcn@latest add @paneui/theme
```

Install individual components, blocks, charts, or templates on demand:

```bash
npx shadcn@latest add @paneui/button @paneui/card @paneui/app-shell
```

## 1. Creating a component

Every component owns its visual design, reads theme tokens, and stays composable:

- **Anatomy**: export named parts with `data-slot="<name>"`, define variants with `cva`, and forward `className` through `cn`.
- **Primitives**: wrap `@base-ui/react/*` headless primitives for interactive widgets (dialogs, menus, popovers, selects, tabs, switches) so keyboard navigation, focus management, and ARIA come built in.
- **Desktop density**: default controls are `h-8` (`sm` `h-7`, `xs` `h-6`, `lg` `h-9`), menu rows `26px`, sidebar rows `h-8`, base UI text `text-ui` (`13px`).
- **Tokens & surfaces**: use opaque surfaces (`bg-background`, `bg-card`, `bg-popover`, `bg-surface-recessed`) for panels and translucent fills (`bg-fill-hover`, `bg-fill-active`, `bg-secondary`) for hover/selected states. Pair solid fills with their `-foreground` role (`bg-primary text-primary-foreground`) and colored text off a solid with `-text` (`text-destructive-text`).
- **Shadows & borders**: every elevation token (`shadow-border`, `shadow-raised`, `shadow-surface`, `shadow-xl`) already bundles its own inset hairline — never stack `border` on top of a shadowed panel. Use `border-border` only for internal dividers.
- **Radii & concentric nesting**: derive corners from `--radius` (`8px`, capped at `16px` / `rounded-3xl`). For padded containers holding rounded children, put `frame-{size} frame-p-{n}` on the outer box and `rounded-inner` (or `frame-inner` for another nested layer) on the child.
- **Icons & focus**: import `*Icon` glyphs from `lucide-react` (`size-4` in controls/nav), real third-party marks from `BrandIcon`, and put `focus-visible:ring-2 focus-visible:ring-ring` on every interactive element. Respect `useReducedMotion()` / `motion-reduce:`.
- **Localization**: read `locale` from `useLocale()` for `Intl` number/date/currency formatting and expose optional overridable label props for component-specific copy; only add keys to `locale-provider.tsx` when shared across multiple components (keeping `en` and `zh-CN` keys in parity).

See [`references/components.md`](references/components.md) for a full component template and registry registration steps.

## 2. Composing a block

Blocks wire multiple PaneUI primitives together for a focused workflow (e.g. `CommandPalette`, `AgentComposer`, `FileUpload`, `SignupForm`, `ProjectSidebar`):

- **Compose, don't restyle**: select `variant` and `size` on imported components. Keep `className` on library components to layout contracts (`w-full`, `flex-1`, margins, grid placement) rather than overriding internal colors or radii.
- **Clear state boundaries**: support both controlled (`value` / `onValueChange`, `open` / `onOpenChange`) and uncontrolled (`defaultValue` / `defaultOpen`) usage when practical.
- **Tight copy & data hierarchy**: use `font-semibold` for titles, `font-medium` for labels and actions, `text-muted-foreground` for helper copy, and `tabular-nums` for counters, timers, and numeric columns.
- **Charts & status**: pass `var(--chart-1)` … `var(--chart-8)` in order for chart series; reserve `success`, `warning`, `destructive`, and `info` strictly for semantic state.

See [`references/blocks.md`](references/blocks.md) for block patterns and file organization.

## 3. Building a layout

Choose the shell layout that matches the product surface:

- **Application shell (`AppShell`)**:
  - `layout="inset"` (default): sidebar controls sit directly on `bg-shell` beside an elevated `rounded-shell` `AppShellMain` (`surface="background"` or `"recessed"`). Best for workspaces, docs, and dashboards.
  - `layout="split"`: flush two-column split separated by a 1px `border-border` hairline. Best for dense AI workspaces, editors, and mail clients.
  - Add `collapsible="icon"` for icon-rail collapse, `AppShellSidebarQuickTabs` for multi-view sidebar switching, or `rail={<AppShellRail>…</AppShellRail>}` for a fixed 48px activity rail.
  - On `variant="page"`, `AppShellSidebar` automatically hands off below `lg` to a slide-over `Drawer`.
- **Split panes (`Resizable`)**: use `ResizablePanelGroup` + `ResizablePanel` + `ResizableHandle` for multi-pane consoles (chat + terminal + file preview).
- **Reading & docs layouts**: pair a centered reading column (`max-w-3xl`) with a sticky right-rail `<Outline variant="progress" />` on `xl+` viewports.

See [`references/layouts-pages.md`](references/layouts-pages.md) for layout recipes.

## 4. Building a page

Assemble pages top-to-bottom from consistent PaneUI building blocks:

1. **Header**: `PageHeader` (`PageHeaderTitle`, `PageHeaderDescription`, `PageHeaderActions`) or `AppShellMainHeader` for toolbar breadcrumbs and primary actions.
2. **Overview strip**: `StatCardGroup` / `StatCard` or `UsageMeter` for KPIs with `tabular-nums`.
3. **Primary content**: `Card` (plain `shadow-border` for dashboards; `variant="inset"` + `CardPanel` for demos/code/media), `DataTable` / `SimpleTable`, `TrendChart` / `BarList` / `DonutChart`, or `SettingsSection` for grouped preferences.
4. **Navigation & overlays**: `Tabs` or `SegmentedControl` for view switching, `CommandPalette` for ⌘K actions, `Dialog` / `Drawer` / `BottomSheet` for secondary flows, and `EmptyState` when a list has no rows.
5. **Template part naming**: inside full-page templates, name local helper files under `parts/` for their role (`parts/workspace-sidebar.tsx`, `parts/analytics-data.ts`) so they never collide with registry item names on install.

## References

| File | Covers |
| --- | --- |
| [`references/components.md`](references/components.md) | Creating new components, Base UI wiring, variants, icons, accessibility, registry registration |
| [`references/blocks.md`](references/blocks.md) | Composing primitives into domain blocks without style forks |
| [`references/layouts-pages.md`](references/layouts-pages.md) | `AppShell` layouts, split panes, docs chrome, and full-page blueprints |
| [`references/styling.md`](references/styling.md) | CSS token cheat sheet: surfaces, fills, status roles, shadows, radii, typography, and charts |
