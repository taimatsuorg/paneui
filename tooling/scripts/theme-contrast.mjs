#!/usr/bin/env node
// WCAG 2 contrast of every foreground / background role pair for the unified theme in light and dark.
// Text pairs need 4.5:1, control and graphic pairs 3:1.
//   node tooling/scripts/theme-contrast.mjs [--md <file>] [--json <file>] [--no-fail]
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { parse } from "./color.mjs"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..")
const read = (p) => fs.readFileSync(path.join(root, p), "utf8")
const args = process.argv.slice(2)
const flag = (name) => (args.includes(name) ? args[args.indexOf(name) + 1] : undefined)

/** Top-level rule blocks (nested at-rules skipped), comments removed. */
function blocks(css) {
  const src = css.replace(/\/\*[\s\S]*?\*\//g, "")
  const out = []
  let depth = 0
  let start = 0
  let selector = ""
  for (let i = 0; i < src.length; i++) {
    if (src[i] === "{") {
      if (depth === 0) {
        selector = src.slice(start, i).trim()
        start = i + 1
      }
      depth++
    } else if (src[i] === "}") {
      depth--
      if (depth === 0) {
        if (!selector.startsWith("@")) {
          const vars = {}
          for (const [, k, v] of src.slice(start, i).matchAll(/--([\w-]+):\s*([^;]+);/g)) vars[k] = v.trim()
          out.push({ selectors: selector.split(",").map((s) => s.trim()), vars })
        }
        start = i + 1
      }
    }
  }
  return out
}

const globals = blocks(read("packages/tokens/styles/globals.css"))
const pick = (list, selector) => Object.assign({}, ...list.filter((b) => b.selectors.includes(selector)).map((b) => b.vars))

function vars(mode) {
  const dark = mode === "dark"
  return { ...pick(globals, ":root"), ...(dark ? pick(globals, ".dark") : {}) }
}

const resolve = (v, name, seen = 0) => {
  const raw = v[name]
  if (raw === undefined) return undefined
  const m = /^var\(--([\w-]+)(?:,\s*(.+))?\)$/.exec(raw)
  if (m) return seen > 8 ? undefined : resolve(v, m[1], seen + 1) ?? m[2]
  return raw
}
const lin = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)
const lum = ({ r, g, b }) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b)
const over = (top, under) => ({ r: top.r * top.a + under.r * (1 - top.a), g: top.g * top.a + under.g * (1 - top.a), b: top.b * top.a + under.b * (1 - top.a), a: 1 })
const ratio = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p)
  return (x + 0.05) / (y + 0.05)
}
const hex = (c) => "#" + [c.r, c.g, c.b].map((n) => Math.round(Math.min(1, Math.max(0, n)) * 255).toString(16).padStart(2, "0")).join("")

/** A surface: a role (alpha composited over its parent surface, the page by default). */
function surface(v, name, base = "background") {
  const value = resolve(v, name)
  if (!value) return undefined
  const c = parse(value)
  if (c.a >= 1) return c
  return over(c, surface(v, base))
}

const TAGS = ["default", "gray", "brown", "orange", "yellow", "green", "blue", "purple", "pink", "red"]
const STATUS = ["destructive", "success", "warning", "info"]
const SURFACES = ["background", "surface-recessed", "card", "popover", "shell"]

function pairs() {
  const p = []
  const text = (fg, bgs) => bgs.forEach((bg) => p.push([fg, bg, 4.5, "text"]))
  const ui = (fg, bgs) => bgs.forEach((bg) => p.push([fg, bg, 3, "ui"]))
  text("foreground", [...SURFACES, "fill-hover", "fill-active", "selection"])
  text("muted-foreground", [...SURFACES, "fill-hover", "fill-active"])
  text("secondary-foreground", ["secondary"])
  text("accent-foreground", ["accent"])
  text("standout-foreground", ["surface-standout"])
  text("primary-foreground", ["primary", "primary-hover", "primary-active"])
  text("primary-text", ["background", "surface-recessed", "card", "popover", "primary-subtle"])
  for (const s of STATUS) {
    text(`${s}-foreground`, [s, `${s}-hover`])
    text(`${s}-text`, ["background", "surface-recessed", "card", `${s}-subtle`])
  }
  for (const t of TAGS) text(`tag-${t}-text`, ["background", "surface-recessed", `tag-${t}-bg`, `tag-${t}-fill`])
  ui("fg-tertiary", ["background", "surface-recessed", "card"])
  ui("border-control", ["background", "surface-recessed", "card"])
  ui("ring", ["background", "surface-recessed", "card", "shell"])
  p.push(["primary", "background", 0, "ref"])
  for (const s of STATUS) p.push([s, "background", 0, "ref"])
  for (let i = 1; i <= 8; i++) ui(`chart-${i}`, ["background", "surface-recessed", "card"])
  return p
}

const SOLID_BG = new Set(["background", "surface-recessed", "card", "popover", "shell", "surface-standout"])
const rows = []
for (const mode of ["light", "dark"]) {
  const v = vars(mode)
  for (const [fg, bg, min, kind] of pairs()) {
    const back = SOLID_BG.has(bg) ? surface(v, bg) : surface(v, bg, "background")
    const fv = resolve(v, fg)
    if (!back || !fv) {
      rows.push({ mode, fg, bg, min, kind, ratio: null })
      continue
    }
    const front = parse(fv)
    const f = front.a < 1 ? over(front, back) : front
    rows.push({ mode, fg, bg, min, kind, ratio: +ratio(f, back).toFixed(2), fgHex: hex(f), bgHex: hex(back) })
  }
}

const missing = rows.filter((r) => r.ratio === null)
const failing = rows.filter((r) => r.ratio !== null && r.ratio < r.min)
const md = [
  "# Theme contrast",
  "",
  `Generated by \`node tooling/scripts/theme-contrast.mjs\` on ${new Date().toISOString().slice(0, 10)}. WCAG 2 ratios; alpha roles are composited over \`--background\` of the same mode. Text pairs need 4.5:1, controls and graphics 3:1.`,
  "",
  `**${rows.length - missing.length} pairs checked, ${failing.length} below their minimum, ${missing.length} missing.**`,
  "",
]
if (failing.length) {
  md.push("## Failing", "", "| Mode | Foreground | Background | Ratio | Min |", "|---|---|---|---|---|")
  for (const r of failing) md.push(`| ${r.mode} | ${r.fg} | ${r.bg} | ${r.ratio} | ${r.min} |`)
  md.push("")
}
if (missing.length) {
  md.push("## Missing roles", "", ...[...new Set(missing.map((r) => `- ${r.mode}: ${r.fg} on ${r.bg}`))], "")
}
md.push("## Role pairs", "", "| Foreground | Background | Min | Light | Dark |", "|---|---|---|---|---|")
const keyed = new Map()
for (const r of rows) {
  const k = `${r.fg}|${r.bg}|${r.min}`
  keyed.set(k, { ...(keyed.get(k) ?? {}), [r.mode]: r })
}
const cell = (r) => (r ? `${r.ratio < r.min ? "**" : ""}${r.ratio}${r.ratio < r.min ? "** ✗" : ""} \`${r.fgHex}\`/\`${r.bgHex}\`` : "—")
for (const [k, m] of keyed) {
  const [fg, bg, min] = k.split("|")
  md.push(`| ${fg} | ${bg} | ${min} | ${cell(m.light)} | ${cell(m.dark)} |`)
}
md.push("")
const out = md.join("\n")
if (flag("--md")) fs.writeFileSync(flag("--md"), out + "\n")
if (flag("--json")) fs.writeFileSync(flag("--json"), JSON.stringify(rows, null, 1))
console.log(`${rows.length - missing.length} pairs, ${failing.length} failing, ${missing.length} missing`)
for (const r of failing.slice(0, 60)) console.log(`  ✗ ${r.mode} ${r.fg} on ${r.bg}: ${r.ratio} < ${r.min}`)
if ((failing.length || missing.length) && !args.includes("--no-fail")) process.exit(1)
