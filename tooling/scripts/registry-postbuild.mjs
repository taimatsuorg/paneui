#!/usr/bin/env node
/**
 * Post-process `shadcn build` output (run as `pnpm registry:build`).
 *
 * 1. Absolute dependency URLs, so every item installs with no registry config. Items list their siblings as `@paneui/<name>` in registryDependencies. That only
 * resolves when the user has added the namespace to components.json, which breaks the
 * one-command template install (`shadcn init <url>` into a fresh app). This rewrites each
 * `@paneui/<name>` in public/r/*.json to the absolute item URL
 * `${SITE_URL}/r/<name>.json`, which the CLI fetches directly. Users who did register
 * the namespace are unaffected (same files, fetched by URL).
 *
 * SITE_URL defaults to registry.json's homepage; CI sets it to the Pages URL. For a
 * local CLI test, point it at a local static server: SITE_URL=http://127.0.0.1:8761.
 *
 * 2. Strip `eslint-disable` comments for this repo's own lint rules (`shadcn/*`, `paneui/*`)
 * from shipped file contents: those plugins do not exist in the user's app, and Next 15's
 * build-time lint fails on "Definition for rule … was not found".
 *
 * 2b. Ship the client directive as `"use client";`. In projects with `rsc: false` the shadcn CLI
 * tries to strip a bare `"use client"`, but its directive test keeps state between files, so it
 * strips every other file and the result depends on which items you install together. With the
 * semicolon the test never matches: every file keeps its directive in every project, the same on
 * every reinstall (a no-op outside React Server Components).
 */
import { publishSource, publishPath } from "../../packages/registry/src/source.mjs"
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..")
const registry = JSON.parse(fs.readFileSync(path.join(root, "packages/registry/registry.generated.json"), "utf8"))
const ns = `@${registry.name}/`
const base = (process.env.SITE_URL || registry.homepage).replace(/\/$/, "")
const dir = path.join(root, "apps/docs/public/r")

const OWN_RULE_COMMENT = /^[ \t]*(?:\/\/|\{?\/\*) eslint-disable(?:-next-line|-line)? (?:shadcn|paneui)\/[^\n]*\n/gm
const stripOwnRules = (content) => content.replace(OWN_RULE_COMMENT, "")
const USE_CLIENT = /^(["'])use client\1;?[ \t]*\r?\n/
const stableDirective = (content) => content.replace(USE_CLIENT, '"use client";\n')

const rewrite = (dep) => (typeof dep === "string" && dep.startsWith(ns) ? `${base}/r/${dep.slice(ns.length)}.json` : dep)

let changed = 0
for (const file of fs.readdirSync(dir)) {
  if (!file.endsWith(".json")) continue
  const p = path.join(dir, file)
  const item = JSON.parse(fs.readFileSync(p, "utf8"))
  const before = JSON.stringify(item)
  for (const entry of item.items ?? [item]) {
    if (Array.isArray(entry.registryDependencies)) entry.registryDependencies = entry.registryDependencies.map(rewrite)
    for (const f of entry.files ?? []) {
      f.path = publishPath(f.path)
      if (typeof f.content === "string") {
        f.content = stableDirective(stripOwnRules(publishSource(f.content)))
        if (item.meta?.variantOf) f.content = f.content.replaceAll("@/lib/site-locale", "@/lib/variant-locale")
      }
    }
  }
  if (JSON.stringify(item) !== before) {
    fs.writeFileSync(p, JSON.stringify(item, null, 2))
    changed++
  }
}
console.log(`registry-postbuild: ${changed} items rewritten (dependencies → ${base}/r/<name>.json, own lint rules stripped)`)

// 3. public/llms.txt: an index of the items with their one-line descriptions, for agents.
{
  const order = ["Components", "Blocks", "Charts", "Templates"]
  // Getting started pages, read from components/docs/docs-pages.ts (href, title, description in order).
  const guideSrc = fs.readFileSync(path.join(root, "apps/docs/components/docs/docs-pages.ts"), "utf8")
  const guides = [...guideSrc.matchAll(/href: "([^"]+)",\s*title: "([^"]+)",\s*description: (?:\{ en: )?"([^"]+)"/g)].map(([, href, title, description]) => ({ href, title, description }))
  const mdOf = (href) => (href === "/docs" ? "/docs/index.md" : `${href}.md`)
  const visible = registry.items.filter((i) => !i.meta?.hidden)
  const byCat = new Map()
  for (const item of visible) {
    const cat = item.meta?.category ?? "Other"
    if (!byCat.has(cat)) byCat.set(cat, [])
    byCat.get(cat).push(item)
  }
  const cats = [...byCat.keys()].sort((a, b) => (order.indexOf(a) + 1 || 99) - (order.indexOf(b) + 1 || 99))
  const lines = [
    "# PaneUI",
    "",
    `> ${registry.description ?? "A shadcn registry of desktop-density components, agent interfaces and page templates."}`,
    "",
    `Install any item with \`npx shadcn@latest add ${base}/r/<name>.json\`, or add \`"@${registry.name}": "${base}/r/{name}.json"\` to \`registries\` in components.json and run \`npx shadcn@latest add @${registry.name}/<name>\`.`,
    "",
    `- [Registry index](${base}/r/registry.json)`,
    `- [Docs](${base}/docs/)`,
    "",
    "Every docs page has a Markdown twin at the same path with `.md` (`/docs/button.md`); the links below point at them.",
    "",
    "## Getting started",
    "",
    // Written after the site build by scripts/gen-docs-md.mjs.
    ...guides.map((g) => `- [${g.title}](${base}${mdOf(g.href)}): ${g.description}`),
    "",
  ]
  for (const cat of cats) {
    lines.push(`## ${cat}`, "")
    for (const item of byCat.get(cat).sort((a, b) => a.name.localeCompare(b.name))) {
      // Every visible item has a docs page (src/pages/docs/[name].astro) and so a Markdown twin.
      lines.push(`- [${item.title ?? item.name}](${base}/docs/${item.name}.md): ${item.description ?? ""} JSON: ${base}/r/${item.name}.json`)
    }
    lines.push("")
  }
  fs.writeFileSync(path.join(root, "apps/docs/public/llms.txt"), lines.join("\n"))
  console.log(`registry-postbuild: public/llms.txt (${visible.length} items)`)
}
