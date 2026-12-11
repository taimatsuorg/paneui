# Creating components

## Standard component template

```tsx
"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@paneui/ui/lib/utils"

const pillVariants = cva(
  "inline-flex items-center justify-center gap-1.5 rounded-control font-medium transition-colors duration-150 outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-64",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary-hover active:bg-primary-active",
        outline: "bg-card text-foreground shadow-raised hover:shadow-raised-hover active:bg-fill-active",
        ghost: "text-muted-foreground hover:bg-fill-hover hover:text-foreground active:bg-fill-active",
      },
      size: {
        xs: "h-6 px-2 text-ui-xs rounded-control-sm",
        sm: "h-7 px-2.5 text-ui-sm rounded-control-md",
        default: "h-8 px-3 text-ui",
        lg: "h-9 px-3.5 text-ui-lg",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

type StatusPillProps = React.ComponentProps<"button"> & VariantProps<typeof pillVariants>

function StatusPill({ className, variant, size, ...props }: StatusPillProps) {
  return (
    <button
      type="button"
      data-slot="status-pill"
      className={cn(pillVariants({ variant, size }), className)}
      {...props}
    />
  )
}

export { StatusPill, pillVariants, type StatusPillProps }
```

## Component guidelines

- **Headless primitives**: build overlays, menus, selects, tabs, dialogs, and switches on `@base-ui/react/*`. Keep menu/select/combobox labels inside their `*Group` (`<MenuGroup><MenuLabel>…</MenuLabel></MenuGroup>`). For glanceable popups that also need touch/keyboard click access or interactive footer actions, prefer `PopoverTrigger` with `openOnHover` + `delay`/`closeDelay` over `HoverCard`.
- **Composing `<Button>` inside Base UI `render`**: ESLint (`shadcn/require-static-classes`) requires static `className` strings on composed PaneUI components like `<Button>`. Put `data-tone={tone}` (or similar data attributes) and caller `className` on the Base UI trigger (`<PopoverTrigger data-tone={tone} className={className} render={<Button className="data-[tone=warning]:text-warning-text ..." />} />`) instead of passing `cn(...)` directly to `<Button>`.
- **Concentric geometry**: any container with padding and rounded children puts `frame-{size} frame-p-{n}` on the root and `rounded-inner` on the child (`frame-inner` when the child itself pads another layer). Never combine `frame-inner` and `rounded-inner` on the same element.
- **Elevation**: use `shadow-border` for resting cards/code/tables, `shadow-raised` for outline controls/triggers, `shadow-surface` for popovers/menus, `shadow-xl` for modals/drawers, and `shadow-well` for inputs/tracks. Never pair `border` with a shadow token on the same box.
- **Icons & inline SVGs**: use `*Icon` named imports from `lucide-react`. Mark leading/trailing glyphs in buttons with `data-icon="inline-start"` / `"inline-end"` for optical padding. Give every icon-only button an `aria-label`. Use `BrandIcon` with named exports from `@ridemountainpig/svgl-react` for third-party logos. Note that `Button` applies `opacity-80` to child `<svg>` elements unless an explicit `opacity-*` class (e.g. `opacity-100`) is set — add `opacity-100` to custom progress rings or charts placed inside a button.
- **Motion & accessibility**: transition named properties (`transition-colors`, `transition-[box-shadow,background-color]`) at `duration-150`/`200`; keep springs bounce-free (`bounce: 0`); fall back to an opacity fade under `useReducedMotion()` / `motion-reduce:`.
- **Localization**: read `locale` from `useLocale()` for `Intl` formatting and provide optional label override props for component-specific strings. Only add shared UI strings to `packages/ui/src/components/locale-provider.tsx` (keep `en` and `zh-CN` keys identical).
- **Logical alignment**: prefer `text-start`/`text-end`, `ps-*`/`pe-*`, `ms-*`/`me-*`, and `rtl:-scale-x-100` on directional chevrons and arrows.
- **Hit targets**: keep compact icons/checkboxes visually crisp while extending hit area to at least 24px via `relative after:absolute after:-inset-1` when needed.

## Registering a component in PaneUI

1. Add the source under `packages/ui/src/components/<name>.tsx` (LF line endings) and export it in `packages/ui/package.json`.
2. Add the item entry in `packages/registry/registry.json` with:
   - `dependencies` (npm packages like `class-variance-authority`, `lucide-react`)
   - `registryDependencies` (`@paneui/theme` plus any composed sibling items such as `@paneui/button`, `@paneui/popover`, `@paneui/progress`, `@paneui/locale-provider`)
   - `meta: { category, group }` matching the 4 catalog categories (`Components`, `Blocks`, `Charts`, `Templates`) and their sidebar subgroup.
3. Add documentation and demos:
   - Main demo at `apps/docs/registry/examples/<name>-demo.tsx`, registered in `apps/docs/components/docs/demos.tsx`.
   - Optional named examples under `apps/docs/registry/examples/<name>/<id>.tsx` (auto-discovered by `pnpm docs:gen`).
   - Page definition at `apps/docs/content/docs/<name>.ts` matching `ComponentDoc` (`apps/docs/lib/doc-types.ts`) with bilingual `{ en, zh }` copy and consumer-facing `@/components/ui/<name>` imports in `usage.imports`.
   - One-line localized summary in `apps/docs/lib/doc-summaries.ts`.
4. Regenerate and verify:
   ```bash
   pnpm docs:gen && pnpm registry:build
   pnpm exec eslint <changed-files>
   pnpm typecheck && pnpm registry:test && pnpm test:locales && pnpm test:labels
   pnpm build && pnpm docs:md:audit
   ```
