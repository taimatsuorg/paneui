#!/usr/bin/env node
/**
 * Writes a Markdown twin of every docs page into the static export (run after `astro build`):
 *   out/docs/<name>.md   component and template pages, from registry.json, apps/docs/content/docs/<name>.ts and the example files
 *   out/docs/index.md, out/docs/<guide>.md   Getting started pages, from their built HTML (the design skill page from SKILL.md)
 * The page actions menu copies, opens and shares these files; public/llms.txt links to them.
 * Local dev serves the same Markdown from apps/docs/src/pages/docs/[name].md.ts.
 *
 * Needs Node 22 with TypeScript type stripping (`node --experimental-strip-types`) to read apps/docs/content/docs/*.ts.
 * SITE_URL sets the absolute links (defaults to registry.json's homepage).
 */
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath, pathToFileURL } from "node:url"
import { componentMarkdown, guideMarkdown, visibleItems } from "../../apps/docs/lib/docs-md.mjs"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..")
const outDir = path.join(root, process.argv[2] ?? "apps/docs/out")

if (!fs.existsSync(path.join(outDir, "docs"))) {
  console.error(`gen-docs-md: ${path.relative(root, outDir)}/docs not found; run astro build first`)
  process.exit(1)
}

const exists = (f) => fs.existsSync(path.join(root, f))
let count = 0

for (const item of visibleItems) {
  const name = item.name
  if (!fs.existsSync(path.join(outDir, "docs", name))) continue
  const doc = exists(`apps/docs/content/docs/${name}.ts`)
    ? (await import(pathToFileURL(path.join(root, `apps/docs/content/docs/${name}.ts`)).href)).default
    : undefined
  fs.writeFileSync(path.join(outDir, "docs", `${name}.md`), componentMarkdown(name, doc))
  count++
}

const GUIDES = [
  { href: "/docs", file: "docs/index.html", md: "docs/index.md" },
  ...["installation", "styling", "cli", "skill", "changelog"].map((s) => ({ href: `/docs/${s}`, file: `docs/${s}/index.html`, md: `docs/${s}.md` })),
]

for (const g of GUIDES) {
  const htmlPath = path.join(outDir, g.file)
  if (!fs.existsSync(htmlPath)) continue
  const md = guideMarkdown(fs.readFileSync(htmlPath, "utf8"), g.href)
  if (!md) continue
  fs.writeFileSync(path.join(outDir, g.md), md)
  count++
}

console.log(`gen-docs-md: ${count} Markdown pages in ${path.relative(root, outDir)}/docs`)
