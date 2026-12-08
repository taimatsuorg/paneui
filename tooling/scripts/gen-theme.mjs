/**
 * Writes the colour tokens of the sole unified theme and everything that mirrors them:
 *
 * - packages/tokens/styles/globals.css: the colour mappings in `@theme inline` and the `:root` / `.dark` token blocks
 *   (between `gen-theme` markers);
 * - packages/registry/registry.json: the `theme` item (`cssVars`, `css`, `meta.version`).
 *
 * Run through `pnpm tokens:gen`. Values live here; never edit the generated blocks by hand.
 */
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { Ok, ratio, solveAlpha, solveL } from "./theme-color.mjs"
import { TAGS, solidFor, states, tagRoles, textRole } from "./theme-roles.mjs"

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..")
const GLOBALS = path.join(ROOT, "packages/tokens/styles/globals.css")
const REGISTRY = path.join(ROOT, "packages/registry/registry.json")
const THEME_VERSION = "3.0"

const WHITE = new Ok(1)
const PAGE = { light: new Ok(1, 0, 0), dark: new Ok(0.15, 0, 0) }
const RECESSED = { light: new Ok(0.991, 0, 0), dark: new Ok(0.178, 0, 0) }
const CARD = { light: new Ok(1, 0, 0), dark: new Ok(0.213, 0, 0) }
const POPOVER = { light: new Ok(1, 0, 0), dark: new Ok(0.252, 0, 0) }
const SHELL = { light: new Ok(0.973, 0, 0), dark: new Ok(0, 0, 0) }
const CODE = { light: new Ok(0.985, 0, 0), dark: new Ok(0.24, 0, 0) }

function inkOk(alpha, dark = false) {
  return dark ? new Ok(1, 0, 0, alpha) : new Ok(0, 0, 0, alpha)
}

function solveInk(target, dark, pages, under) {
  return solveAlpha((a) => inkOk(a, dark), (c) => pages.every((p) => ratio(c, p, under) >= target), 0.02, 1)
}

// ───────────────────────────── neutrals ─────────────────────────────
function neutrals(mode) {
  const dark = mode === "dark"
  const page = PAGE[mode]
  const fg = dark ? new Ok(0.95, 0, 0) : new Ok(0.243, 0, 0)
  const fillHover = inkOk(dark ? 0.07 : 0.06, dark)
  const fillActive = inkOk(dark ? 0.105 : 0.09, dark)
  const fillStrong = inkOk(dark ? 0.135 : 0.12, dark)
  const mutedFg = dark
    ? new Ok(
        solveL(
          (L) => new Ok(L, 0, 0),
          (c) => [page, RECESSED.dark, CARD.dark, POPOVER.dark, SHELL.dark, fillHover, fillActive].every((p) => ratio(c, p, page) >= 4.6),
          0.7,
          0.9,
          "low",
        ),
        0,
        0,
      )
    : new Ok(
        solveL(
          (L) => new Ok(L, 0, 0),
          (c) => [page, RECESSED.light, CARD.light, SHELL.light, fillHover, fillActive].every((p) => ratio(c, p, page) >= 4.6),
          0.35,
          0.55,
          "high",
        ),
        0,
        0,
      )
  const tertAlpha = solveInk(3.1, dark, [page, RECESSED[mode], CARD[mode]], page)
  const borderControl = solveInk(3.1, dark, [page, RECESSED[mode], CARD[mode]], page)
  return {
    // Surfaces: pure white / soft gray shell in light; pure black shell, deep #111 sheet, elevated #191919 cards in dark.
    background: page,
    "surface-recessed": RECESSED[mode],
    card: CARD[mode],
    popover: POPOVER[mode],
    "surface-sunken": new Ok(0, 0, 0, dark ? 0.4 : 0.05),
    "surface-standout": dark ? new Ok(0.252, 0, 0) : new Ok(0.243, 0, 0),
    "standout-foreground": dark ? new Ok(0.95, 0, 0) : new Ok(1, 0, 0),
    // Text: primary, secondary (>= 4.5:1), tertiary (>= 3:1: meta, placeholders), disabled.
    foreground: fg,
    "card-foreground": fg,
    "popover-foreground": fg,
    "muted-foreground": mutedFg,
    "fg-tertiary": inkOk(tertAlpha, dark),
    "fg-disabled": inkOk(Math.round(tertAlpha * 0.68 * 1000) / 1000, dark),
    // Fills, translucent ink: hover, active, strong.
    "fill-hover": fillHover,
    "fill-active": fillActive,
    "fill-strong": fillStrong,
    // The shadcn names read the fills.
    secondary: "var(--fill-hover)",
    "secondary-foreground": fg,
    muted: "var(--fill-hover)",
    accent: "var(--fill-active)",
    "accent-foreground": fg,
    // Borders: translucent hairlines for crisp contrast and control edges.
    border: inkOk(0.07, dark),
    "border-subtle": inkOk(0.04, dark),
    "border-strong": inkOk(dark ? 0.17 : 0.15, dark),
    "border-control": inkOk(borderControl, dark),
    input: inkOk(dark ? 0.13 : 0.12, dark),
  }
}

// ───────────────────────────── status ─────────────────────────────
const STATUS_SPEC = {
  destructive: {
    light: [WHITE, 26.5, 0.215, 0.615],
    dark: [new Ok(0.15, 0, 0), 25.5, 0.21, 0.655],
  },
  success: {
    light: [WHITE, 155, 0.145, 0.625],
    dark: [new Ok(0.15, 0, 0), 155, 0.155, 0.68],
  },
  warning: {
    light: [new Ok(0.15, 0, 0), 50, 0.195, 0.72],
    dark: [new Ok(0.15, 0, 0), 52, 0.19, 0.75],
  },
  info: {
    light: [WHITE, 254, 0.21, 0.6],
    dark: [new Ok(0.15, 0, 0), 254, 0.17, 0.68],
  },
}

function status(mode) {
  const dark = mode === "dark"
  const a = dark ? { subtle: 0.16, border: 0.4 } : { subtle: 0.1, border: 0.3 }
  const pages = [PAGE[mode], RECESSED[mode], CARD[mode], POPOVER[mode]]
  const out = {}
  for (const name of ["destructive", "success", "warning", "info"]) {
    const [fg, H, C, L] = STATUS_SPEC[name][mode]
    const solid = solidFor(fg, H, C, L)
    const [hover] = states(solid, fg)
    const subtle = solid.with({ a: a.subtle })
    const textC = textRole(H, C * 0.9, pages, subtle, mode)
    Object.assign(out, {
      [name]: solid,
      [`${name}-hover`]: hover,
      [`${name}-foreground`]: fg,
      [`${name}-subtle`]: subtle,
      [`${name}-border`]: solid.with({ a: a.border }),
      [`${name}-text`]: textC,
    })
  }
  return out
}

// ───────────────────────────── primary & focus ─────────────────────────────
const PRIMARY_ROLES = [
  "primary",
  "primary-hover",
  "primary-active",
  "primary-foreground",
  "primary-subtle",
  "primary-subtle-hover",
  "primary-border",
  "primary-text",
  "ring",
  "selection",
]

function primaryTokens(mode) {
  if (mode === "light") {
    const ringL = solveL(
      (L) => new Ok(L, 0.2, 254),
      (c) => [PAGE.light, RECESSED.light, CARD.light, SHELL.light].every((p) => ratio(c, p) >= 3.2),
      0.45,
      0.65,
      "high",
    )
    return {
      primary: new Ok(0.14, 0, 0),
      "primary-hover": new Ok(0.26, 0, 0),
      "primary-active": new Ok(0.34, 0, 0),
      "primary-foreground": new Ok(1, 0, 0),
      "primary-subtle": inkOk(0.06, false),
      "primary-subtle-hover": inkOk(0.09, false),
      "primary-border": inkOk(0.15, false),
      "primary-text": new Ok(0.243, 0, 0),
      ring: new Ok(ringL, 0.2, 254),
      selection: new Ok(ringL, 0.2, 254, 0.18),
    }
  }
  const ringL = solveL(
    (L) => new Ok(L, 0.17, 254),
    (c) => [PAGE.dark, RECESSED.dark, CARD.dark, POPOVER.dark, SHELL.dark].every((p) => ratio(c, p) >= 3.2),
    0.65,
    0.8,
    "low",
  )
  return {
    primary: new Ok(0.96, 0, 0),
    "primary-hover": new Ok(0.86, 0, 0),
    "primary-active": new Ok(0.76, 0, 0),
    "primary-foreground": new Ok(0, 0, 0),
    "primary-subtle": inkOk(0.07, true),
    "primary-subtle-hover": inkOk(0.105, true),
    "primary-border": inkOk(0.17, true),
    "primary-text": new Ok(0.95, 0, 0),
    ring: new Ok(ringL, 0.17, 254),
    selection: new Ok(ringL, 0.17, 254, 0.3),
  }
}

function charts(mode) {
  if (mode === "dark") {
    return {
      "chart-1": new Ok(0.623, 0.214, 259.815),
      "chart-2": new Ok(0.696, 0.17, 162.48),
      "chart-3": new Ok(0.769, 0.188, 70.08),
      "chart-4": new Ok(0.627, 0.265, 303.9),
      "chart-5": new Ok(0.645, 0.246, 16.439),
      "chart-6": new Ok(0.715, 0.143, 215.221),
      "chart-7": new Ok(0.705, 0.213, 47.604),
      "chart-8": new Ok(0.708, 0, 0),
    }
  }
  return {
    "chart-1": new Ok(0.646, 0.222, 41.116),
    "chart-2": new Ok(0.6, 0.118, 184.704),
    "chart-3": new Ok(0.398, 0.07, 227.392),
    "chart-4": new Ok(0.555, 0.163, 48.998),
    "chart-5": new Ok(0.59, 0.155, 65.0),
    "chart-6": new Ok(0.558, 0.288, 302.321),
    "chart-7": new Ok(0.586, 0.253, 17.585),
    "chart-8": new Ok(0.556, 0, 0),
  }
}

function tags(mode) {
  const dark = mode === "dark"
  const pages = [PAGE[mode], RECESSED[mode], CARD[mode], POPOVER[mode]]
  const fg = dark ? new Ok(0.95, 0, 0) : new Ok(0.243, 0, 0)
  return tagRoles(mode, pages, fg, inkOk(dark ? 0.08 : 0.05, dark), 0, 0)
}

const cssVal = (v) => (v instanceof Ok ? v.css() : v)

function tokens(mode) {
  const dark = mode === "dark"
  const prim = primaryTokens(mode)
  const d = {
    ...neutrals(mode),
    ...Object.fromEntries(PRIMARY_ROLES.map((k) => [k, prim[k]])),
    ...status(mode),
    ...charts(mode),
    code: CODE[mode],
    scrollbar: inkOk(0.16, dark),
    "scrollbar-hover": inkOk(0.28, dark),
    shell: SHELL[mode],
    "shell-border": inkOk(0.07, dark),
    ...tags(mode),
  }
  return Object.fromEntries(Object.entries(d).map(([k, v]) => [k, cssVal(v)]))
}

const LIGHT = tokens("light")
const DARK = tokens("dark")

// ───────────────────────────── globals.css ─────────────────────────────
const GROUPS = [
  ["Surfaces: pure white / soft recessed sheet in light, deep #111 sheet and elevated #191919 cards in dark, opaque.", ["background", "surface-recessed", "card", "popover"]],
  ["Sunken wells, and the standout callout surface.", ["surface-sunken", "surface-standout", "standout-foreground"]],
  ["Text: primary, secondary (≥ 4.5:1), tertiary (≥ 3:1, meta and placeholders) and disabled.", ["foreground", "card-foreground", "popover-foreground", "muted-foreground", "fg-tertiary", "fg-disabled"]],
  ["Primary & focus: monochrome inverted action solid, hover, active, subtle fills, blue focus ring (≥ 3:1) and selection.", PRIMARY_ROLES],
  ["Fills, translucent ink: hover, active, strong. Never surfaces.", ["fill-hover", "fill-active", "fill-strong"]],
  ["The shadcn fill names read the fills above.", ["secondary", "secondary-foreground", "muted", "accent", "accent-foreground"]],
  ["Status: solid, hover, label on the solid (≥ 4.5:1), subtle fill, border and text (≥ 4.5:1 on the page and the subtle fill).", ["destructive", "success", "warning", "info"].flatMap((n) => ["", "-hover", "-foreground", "-subtle", "-border", "-text"].map((r) => `${n}${r}`))],
  ["Borders: translucent hairlines for dividers, cards, outline buttons, focusable edges and field rings.", ["border", "border-subtle", "border-strong", "border-control", "input"]],
  ["Charts: chart-1…8, each ≥ 3:1 on the page and card.", Array.from({ length: 8 }, (_, i) => `chart-${i + 1}`)],
  ["Code well; scrollbar thumb at rest and hovered.", ["code", "scrollbar", "scrollbar-hover"]],
  ["Shell band (outer sidebar/app frame) and its hairline border.", ["shell", "shell-border"]],
  ["Tags and highlights: per colour, text, a highlight background and a pill fill; text is ≥ 4.5:1 on all three.", TAGS.flatMap((t) => ["text", "bg", "fill"].map((r) => `tag-${t}-${r}`))],
]

const groupKeys = GROUPS.flatMap(([, ks]) => ks).sort()
const lightKeys = Object.keys(LIGHT).sort()
if (JSON.stringify(groupKeys) !== JSON.stringify(lightKeys)) {
  throw new Error(`GROUPS mismatch with LIGHT keys`)
}

const SHADOWS = {
  light: `
  /* Shadow scale: 0.5px hairlines and layered multi-stop ambient depth. */
  --shadow-border: inset 0 0 0 1px oklch(0% 0 0 / 0.07);
  --shadow-default: inset 0 0 0 0.5px oklch(0% 0 0 / 0.06), 0 1px 1px -1px oklch(0% 0 0 / 0.1), 0 1px 2px 0 oklch(0% 0 0 / 0.05);
  --shadow-lg: inset 0 0 0 0.5px oklch(0% 0 0 / 0.08), 0 2px 3px -2px oklch(0% 0 0 / 0.06), 0 3px 12px -4px oklch(0% 0 0 / 0.1), 0 4px 16px -8px oklch(0% 0 0 / 0.05);
  --shadow-xl: inset 0 0 0 0.5px oklch(0% 0 0 / 0.06), 0 8px 40px 0 oklch(0% 0 0 / 0.05), 0 12px 32px -16px oklch(0% 0 0 / 0.15);
  /* Named elevation (components use these), restated in .dark so they resolve per mode. */
  --skeuo-raised: var(--shadow-default);
  --skeuo-raised-hover: inset 0 0 0 0.5px oklch(0% 0 0 / 0.12), 0 1px 3px 0 oklch(0% 0 0 / 0.07);
  --skeuo-pressed: inset 0 1px 2px oklch(0% 0 0 / 0.08), inset 0 0 0 1px oklch(0% 0 0 / 0.1);
  --skeuo-primary: 0 0 0 0 transparent;
  --skeuo-well: inset 0 0 0 1px var(--input);
  --skeuo-surface: var(--shadow-lg);
  --skeuo-chip: var(--shadow-border);
`,
  dark: `
  /* Shadow scale: crisp white inset hairlines and deep ambient elevation in dark mode. */
  --shadow-border: inset 0 0 0 1px oklch(100% 0 0 / 0.07);
  --shadow-default: inset 0 0 0 0.5px oklch(100% 0 0 / 0.07);
  --shadow-lg: inset 0 0 0 1px oklch(100% 0 0 / 0.1), 0 2px 3px -2px oklch(0% 0 0 / 0.15), 0 3px 8px -2px oklch(0% 0 0 / 0.4), 0 4px 12px -4px oklch(0% 0 0 / 0.5);
  --shadow-xl: inset 0 0 0 0.5px oklch(100% 0 0 / 0.07), 0 8px 40px 0 oklch(0% 0 0 / 0.05), 0 12px 32px -16px oklch(0% 0 0 / 0.15);
  /* Named elevation (components use these), restated in .dark so they resolve per mode. */
  --skeuo-raised: var(--shadow-default);
  --skeuo-raised-hover: inset 0 0 0 0.5px oklch(100% 0 0 / 0.14);
  --skeuo-pressed: inset 0 1px 2px oklch(0% 0 0 / 0.35), inset 0 0 0 1px oklch(100% 0 0 / 0.12);
  --skeuo-primary: 0 0 0 0 transparent;
  --skeuo-well: inset 0 0 0 1px var(--input);
  --skeuo-surface: var(--shadow-lg);
  --skeuo-chip: var(--shadow-border);
`,
}

function tokenBlock(sel, values, mode) {
  const lines = [`${sel} {`]
  if (mode === "light") {
    lines.push(
      "  --radius: 0.5rem;",
      "  /* The largest radius any token reaches (16px). */",
      "  --radius-max: 1rem;",
      "",
    )
  }
  for (const [comment, keys] of GROUPS) {
    lines.push(`  /* ${comment} */`)
    for (const k of keys) lines.push(`  --${k}: ${values[k]};`)
  }
  return lines.join("\n") + SHADOWS[mode].replace(/\n+$/, "") + "\n}\n"
}

function themeInline() {
  const names = [
    "background",
    "surface-recessed",
    "foreground",
    "card",
    "card-foreground",
    "popover",
    "popover-foreground",
    ...PRIMARY_ROLES.filter((k) => k !== "selection"),
    "selection",
    "fill-hover",
    "fill-active",
    "fill-strong",
    "secondary",
    "secondary-foreground",
    "muted",
    "muted-foreground",
    "fg-tertiary",
    "fg-disabled",
    "accent",
    "accent-foreground",
    ...["destructive", "success", "warning", "info"].flatMap((n) => ["", "-hover", "-foreground", "-subtle", "-border", "-text"].map((r) => `${n}${r}`)),
    "surface-sunken",
    "surface-standout",
    "standout-foreground",
    "border",
    "border-subtle",
    "border-strong",
    "border-control",
    "input",
    "ring",
    "code",
    ...Array.from({ length: 8 }, (_, i) => `chart-${i + 1}`),
    ...TAGS.flatMap((t) => ["text", "bg", "fill"].map((r) => `tag-${t}-${r}`)),
  ]
  const unique = [...new Set(names)]
  const out = unique.map((n) => `  --color-${n}: var(--${n});`)
  out.push("  /* App chrome: the outer shell background and the hairline of an inset content panel. */", "  --color-shell: var(--shell);", "  --color-shell-border: var(--shell-border);")
  return out.join("\n") + "\n"
}

function replaceBetween(src, start, end, body) {
  const a = src.indexOf(start)
  const b = src.indexOf(end)
  if (a < 0 || b < 0) throw new Error(`marker not found: ${start} .. ${end}`)
  return src.slice(0, a + start.length) + "\n" + body + src.slice(b)
}

function varsOf(body) {
  const clean = body.replace(/\/\*[\s\S]*?\*\//g, "")
  const out = {}
  for (const m of clean.matchAll(/--([\w-]+):\s*([\s\S]*?);/g)) {
    out[m[1]] = m[2].replace(/\s+/g, " ").trim()
  }
  return out
}

function main() {
  let css = fs.readFileSync(GLOBALS, "utf8")
  const markers = Object.fromEntries(
    ["inline", "tokens"].map((k) => [
      k,
      [`/* gen-theme:${k}:start (tooling/scripts/gen-theme.mjs; do not edit) */`, `/* gen-theme:${k}:end */`],
    ]),
  )
  css = replaceBetween(css, markers.inline[0], `  ${markers.inline[1]}`, themeInline())
  const tok = `${tokenBlock(":root", LIGHT, "light")}\n${tokenBlock(".dark", DARK, "dark")}`
  css = replaceBetween(css, markers.tokens[0], markers.tokens[1], tok)
  fs.writeFileSync(GLOBALS, css)

  // ───────────────────────────── registry ─────────────────────────────
  const nextCss = fs.readFileSync(GLOBALS, "utf8")
  const root = {}
  const dark = {}
  for (const m of nextCss.matchAll(/^:root \{\n([\s\S]*?)\n\}/gm)) {
    for (const [k, v] of Object.entries(varsOf(m[1]))) if (!(k in root)) root[k] = v
  }
  for (const m of nextCss.matchAll(/^\.dark \{\n([\s\S]*?)\n\}/gm)) {
    for (const [k, v] of Object.entries(varsOf(m[1]))) if (!(k in dark)) dark[k] = v
  }
  const inline = varsOf(/@theme inline \{([\s\S]*?)\n\}/.exec(nextCss)[1])
  const statics = {}
  for (const m of nextCss.matchAll(/^@theme \{\n([\s\S]*?)\n\}/gm)) {
    Object.assign(statics, varsOf(m[1]))
  }
  const STD = new Set([
    "color-background",
    "color-foreground",
    "color-card",
    "color-card-foreground",
    "color-popover",
    "color-popover-foreground",
    "color-primary",
    "color-primary-foreground",
    "color-secondary",
    "color-secondary-foreground",
    "color-muted",
    "color-muted-foreground",
    "color-accent",
    "color-accent-foreground",
    "color-destructive",
    "color-border",
    "color-input",
    "color-ring",
  ])
  const reg = JSON.parse(fs.readFileSync(REGISTRY, "utf8"))
  const theme = reg.items.find((i) => i.name === "theme")
  if (!theme) throw new Error("registry.json: theme item not found")
  theme.cssVars = {
    theme: {
      ...Object.fromEntries(Object.entries(inline).filter(([k]) => !STD.has(k))),
      ...statics,
      radius: root.radius,
    },
    light: root,
    dark,
  }
  delete theme.css["@supports (color: color(display-p3 1 1 1))"]
  delete theme.css["@supports (color: color-mix(in oklab, red, red))"]
  delete theme.css["@supports (corner-shape: squircle)"]
  theme.css["@layer base"] ??= {}
  theme.css["@layer base"]["::selection"] = { "background-color": "var(--selection)" }
  theme.css["@layer base"][':where(button, a, label, summary, [role="button"], [role="tab"], [role="menuitem"], [role="menuitemcheckbox"], [role="menuitemradio"], [role="option"], [role="radio"], [role="switch"], [role="checkbox"], [role="treeitem"]) :where(svg)'] = {
    "pointer-events": "none",
  }
  delete theme.css["@layer base"][':where(svg[aria-hidden="true"], svg.kubai-icon:not([tabindex])):focus']
  theme.css["@layer base"][':where(svg[aria-hidden="true"], svg.lucide:not([tabindex])):focus'] = {
    outline: "none",
  }
  theme.css["@layer base"][":where(svg.lucide)"] = {
    "stroke-width": "calc(1.75 * var(--icon-stroke-scale, 1))",
  }
  theme.css["@supports (-webkit-touch-callout: none)"] = {
    'input:not([type="checkbox"], [type="radio"], [type="range"], [type="file"], [type="button"], [type="submit"], [type="reset"], [type="color"], [type="hidden"], [type="image"]), textarea, select': {
      "font-size": "max(1rem, 1em)",
    },
  }
  theme.meta ??= {}
  theme.meta.version = THEME_VERSION
  fs.writeFileSync(REGISTRY, JSON.stringify(reg, null, 2) + "\n")
  console.log(`gen-theme: ${Object.keys(LIGHT).length} roles per mode, unified theme v${THEME_VERSION}`)
}

main()
