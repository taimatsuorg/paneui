"use client"

import * as React from "react"
import Link from "next/link"

import {
  ArrowRightIcon,
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CopyIcon,
  SearchIcon,
  XIcon,
} from "kubai-icons-react/line"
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

const CATEGORY_EN: Record<string, string> = {
  Foundations: "Primitives",
}

const CATEGORY_ZH: Record<string, string> = {
  Foundations: "基础组件",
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

function categoryLabelEn(category: string) {
  return CATEGORY_EN[category] ?? category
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
      // Trigger once a section heading reaches the sticky category bar (md+ at top-0, mobile under h-12 header).
      const threshold = window.innerWidth >= 768 ? 88 : 136
      let current = slugs[0] ?? ""
      for (const slug of slugs) {
        const el = document.getElementById(slug)
        if (el && el.getBoundingClientRect().top <= threshold) current = slug
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [slugs, enabled])
  return active
}

/** Reusable sticky category bar + live component preview grids for /docs/components. */
export function ComponentsGallery({
  data,
  variant = "docs",
  showHeader = false,
}: {
  data: ComponentsGalleryData
  variant?: "docs" | "landing"
  showHeader?: boolean
}) {
  const t = useT()
  const [query, setQuery] = React.useState("")
  const q = query.trim().toLowerCase()
  const scrollRef = React.useRef<HTMLDivElement>(null)
  const [overflow, setOverflow] = React.useState({ left: false, right: false })

  // Templates have their own section in the header and sidebar.
  const baseGroups = React.useMemo(() => data.groups.filter((g) => g.category !== "Templates"), [data.groups])
  const total = data.total - (data.groups.find((g) => g.category === "Templates")?.items.length ?? 0)
  const filteredGroups = React.useMemo(() => {
    if (!q) return baseGroups
    return baseGroups
      .map((g) => {
        const catEn = categoryLabelEn(g.category).toLowerCase()
        const catZh = (CATEGORY_ZH[g.category] ?? "").toLowerCase()
        const catMatches = g.category.toLowerCase().includes(q) || catEn.includes(q) || catZh.includes(q)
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

  const updateOverflow = React.useCallback(() => {
    const el = scrollRef.current
    if (!el) return
    const max = el.scrollWidth - el.clientWidth
    setOverflow({
      left: el.scrollLeft > 2,
      right: el.scrollLeft < max - 2,
    })
  }, [])

  React.useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    updateOverflow()
    el.addEventListener("scroll", updateOverflow, { passive: true })
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(updateOverflow) : undefined
    ro?.observe(el)
    window.addEventListener("resize", updateOverflow)
    return () => {
      el.removeEventListener("scroll", updateOverflow)
      ro?.disconnect()
      window.removeEventListener("resize", updateOverflow)
    }
  }, [updateOverflow, filteredGroups])

  // Keep the active category pill visible inside the horizontal strip without touching window scroll.
  React.useEffect(() => {
    if (q || !active) return
    const container = scrollRef.current
    if (!container) return
    const chip = container.querySelector<HTMLElement>(`[data-category-slug="${active}"]`)
    if (!chip) return
    const pad = 16
    const left = chip.offsetLeft - container.offsetLeft
    const right = left + chip.offsetWidth
    if (left < container.scrollLeft + pad) {
      container.scrollTo({ left: Math.max(0, left - pad), behavior: "smooth" })
    } else if (right > container.scrollLeft + container.clientWidth - pad) {
      container.scrollTo({ left: right - container.clientWidth + pad, behavior: "smooth" })
    }
  }, [active, q])

  const containerX = variant === "landing" ? "mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8" : "mx-auto w-full max-w-6xl px-5 md:px-8"
  const gridCols =
    variant === "landing"
      ? "grid grid-flow-row-dense grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      : "grid grid-flow-row-dense grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"

  const filterInput = (
    <InputGroup size="sm" className={showHeader ? "w-full sm:w-64" : "w-full md:w-56"}>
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
  )

  return (
    <div className="flex flex-col">
      {showHeader && (
        <div className={cn(containerX, "flex flex-col gap-3 pt-8 pb-4 sm:flex-row sm:items-center sm:justify-between md:pt-10")}>
          <h1 className="font-heading flex items-baseline gap-3 text-3xl font-semibold tracking-tight text-balance">
            <T en="Components" zh="组件" />
            <span className="text-lg font-normal tabular-nums text-muted-foreground">{total}</span>
          </h1>
          <div className="flex shrink-0 items-center gap-2">
            {filterInput}
          </div>
        </div>
      )}

      {/* Sticky category strip: flush at md:top-0 on desktop and below the h-12 header on mobile. */}
      <div
        data-slot="components-gallery-nav"
        className="sticky top-12 z-20 border-b border-border bg-surface-recessed/90 backdrop-blur-md md:top-0"
      >
        <nav aria-label={t(siteCopy("Categories"))} className={cn(containerX, "flex items-center gap-1.5 py-2")}>
          {overflow.left && (
            <Button
              type="button"
              variant="ghost"
              size="icon-xs"
              aria-label={t({ en: "Scroll categories left", zh: "向左滚动分类" })}
              onClick={() => scrollRef.current?.scrollBy({ left: -240, behavior: "smooth" })}
              className="hidden shrink-0 text-muted-foreground md:inline-flex"
            >
              <ChevronLeftIcon className="rtl:-scale-x-100" />
            </Button>
          )}

          <div
            ref={scrollRef}
            className="relative -mx-1 flex min-w-0 flex-1 items-center gap-1 overflow-x-auto overscroll-x-contain px-1 py-0.5 scrollbar-none scroll-fade-x"
          >
            {filteredGroups.map((g) => {
              const slug = categorySlug(g.category)
              const on = !q && slug === active
              return (
                <Button
                  key={g.category}
                  size="sm"
                  variant={on ? "secondary" : "ghost"}
                  data-category-slug={slug}
                  className={on ? undefined : "text-muted-foreground"}
                  aria-current={on ? "location" : undefined}
                  nativeButton={false}
                  render={<a href={`#${slug}`} />}
                >
                  <T en={categoryLabelEn(g.category)} zh={CATEGORY_ZH[g.category] ?? g.category} />
                  <span className="tabular-nums text-muted-foreground">{g.items.length}</span>
                </Button>
              )
            })}
          </div>

          {overflow.right && (
            <Button
              type="button"
              variant="ghost"
              size="icon-xs"
              aria-label={t({ en: "Scroll categories right", zh: "向右滚动分类" })}
              onClick={() => scrollRef.current?.scrollBy({ left: 240, behavior: "smooth" })}
              className="hidden shrink-0 text-muted-foreground md:inline-flex"
            >
              <ChevronRightIcon className="rtl:-scale-x-100" />
            </Button>
          )}

          {(q || !showHeader) && (
            <div className="flex shrink-0 items-center gap-1.5 ps-1">
              {q && (
                <>
                  <Badge variant="chip" size="sm" className="tabular-nums">
                    <T en={`${matchCount} matches`} zh={`${matchCount} 个匹配`} />
                  </Badge>
                  {showHeader && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-xs"
                      aria-label={t({ en: "Clear filter", zh: "清除筛选" })}
                      onClick={() => setQuery("")}
                      className="text-muted-foreground hover:text-foreground"
                    >
                      <XIcon />
                    </Button>
                  )}
                </>
              )}
              {!showHeader && filterInput}
            </div>
          )}
        </nav>
      </div>

      {filteredGroups.length === 0 ? (
        <div className={cn(containerX, "py-12")}>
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
        <div className={cn(containerX, "flex flex-col gap-10 pt-6 pb-12")}>
          {filteredGroups.map((g, gi) => (
            <section
              key={g.category}
              id={categorySlug(g.category)}
              aria-labelledby={`${categorySlug(g.category)}-title`}
              className="flex scroll-mt-28 flex-col gap-4 md:scroll-mt-16"
            >
              <div className="flex items-baseline gap-2.5">
                <h2 id={`${categorySlug(g.category)}-title`} className="font-heading text-lg font-semibold text-balance">
                  <T en={categoryLabelEn(g.category)} zh={CATEGORY_ZH[g.category] ?? g.category} />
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
  return (
    <SiteRoot {...site}>
      <ComponentsGallery data={data} variant="docs" showHeader />
    </SiteRoot>
  )
}
