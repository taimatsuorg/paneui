# Building layouts & pages

## Application shells (`AppShell`)

Use `AppShell` as the root frame for desktop-grade applications:

```tsx
<AppShell variant="page" layout="inset">
  <AppShellSidebar collapsible="icon">
    <AppShellSidebarHeader>
      <AppShellSwitcher name="Acme" avatar={…} trailing={<AppShellTrigger />}>
        <AppShellSwitcherItem name="Acme" description="Workspace" selected />
      </AppShellSwitcher>
      <AppShellSidebarSearch shortcut="⌘K" />
      <AppShellSidebarQuickTabs aria-label="Views">
        <AppShellSidebarQuickTab icon={<HomeIcon />} label="Home" active />
        <AppShellSidebarQuickTab icon={<InboxIcon />} label="Inbox" />
      </AppShellSidebarQuickTabs>
    </AppShellSidebarHeader>

    <AppShellSidebarContent>
      <AppShellSidebarGroup>
        <AppShellSidebarGroupLabel>Workspace</AppShellSidebarGroupLabel>
        <AppShellSidebarMenu>
          <AppShellSidebarItem icon={<LayersIcon />} label="Issues" badge={12} active />
        </AppShellSidebarMenu>
      </AppShellSidebarGroup>
    </AppShellSidebarContent>

    <AppShellSidebarFooter bordered={false}>
      <AppShellSidebarUser name="Alex" email="alex@acme.dev" avatar={…}>
        …
      </AppShellSidebarUser>
    </AppShellSidebarFooter>
  </AppShellSidebar>

  <AppShellMain surface="recessed">
    <AppShellMainHeader>…</AppShellMainHeader>
    {/* Page body */}
  </AppShellMain>
</AppShell>
```

### Choosing a layout

| Layout | Surface structure | Best for |
| --- | --- | --- |
| `AppShell layout="inset"` | Navigation on `bg-shell`, elevated `rounded-shell` `AppShellMain` (`background` or `recessed`) | SaaS consoles, analytics dashboards, docs sites, issue trackers |
| `AppShell layout="split"` | Two-column flush split divided by `border-border` | AI workspaces, chat apps, code/document editors, mail clients |
| `AppShell` + `rail={<AppShellRail>}` | Fixed 48px primary icon strip + collapsible secondary panel | Multi-mode workspaces (files, search, git, extensions) |
| `ResizablePanelGroup` | Draggable multi-pane columns/rows with persistent sizes | Side-by-side chat + preview + terminal docks |
| Bento canvas (`bg-shell` + `rounded-3xl bg-card`) | Sidebar-free grid of elevated cards | Landing pages, component galleries, showcase hubs |

## Page blueprints

### 1. Analytics / Dashboard page
- Top bar: `PageHeader` with title, date-range `Select` or `DatePicker`, and export `Button`.
- KPI strip: `StatCardGroup` with 3–4 `StatCard` items (`tabular-nums` values and trend deltas).
- Charts row: 2-column grid (`grid-cols-1 gap-4 lg:grid-cols-12`) pairing `TrendChart` (col-span-8) and `BarList` or `DonutChart` (col-span-4) inside `Card` (`shadow-border`).
- Detail table: `DataTable` with search, filter menu, sorting, and `Pagination`.

### 2. Settings page
- Top bar: `PageHeader` + optional `Tabs` for sections (`General`, `Billing`, `Integrations`, `Team`).
- Content column (`max-w-3xl`): stacked `SettingsSection` cards with `SettingsRow` rows (`Switch`, `Select`, `Input`, `SettingsRowLink`) and `AlertDialog` for destructive actions.

### 3. Documentation / Reading page
- Centered reading column (`max-w-3xl`) inside `bg-surface-recessed` with `PageHeader size="lg"`, `typeset typeset-docs` prose (using `not-typeset` on embedded UI), `CodeBlock`, `SimpleTable`, and a sticky right-rail `<Outline variant="progress" />` on `xl+`.

### 4. AI / Agent workspace page
- `AppShell layout="split"` (or `ResizablePanelGroup`) with `ProjectSidebar` / `ThreadListItem` on the left, `MessageScroller` + `AgentComposer` in the center stage, and a collapsible right/bottom dock hosting `TerminalView`, `FileTree`, and `FileDiff`.

## Template file conventions

- Keep full-page templates modular under a `parts/` directory.
- Name part files for their role (`parts/workspace-sidebar.tsx`, `parts/analytics-data.ts`) — never give a part file the same name as a registry item (`parts/avatar.tsx`, `parts/button.tsx`) to avoid install collisions.
- Wrap long-lived modals/drawers in mounted components controlled via `open` so exit transitions play cleanly.
