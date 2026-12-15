import "server-only"

import type { Localized } from "./site-locale"
import { DOC_SUMMARIES } from "./doc-summaries"
import { HOST_TITLES, MERGES } from "./doc-merges"

import { execFileSync } from "node:child_process"
import fs from "node:fs"
import { REPO_ROOT, repoPath } from "./repo-path"
import { publishSource } from "@paneui/registry/source"

import { GUIDE_PAGES } from "@/components/docs/docs-pages"
import registry from "@paneui/registry/manifest.json"

export type Category = (typeof ORDER)[number]

export type DocItem = {
  name: string
  title: string
  description: Localized
  /** One-line description for cards, nav and page ledes; falls back to description. */
  summary: Localized
  category: Category
  group: string
  type: string
  dependencies: string[]
  registryDependencies: string[]
  files: string[]
}

/** Four catalog categories: base Components, composite Blocks, data-viz Charts, and full-page Templates. */
export const ORDER = ["Components", "Blocks", "Charts", "Templates"] as const

export const SUBGROUP_ORDER: Record<Category, readonly string[]> = {
  Components: ["Foundations", "Forms", "Layout & Navigation", "Overlays", "Display", "Data", "Text & Motion"],
  Blocks: ["Agents", "Chat & Messaging", "Editors & Terminal", "Workspace & Files", "Interactive"],
  Charts: ["Trends", "Distribution", "Utilities"],
  Templates: ["Templates"],
}

export const TEMPLATE_NAMES = new Set(["docs", "agent-workspace", "web-analytics"])
export const isTemplateItem = (name: string) => TEMPLATE_NAMES.has(name)

/**
 * Short display copy for items whose registry description is a full spec
 * (the registry text stays complete for `shadcn view`; the docs show this).
 */
const SUMMARIES = DOC_SUMMARIES

function categoryOf(type: string, meta?: { category?: string }): Category {
  if (meta?.category && (ORDER as readonly string[]).includes(meta.category)) return meta.category as Category
  if (type === "registry:block") return "Blocks"
  return "Components"
}

export const REGISTRY_NAME = registry.name
export const SITE_URL = process.env.SITE_URL || registry.homepage
export const REGISTRY_URL = `${SITE_URL}/r/{name}.json`

let itemsCache: DocItem[] | undefined
let itemsByNameCache: Map<string, DocItem> | undefined
let pageItemsCache: DocItem[] | undefined
let groupsCache: { category: Category; items: DocItem[] }[] | undefined
let navGroupsCache: { category: Category; items: DocItem[] }[] | undefined
let sequenceCache: DocsPageRef[] | undefined
const lastUpdatedCache = new Map<string, Date | undefined>()

export function getItems(): DocItem[] {
  if (itemsCache) return itemsCache
  itemsCache = registry.items
    // Accent presets (theme-blue, …) are installable but documented on the Installation page, not as their own pages.
    .filter((item) => !(item as { meta?: { hidden?: boolean } }).meta?.hidden)
    .map((item) => {
      const i = item as typeof item & {
        dependencies?: string[]
        registryDependencies?: string[]
        files?: { path: string }[]
        meta?: { category?: string; group?: string }
      }
      const category = categoryOf(i.type, i.meta)
      return {
        name: i.name,
        title: HOST_TITLES[i.name] ?? i.title ?? i.name,
        description: i.description ?? "",
        summary: SUMMARIES[i.name] ?? i.description ?? "",
        type: i.type,
        category,
        group: i.meta?.group ?? category,
        dependencies: i.dependencies ?? [],
        registryDependencies: i.registryDependencies ?? [],
        files: i.name === "theme" ? ["packages/tokens/styles/globals.css"] : (i.files ?? []).map((f) => f.path),
      }
    })
    .sort((a, b) => ORDER.indexOf(a.category) - ORDER.indexOf(b.category))
  itemsByNameCache = new Map(itemsCache.map((item) => [item.name, item]))
  return itemsCache
}

/** Items that have their own page: every item but the variants documented on a host page (lib/doc-merges.ts). */
export function getPageItems() {
  pageItemsCache ??= getItems().filter((i) => !(i.name in MERGES))
  return pageItemsCache
}

export function getGroups() {
  if (groupsCache) return groupsCache
  const items = getPageItems()
  groupsCache = ORDER.map((category) => ({ category, items: items.filter((i) => i.category === category) })).filter((g) => g.items.length > 0)
  return groupsCache
}

/**
 * Sidebar order: categories in ORDER, subgroups in SUBGROUP_ORDER, items A–Z inside each subgroup.
 * The gallery keeps the curated registry order instead.
 */
export function getNavGroups() {
  navGroupsCache ??= getGroups().map((g) => {
    const order = SUBGROUP_ORDER[g.category] ?? []
    const rank = (group: string) => {
      const idx = order.indexOf(group)
      return idx === -1 ? order.length : idx
    }
    return {
      ...g,
      items: [...g.items].sort((a, b) => rank(a.group) - rank(b.group) || a.title.localeCompare(b.title)),
    }
  })
  return navGroupsCache
}

export function getItem(name: string) {
  if (!itemsByNameCache) getItems()
  return itemsByNameCache!.get(name)
}

export function readSource(file: string) {
  return publishSource(fs.readFileSync(repoPath(file), "utf8").trimEnd())
}

export function demoFile(name: string) {
  return `apps/docs/registry/examples/${name}-demo.tsx`
}

/** One docs page in sidebar order: its section (the page eyebrow) and its title. */
export type DocsPageRef = { href: string; title: string; section: string }

/**
 * Every docs page in sidebar order: the Getting started pages, Foundations, then Components and
 * Blocks (A–Z inside each). Drives the prev/next cards.
 */
export function getDocsSequence(): DocsPageRef[] {
  sequenceCache ??= [
    ...GUIDE_PAGES.map((p) => ({ href: p.href, title: p.title, section: "Getting started" })),
    ...getNavGroups().flatMap((g) => g.items.map((i) => ({ href: `/docs/${i.name}`, title: i.title, section: g.category }))),
  ]
  return sequenceCache
}

export function getPrevNext(href: string) {
  const seq = getDocsSequence()
  const i = seq.findIndex((p) => p.href === href)
  return { prev: i > 0 ? seq[i - 1] : undefined, next: i >= 0 ? seq[i + 1] : undefined }
}

/**
 * Last commit date touching any of these paths, read from git at build time. Returns undefined when
 * git is missing, the checkout is shallow or the paths have no history yet, so the page simply
 * leaves the date out.
 */
export function lastUpdated(paths: string[]): Date | undefined {
  const key = paths.join("\u0000")
  if (lastUpdatedCache.has(key)) return lastUpdatedCache.get(key)
  const existing = paths.filter((p) => fs.existsSync(repoPath(p)))
  if (existing.length === 0) {
    lastUpdatedCache.set(key, undefined)
    return undefined
  }
  try {
    const out = execFileSync("git", ["log", "-1", "--format=%ct", "--", ...existing], {
      cwd: REPO_ROOT,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
      timeout: 5000,
    }).trim()
    const seconds = Number(out)
    const date = out && Number.isFinite(seconds) ? new Date(seconds * 1000) : undefined
    lastUpdatedCache.set(key, date)
    return date
  } catch {
    lastUpdatedCache.set(key, undefined)
    return undefined
  }
}

/** The source files behind a component or template page, for its "Last updated" date. */
export function docSources(name: string): string[] {
  const item = getItem(name)
  const variants = Object.entries(MERGES).filter(([, m]) => m.host === name).map(([v]) => v)
  return [
    ...variants.flatMap((v) => docSources(v)),
    `apps/docs/content/docs/${name}.ts`,
    `apps/docs/registry/examples/${name}`,
    demoFile(name),
    ...(item?.files ?? []),
  ]
}
