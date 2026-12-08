# Icons and brand marks

All UI icons come from `lucide-react` using `*Icon` named imports (`import { SearchIcon } from "lucide-react"`),
never another icon package or an ad-hoc SVG.

## Style

One rounded outline style (24×24 viewBox, `1.75px` default stroke width, round caps/joins), checked at 14px and 16px.

## Families

- Navigation uses consistent glyphs: `InboxIcon` not `MailIcon`, `CalendarDaysIcon` not `CalendarIcon`,
  `SquareTerminalIcon` not `TerminalIcon`.
- **Active filled states**: For the active item of a nav without a row fill (`TabBarItem activeIcon`),
  pass `className="fill-current"` on the active glyph (`<HomeIcon className="fill-current" />`). A row fill
  already marks the active item in sidebars and rails, so they keep the outline glyph.

## Stroke tiers

Line strokes have a regular and a bold tier (1.2x). The theme's `@layer base` sets `:where(svg.lucide)`
`stroke-width: calc(1.75 * var(--icon-stroke-scale, 1))`, so `icon-bold` on an ancestor switches every line
in the glyph to `2.1px` at once, and `icon-regular` resets it. Use `icon-bold` beside semibold or bold text
(titles, Badge, section labels), regular beside regular and medium text. Never set `strokeWidth` on an instance.

## Sizes and colour

| Context | Size | Colour | Frame |
| --- | --- | --- | --- |
| Nav item, rail, command palette | 16px | `text-muted-foreground`, active `text-foreground` | bare |
| Inline in a button, badge or meta row | the control sets it | inherits | bare |
| Card, header, notification or alert icon | 16–24px | `text-muted-foreground` or semantic `-text` role | bare |
| Brand mark in a header | 22px | `text-foreground` | bare |

On an icon, `className` takes size, layout, `fill-current` (for active tab icons/pins), a token colour, opacity and motion only, never a
stroke width or an off-grid pixel size. Inline icons align with the first line of text. Icons beside a
Button label take `data-icon="inline-start"` / `"inline-end"`; glyphs that point along the reading
direction take `rtl:-scale-x-100` (`polish.md` › Icons).

## Brand marks

Other products' logos (sign-in providers, integrations, agents, languages) use
`<BrandIcon icon={Figma} />` or `<BrandIcon icon={{ light: GitHubLight, dark: GitHubDark }} />`
from `@paneui/brand-icon`, with named imports from `@ridemountainpig/svgl-react` (never
`import *` or a lookup by slug). The default `color="brand"` shows native brand colours where the
logo is the content (a list of apps); pass `color="current"` in toolbars, buttons and nav. Use
`{ light, dark }` pairs when SVGL provides light and dark components, or pass a local React SVG
component for a product's own mark. Any other brand the set leaves out gets a neutral icon from
`lucide-react`, never a hand-drawn third-party logo. Models in a picker show their vendor's mark.

## Not icons

Progress rings, chart geometry and sparklines, illustration artwork and animated checkmarks stay
hand-drawn SVG inside their components.
