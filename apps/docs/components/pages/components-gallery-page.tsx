"use client"

import * as React from "react"
import Link from "next/link"

import { ArrowRightIcon, CheckIcon, CopyIcon, SearchIcon, XIcon } from "kubai-icons-react/line"
import { ActionSwapBlurButton, type ActionSwapItem } from "@paneui/ui/components/action-swap-blur"
import { Badge } from "@paneui/ui/components/badge"
import { Button } from "@paneui/ui/components/button"
import {
  EmptyState,
  EmptyStateActions,
  EmptyStateDescription,
  EmptyStateIcon,
  EmptyStateTitle,
} from "@paneui/ui/components/empty-state"
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@paneui/ui/components/input-group"
import { useToast } from "@paneui/ui/components/toast"
import { Tooltip, TooltipContent, TooltipTrigger } from "@paneui/ui/components/tooltip"
import { cn } from "@paneui/ui/lib/utils"
import { categorySlug } from "@/components/docs/category-icons"
import { addCommand, usePackageManager } from "@/components/docs/install-command"
import { LazyDemo } from "@/components/docs/lazy-demo"
import { SiteRoot, type SiteProps } from "@/components/site/site-root"
import { REGISTRY_NAME } from "@/lib/site-constants"
import { siteCopy } from "@/lib/site-copy"
import { T, useT } from "@/lib/site-locale"

export const WIDE_DEMOS = new Set([
  "file-diff",
  "heat-calendar",
  "saas",
  "vscode",
  "team-chat",
  "muse-bot",
  "agent-workspace",
  "docs",
  "blog",
  "chat",
  "prompt-bar",
  "recommendation-card",
  "task-row",
  "chat-app",
  "table",
  "table-editable",
  "table-async",
  "app-shell",
  "candlestick-chart",
])

const CATEGORY_ZH: Record<string, string> = {
  Foundations: "基础",
  Forms: "表单",
  Overlays: "浮层",
  Display: "展示",
  Navigation: "导航",
  Text: "文本",
  Motion: "动效",
  Data: "数据",
  Agents: "助手",
  Charts: "图表",
  Blocks: "组合组件",
  Templates: "模板",
}

const COPY_ITEMS = [
  { value: "copy", label: "Copy install", icon: <CopyIcon /> },
  { value: "copied", label: "Install command copied", icon: <CheckIcon className="text-success-text" /> },
] satisfies ActionSwapItem[]

/** One gallery card: the demo's name and its live preview. */
export type GalleryItem = { name: string; title: string }
/** One gallery section: the category and its cards, in registry order. */
export type GalleryGroup = { category: string; items: GalleryItem[] }

/** Everything the gallery needs, computed at build time in src/pages/docs/components.astro. */
export type ComponentsGalleryData = {
  groups: GalleryGroup[]
  /** Number of registry items (the gallery hides a few, the count does not). */
  total: number
}

/**
 * Shared component preview tile used across /docs/components and homepage curated tabs.
 * Shows live preview + component title (copy-density rule #1) with quick CLI copy and detail link.
 */
export function GalleryCard({
  item,
  wide = WIDE_DEMOS.has(item.name),
  eager = false,
}: {
  item: GalleryItem
  wide?: boolean
  eager?: boolean
}) {
  const t = useT()
  const pm = usePackageManager()
  const toast = useToast()
  const [state, setState] = React.useState("copy")
  const command = addCommand(pm, REGISTRY_NAME, item.name)
  const copyLabel = t({ en: `Copy install command for ${item.title}`, zh: `复制 ${item.title} 安装命令` })
  const items = React.useMemo(
    () =>
      COPY_ITEMS.map((i) => ({
        ...i,
        label: t(siteCopy(i.label)),
        ariaLabel: i.value === "copy" ? copyLabel : t(siteCopy("Install command copied")),
      })),
    [t, copyLabel]
  )

  return (
    <article
      className={cn(
        "tile frame-p-1.5 group/gallery flex min-w-0 flex-col transition-shadow duration-150 hover:shadow-raised-hover",
        wide && "sm:col-span-2"
      )}
    >
      {/* Demos mount near the viewport and unmount when far away; see LazyDemo. */}
      <LazyDemo
        name={item.name}
        fit={wide ? 880 : 440}
        eager={eager}
        className="h-60 rounded-inner bg-shell/70 shadow-border"
      />
      <div className="flex min-w-0 items-center gap-1 pt-1.5 ps-2.5 pe-1 pb-0.5">
        <Link
          href={`/docs/${item.name}`}
          className="flex min-w-0 flex-1 items-center gap-2 rounded-control py-1 outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span className="truncate text-ui-sm font-medium text-muted-foreground transition-colors duration-150 group-hover/gallery:text-foreground">
            {item.title}
          </span>
        </Link>
        <Tooltip>
          <TooltipTrigger
            render={
              <ActionSwapBlurButton
                items={items}
                value={state}
                onValueChange={setState}
                cycle={false}
                resetAfter={1600}
                variant="ghost"
                size="icon-xs"
                className="shrink-0 text-muted-foreground opacity-0 transition-opacity duration-150 group-hover/gallery:opacity-100 group-focus-within/gallery:opacity-100 hover:text-foreground pointer-coarse:opacity-100"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(command)
                    setState("copied")
                    toast.add({ title: t(siteCopy("Install command copied")), type: "success" })
                  } catch {
                    toast.add({ title: t(siteCopy("Couldn't copy the command")), type: "error" })
                  }
                }}
              />
            }
          />
          <TooltipContent>{copyLabel}</TooltipContent>
        </Tooltip>
        <Link
          href={`/docs/${item.name}`}
          aria-label={t({ en: `Open ${item.title}`, zh: `查看 ${item.title}` })}
          className="flex size-7 shrink-0 items-center justify-center rounded-control bg-background text-muted-foreground shadow-border transition-colors duration-150 group-hover/gallery:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
        >
          <ArrowRightIcon size={14} className="rtl:-scale-x-100" />
        </Link>
      </div>
    </article>
  )
}

/** The category whose section sits under the sticky row, for the chip that marks it. */
function useActiveCategory(slugs: string[], enabled: boolean) {
  const [active, setActive] = React.useState(slugs[0] ?? "")
  React.useEffect(() => {
    if (!enabled) return
    const onScroll = () => {
      // The section whose heading has passed the header and the chip row (about 7rem).
      let current = slugs[0] ?? ""
      for (const slug of slugs) {
        const el = document.getElementById(slug)
        if (el && el.getBoundingClientRect().top <= 140) current = slug
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [slugs, enabled])
  return active
}

/** Reusable sticky filter bar + live component preview grids for /docs/components. */
export function ComponentsGallery({
  data,
  variant = "docs",
}: {
  data: ComponentsGalleryData
  variant?: "docs" | "landing"
}) {
  const t = useT()
  const [query, setQuery] = React.useState("")
  const q = query.trim().toLowerCase()

  // Templates have their own section in the header and sidebar.
  const baseGroups = React.useMemo(() => data.groups.filter((g) => g.category !== "Templates"), [data.groups])
  const filteredGroups = React.useMemo(() => {
    if (!q) return baseGroups
    return baseGroups
      .map((g) => {
        const catZh = (CATEGORY_ZH[g.category] ?? "").toLowerCase()
        const catMatches = g.category.toLowerCase().includes(q) || catZh.includes(q)
        return {
          ...g,
          items: catMatches
            ? g.items
            : g.items.filter((i) => i.name.toLowerCase().includes(q) || i.title.toLowerCase().includes(q)),
        }
      })
      .filter((g) => g.items.length > 0)
  }, [baseGroups, q])

  const matchCount = React.useMemo(() => filteredGroups.reduce((n, g) => n + g.items.length, 0), [filteredGroups])
  const slugs = React.useMemo(() => filteredGroups.map((g) => categorySlug(g.category)), [filteredGroups])
  const active = useActiveCategory(slugs, !q)

  const stickyBleed =
    variant === "landing"
      ? "-mx-4 bg-background/95 px-4 py-2.5 backdrop-blur-sm sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8"
      : "-mx-5 bg-background/95 px-5 py-2.5 backdrop-blur-sm sm:-mx-8 sm:px-8 lg:-mx-10 lg:px-10"
  const gridCols =
    variant === "landing"
      ? "grid grid-flow-row-dense grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      : "grid grid-flow-row-dense grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5"

  return (
    <div className="flex flex-col">
      {/* Category chips + instant filter: sticky under the header, bleeding into the container's gutters. */}
      <nav aria-label={t(siteCopy("Categories"))} className={`sticky top-12 z-30 flex flex-col gap-2.5 border-b border-border/60 md:flex-row md:items-center md:justify-between ${stickyBleed}`}>
        <div className="-mx-1 flex min-w-0 flex-1 gap-1 overflow-x-auto px-1 scrollbar-none">
          {filteredGroups.map((g) => {
            const slug = categorySlug(g.category)
            const on = !q && slug === active
            return (
              <Button
                key={g.category}
                size="sm"
                variant={on ? "secondary" : "ghost"}
                className={on ? undefined : "text-muted-foreground"}
                aria-current={on ? "location" : undefined}
                nativeButton={false}
                render={<a href={`#${slug}`} />}
              >
                <T en={g.category} zh={CATEGORY_ZH[g.category] ?? g.category} />
                <span className="tabular-nums text-muted-foreground">{g.items.length}</span>
              </Button>
            )
          })}
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {q && (
            <Badge variant="chip" size="sm" className="tabular-nums">
              <T en={`${matchCount} matches`} zh={`${matchCount} 个匹配`} />
            </Badge>
          )}
          <InputGroup size="sm" className="w-full md:w-56">
            <InputGroupAddon>
              <SearchIcon />
            </InputGroupAddon>
            <InputGroupInput
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t({ en: "Filter components…", zh: "筛选组件…" })}
              aria-label={t({ en: "Filter components", zh: "筛选组件" })}
            />
            {query && (
              <InputGroupAddon align="inline-end">
                <InputGroupButton
                  size="icon-xs"
                  aria-label={t({ en: "Clear filter", zh: "清除筛选" })}
                  onClick={() => setQuery("")}
                >
                  <XIcon />
                </InputGroupButton>
              </InputGroupAddon>
            )}
          </InputGroup>
        </div>
      </nav>

      {filteredGroups.length === 0 ? (
        <div className="py-12">
          <EmptyState variant="muted" size="lg">
            <EmptyStateIcon>
              <SearchIcon />
            </EmptyStateIcon>
            <EmptyStateTitle>
              <T en="No matching components" zh="没有匹配的组件" />
            </EmptyStateTitle>
            <EmptyStateDescription>
              <T en="Try a different keyword or clear the filter to see every category." zh="尝试其他关键词，或清除筛选以查看全部分类。" />
            </EmptyStateDescription>
            <EmptyStateActions>
              <Button size="sm" variant="secondary" onClick={() => setQuery("")}>
                <T en="Clear filter" zh="清除筛选" />
              </Button>
            </EmptyStateActions>
          </EmptyState>
        </div>
      ) : (
        <div className="flex flex-col gap-10 pt-6">
          {filteredGroups.map((g, gi) => (
            <section
              key={g.category}
              id={categorySlug(g.category)}
              aria-labelledby={`${categorySlug(g.category)}-title`}
              className="flex scroll-mt-32 flex-col gap-4 md:scroll-mt-28"
            >
              <div className="flex items-baseline gap-2.5">
                <h2 id={`${categorySlug(g.category)}-title`} className="font-heading text-lg font-semibold text-balance">
                  <T en={g.category} zh={CATEGORY_ZH[g.category] ?? g.category} />
                </h2>
                <span className="text-ui-xs text-muted-foreground tabular-nums">{g.items.length}</span>
              </div>
              <div className={gridCols}>
                {g.items.map((item, index) => (
                  <GalleryCard key={item.name} item={item} eager={(gi === 0 && index < 10) || Boolean(q && index < 8)} />
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  )
}

export default function ComponentsGalleryPage({ site, data }: { site: SiteProps; data: ComponentsGalleryData }) {
  const total = data.total - (data.groups.find((g) => g.category === "Templates")?.items.length ?? 0)
  return (
    <SiteRoot {...site}>
      {/* One column so the sticky bar stays pinned for the whole page. */}
      <div className="flex flex-col">
        <h1 className="font-heading flex items-baseline gap-3 pb-3 text-3xl font-semibold tracking-tight text-balance">
          <T en="Components" zh="组件" />
          <span className="text-lg font-normal tabular-nums text-muted-foreground">{total}</span>
        </h1>
        <ComponentsGallery data={data} variant="docs" />
      </div>
    </SiteRoot>
  )
}
