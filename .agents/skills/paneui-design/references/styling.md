# Styling & tokens quick reference

Full visual swatches and component tables live on `/docs/styling`.

## Surfaces vs. state fills

| Role | Classes | Use for |
| --- | --- | --- |
| Shell band | `bg-shell` | Outer sidebar and window frame |
| Recessed sheet | `bg-surface-recessed` | Inset content pane, Kanban column |
| Page canvas | `bg-background text-foreground` | Primary page body, tables |
| Resting panel | `bg-card text-card-foreground` | Cards, stat cards, triggers, inputs |
| Floating panel | `bg-popover text-popover-foreground` | Menus, popovers, selects, dialogs, drawers |
| Code well | `bg-code` | Code blocks and inline code chips |
| Sunken trough | `bg-surface-sunken` | Inset card frames, segmented tracks, progress tracks |
| Hover / active fills | `bg-fill-hover`, `bg-fill-active` (`bg-secondary`, `bg-muted`, `bg-accent`) | Row hover, selected nav row, pressed control — never opaque panels |

## Status & emphasis

- **Solid controls**: `bg-primary text-primary-foreground hover:bg-primary-hover`, `bg-destructive text-destructive-foreground hover:bg-destructive-hover`. Never hardcode `text-white` or `hover:bg-primary/90`.
- **Subtle callouts & colored text**: `bg-{role}-subtle text-{role}-text` and `border-{role}-border` (`role` = `primary | info | success | warning | destructive`).
- **Charts**: `var(--chart-1)` … `var(--chart-8)` in order (`bg-chart-1` … `bg-chart-8`). Never use `primary` for chart series.
- **Tags**: `bg-tag-{hue}-bg text-tag-{hue}-text` (`gray | brown | orange | yellow | green | blue | purple | pink | red`).

## Elevation (never stack `border` on shadowed boxes)

- `shadow-border` — flat 1px inset hairline (resting cards, code blocks, table frames, swatches)
- `shadow-raised` — subtle resting lift (outline buttons, select triggers, active segmented thumb, active quick tab)
- `shadow-surface` — anchored popups (menus, popovers, selects, comboboxes, toasts)
- `shadow-xl` — modal overlays (dialogs, drawers, bottom sheets, command palette)
- `shadow-well` — sunken input/track wells
- `frame-hairline` — `::after` 1px inset ring for `overflow-hidden` frames
- `border-border` — internal dividers only (`Separator`, table rows, split-pane rules)

## Radii (8px base, 16px cap)

- `rounded-xs` (2px) · `rounded-sm` / `rounded-control-sm` (4px) · `rounded-md` / `rounded-control-md` (6px) · `rounded-lg` / `rounded-control` (8px) · `rounded-xl` (10px) · `rounded-2xl` (12px) · `rounded-3xl` / `rounded-shell` (16px cap)
- `rounded-full` — circular items only (avatars, dots, switches, slider thumbs, round icon buttons)
- Concentric nesting: `frame-{size} frame-p-{n}` on outer container → `rounded-inner` (or `frame-inner`) on child

## Typography

- Fonts: `font-sans` (Inter), `font-heading` (titles), `font-mono` (JetBrains Mono), `font-serif` (Newsreader)
- UI scale: `text-ui-2xs` (10px) · `text-ui-xs` (11px) · `text-ui-sm` (12px) · `text-ui` (13px default) · `text-ui-lg` (14px)
- Hierarchy: `font-semibold` + `text-balance` for titles, `font-medium` for labels/buttons, `tabular-nums` for dynamic/aligned numbers, `tracking-tight` only at `text-xl` and above
