// @ts-check
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath, pathToFileURL } from "node:url"

import react from "@astrojs/react"
import tailwindcss from "@tailwindcss/vite"
import { defineConfig } from "astro/config"

// Static site served at the domain root. BASE_PATH supports subpath previews.
const basePath = process.env.BASE_PATH || ""
const r = (p) => fileURLToPath(new URL(p, import.meta.url))

const ORDER = ["Components", "Blocks", "Charts", "Templates"]
const SUBGROUP_ORDER = {
  Components: ["Foundations", "Forms", "Layout & Navigation", "Overlays", "Display", "Data", "Text & Motion"],
  Blocks: ["Agents", "Chat & Messaging", "Editors & Terminal", "Workspace & Files", "Interactive"],
  Charts: ["Trends", "Distribution", "Utilities"],
  Templates: ["Templates"],
}

function categoryOf(type, meta) {
  if (meta?.category && ORDER.includes(meta.category)) return meta.category
  if (type === "registry:block") return "Blocks"
  return "Components"
}

async function computeNavGroups(includeDescription) {
  const registry = JSON.parse(fs.readFileSync(r("../../packages/registry/registry.json"), "utf8"))
  const { HOST_TITLES, MERGES } = await import(pathToFileURL(r("./lib/doc-merges.ts")).href)
  const { DOC_SUMMARIES } = includeDescription
    ? await import(pathToFileURL(r("./lib/doc-summaries.ts")).href)
    : { DOC_SUMMARIES: {} }

  const items = registry.items
    .filter((item) => !item.meta?.hidden && !(item.name in MERGES))
    .map((item) => {
      const category = categoryOf(item.type, item.meta)
      const base = {
        name: item.name,
        title: HOST_TITLES[item.name] ?? item.title ?? item.name,
        group: item.meta?.group ?? category,
        category,
      }
      if (includeDescription) {
        return { ...base, description: DOC_SUMMARIES[item.name] ?? item.description ?? "" }
      }
      return base
    })

  return ORDER.map((category) => {
    const order = SUBGROUP_ORDER[category] ?? []
    const rank = (group) => {
      const idx = order.indexOf(group)
      return idx === -1 ? order.length : idx
    }
    const groupItems = items
      .filter((i) => i.category === category)
      .sort((a, b) => rank(a.group) - rank(b.group) || a.title.localeCompare(b.title))
      .map(({ name, title, description, group }) => ({ name, title, description, group }))
    return { category, items: groupItems }
  }).filter((g) => g.items.length > 0)
}

function scanExamples() {
  const exDir = r("./registry/examples")
  /** @type {Map<string, string[]>} */
  const groups = new Map()
  /** @type {Map<string, string[]>} */
  const demoBuckets = new Map()

  for (const entry of fs.readdirSync(exDir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      const ids = fs
        .readdirSync(path.join(exDir, entry.name))
        .filter((f) => f.endsWith(".tsx"))
        .map((f) => f.slice(0, -4))
        .sort()
      if (ids.length > 0) groups.set(entry.name, ids)
    } else if (entry.isFile() && entry.name.endsWith("-demo.tsx")) {
      const name = entry.name.slice(0, -"-demo.tsx".length)
      const bucket = name[0]?.toLowerCase() || "_"
      let list = demoBuckets.get(bucket)
      if (!list) {
        list = []
        demoBuckets.set(bucket, list)
      }
      list.push(name)
    }
  }
  for (const list of demoBuckets.values()) list.sort()
  return { groups, demoBuckets }
}

/**
 * Splits nav metadata, search descriptions, demos, and examples into fine-grained virtual modules
 * so pages never serialize 48KB of sidebar JSON into HTML or load 280KB of monolithic loader maps.
 */
function docsVirtualModules() {
  const PREFIX = "virtual:docs-"
  const RESOLVED = "\0" + PREFIX

  return {
    name: "docs-virtual-modules",
    resolveId(id) {
      if (id.startsWith(PREFIX)) return "\0" + id
    },
    configureServer(server) {
      const invalidate = (file) => {
        if (!file.includes("/registry/examples/")) return
        let touched = false
        for (const env of Object.values(server.environments ?? {})) {
          for (const mod of env.moduleGraph?.idToModuleMap?.values() ?? []) {
            if (mod.id && (mod.id.includes("virtual:docs-examples") || mod.id.includes("virtual:docs-demos"))) {
              env.moduleGraph.invalidateModule(mod)
              touched = true
            }
          }
        }
        if (touched) server.ws.send({ type: "full-reload" })
      }
      server.watcher.on("add", invalidate)
      server.watcher.on("unlink", invalidate)
    },
    async load(id) {
      if (!id.startsWith(RESOLVED)) return
      const name = id.slice(RESOLVED.length)

      if (name === "nav") {
        const groups = await computeNavGroups(false)
        return `export const navGroups = ${JSON.stringify(groups)};`
      }
      if (name === "search-index") {
        const groups = await computeNavGroups(true)
        return `export const searchNavGroups = ${JSON.stringify(groups)};`
      }
      if (name === "examples") {
        const { groups } = scanExamples()
        const entries = [...groups.keys()]
          .sort()
          .map((dir) => `  ${JSON.stringify(dir)}: () => import(${JSON.stringify(`virtual:docs-examples/${dir}`)}),`)
          .join("\n")
        return `export const exampleGroupLoaders = {\n${entries}\n};`
      }
      if (name.startsWith("examples/")) {
        const dir = name.slice("examples/".length)
        const { groups } = scanExamples()
        const ids = groups.get(dir) ?? []
        const entries = ids
          .map(
            (exId) =>
              `  ${JSON.stringify(`${dir}/${exId}`)}: () => import(${JSON.stringify(`@/registry/examples/${dir}/${exId}`)}),`
          )
          .join("\n")
        return `export const loaders = {\n${entries}\n};`
      }
      if (name === "demos") {
        const { demoBuckets } = scanExamples()
        const entries = [...demoBuckets.keys()]
          .sort()
          .map((b) => `  ${JSON.stringify(b)}: () => import(${JSON.stringify(`virtual:docs-demos/${b}`)}),`)
          .join("\n")
        return `export const demoBucketLoaders = {\n${entries}\n};`
      }
      if (name.startsWith("demos/")) {
        const bucket = name.slice("demos/".length)
        const { demoBuckets } = scanExamples()
        const names = demoBuckets.get(bucket) ?? []
        const entries = names
          .map((demoName) => `  ${JSON.stringify(demoName)}: () => import(${JSON.stringify(`@/registry/examples/${demoName}-demo`)}),`)
          .join("\n")
        return `export const loaders = {\n${entries}\n};`
      }
    },
  }
}

function safeChunkBasename(name) {
  return String(name)
    .replace(/\bconsent[-_]?banner\b/gi, "notice-prompt")
    .replace(/\bbanner\b/gi, "notice-bar")
}

/** Avoid chunk filenames matched by EasyList/ad-blocker filters (`consent-banner`, `banner`). */
function sanitizeChunkNames() {
  return {
    name: "sanitize-chunk-names",
    enforce: "post",
    outputOptions(options) {
      const prev = options.chunkFileNames
      options.chunkFileNames = (chunkInfo) => {
        const resolved =
          typeof prev === "function"
            ? prev(chunkInfo)
            : typeof prev === "string"
              ? prev
              : "_astro/[name].[hash].js"
        return safeChunkBasename(
          resolved.replace(/\[name\]/g, () => safeChunkBasename(chunkInfo.name || "chunk"))
        )
      }
      return options
    },
  }
}

/**
 * Tailwind's Vite HMR invalidates the CSS module in the client graph, but Astro's SSR graph
 * keeps the old transform and inlines stale utilities into the next page HTML (so a newly
 * added utility class looks like it reverted after a ClientRouter navigation). Drop CSS
 * transforms in every non-client environment whenever a scanned source changes.
 */
function syncDevStylesAcrossEnvironments() {
  return {
    name: "paneui:dev-style-env-sync",
    apply: "serve",
    configureServer(server) {
      const invalidate = (file) => {
        if (!/\.(?:[cm]?[jt]sx?|css|astro|mdx?)$/.test(file)) return
        for (const env of Object.values(server.environments ?? {})) {
          if (env.name === "client" || !env.moduleGraph) continue
          for (const mod of env.moduleGraph.idToModuleMap.values()) {
            if (mod.id && /\.css(?:\?|$)/.test(mod.id)) env.moduleGraph.invalidateModule(mod)
          }
        }
      }
      server.watcher.on("change", invalidate)
      server.watcher.on("add", invalidate)
    },
  }
}

export default defineConfig({
  site: process.env.SITE_URL || "https://paneui.dev",
  base: basePath || "/",
  outDir: "./out",
  trailingSlash: "always",
  prefetch: false,
  build: { format: "directory", concurrency: 4 },
  integrations: [react()],
  devToolbar: { enabled: false },
  vite: {
    plugins: [tailwindcss(), docsVirtualModules(), sanitizeChunkNames(), syncDevStylesAcrossEnvironments()],
    resolve: {
      alias: [
        { find: /^server-only$/, replacement: r("./shims/server-only.ts") },
        { find: /^@paneui\/ui\//, replacement: r("../../packages/ui/src/") },
        { find: /^@\//, replacement: r("./") },
      ],
    },
    ssr: { noExternal: [/^@paneui\//] },
  },
})
