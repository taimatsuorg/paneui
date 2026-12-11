"use client"

import * as React from "react"
import Link from "next/link"

import { CheckIcon, CopyIcon, Maximize2Icon } from "lucide-react"
import { LazyDemo } from "@/components/docs/lazy-demo"
import { useCatalogRoute } from "@/components/docs/site-shell"
import { TemplatePreview } from "@/components/docs/template-preview"
import { isNew } from "@/components/docs/whats-new"
import { SiteRoot, type SiteProps } from "@/components/site/site-root"
import type { GalleryItem } from "@/lib/gallery-types"
import { REGISTRY_NAME } from "@/lib/site-constants"
import { siteCopy } from "@/lib/site-copy"
import { T, useT } from "@/lib/site-locale"
import { Badge } from "@paneui/ui/components/badge"
import { Button } from "@paneui/ui/components/button"
import { useToast } from "@paneui/ui/components/toast"
import { cn } from "@paneui/ui/lib/utils"

export type CatalogCategory = "Components" | "Blocks" | "Charts" | "Templates"

const CATEGORY_COPY: Record<
  CatalogCategory,
  { title: { en: string; zh: string }; description: { en: string; zh: string } }
> = {
  Components: {
    title: { en: "Components", zh: "基础组件" },
    description: {
      en: "Desktop-density React components running live. Copy into your project and edit freely.",
      zh: "面向桌面密度的交互组件，实时可交互，直接安装源码到项目中自由修改。",
    },
  },
  Blocks: {
    title: { en: "Blocks", zh: "组合组件" },
    description: {
      en: "Composite agent, editor, and workspace blocks wired from PaneUI primitives.",
      zh: "由基础组件拼装而成的助手、编辑器与工作区组合区块。",
    },
  },
  Charts: {
    title: { en: "Charts", zh: "图表" },
    description: {
      en: "Data visualization charts calibrated on the PaneUI chart palette.",
      zh: "基于统一图表配色体系校准的数据可视化图表组件。",
    },
  },
  Templates: {
    title: { en: "Templates", zh: "模板" },
    description: {
      en: "Complete multi-pane application screens ready to install and customize.",
      zh: "完整的多栏应用页面模板，一键安装并按需定制。",
    },
  },
}

function CatalogCard({
  item,
  isTemplate,
  eager,
}: {
  item: GalleryItem
  isTemplate: boolean
  eager: boolean
}) {
  const t = useT()
  const toast = useToast()
  const label = (text: string) => t(siteCopy(text))
  const [copied, setCopied] = React.useState(false)

  const copyInstall = async () => {
    const cmd = `npx shadcn@latest add @${REGISTRY_NAME}/${item.name}`
    try {
      await navigator.clipboard.writeText(cmd)
      setCopied(true)
      toast.add({ title: cmd, description: label("Install command copied"), type: "success" })
      window.setTimeout(() => setCopied(false), 1600)
    } catch {
      toast.add({ title: label("Couldn't copy the command"), type: "error" })
    }
  }

  return (
    <article
      data-slot="catalog-showcase-card"
      className="group/card frame-2xl frame-p-3 relative flex min-w-0 flex-col gap-3 bg-card shadow-border transition-shadow duration-150 hover:shadow-raised-hover"
    >
      {isNew(item.name) && (
        <div className="pointer-events-none absolute top-3 start-3 z-10">
          <Badge variant="primary" size="sm">
            {label("New")}
          </Badge>
        </div>
      )}

      {isTemplate ? (
        <TemplatePreview name={item.name} height={340} hideFooter frameClassName="rounded-inner" />
      ) : (
        <div className="relative flex h-64 w-full items-center justify-center overflow-hidden rounded-inner bg-surface-recessed/60">
          <LazyDemo name={item.name} fit={560} eager={eager} className="h-full w-full" />
        </div>
      )}

      <div className="flex items-center justify-between gap-2 px-0.5">
        <div className="flex min-w-0 items-center gap-2">
          <Link
            href={`/docs/${item.name}`}
            className="inline-flex min-w-0 items-center rounded-control-sm text-ui font-medium text-foreground transition-colors outline-none hover:text-primary-text focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span className="truncate">{item.title}</span>
          </Link>
          {!isTemplate && item.group && (
            <Badge variant="chip" size="sm">
              {label(item.group)}
            </Badge>
          )}
        </div>
        <div className="flex shrink-0 items-center gap-1">
          {isTemplate && (
            <Button
              variant="ghost"
              size="icon-xs"
              nativeButton={false}
              render={<a href={`/templates/${item.name}/`} target="_blank" rel="noreferrer" />}
              aria-label={label("Open in a new tab")}
              className="text-muted-foreground hover:text-foreground"
            >
              <Maximize2Icon />
            </Button>
          )}
          <Button
            variant="ghost"
            size="icon-xs"
            onClick={copyInstall}
            aria-label={label("Copy install")}
            className="text-muted-foreground hover:text-foreground"
          >
            {copied ? <CheckIcon className="text-success-text" /> : <CopyIcon />}
          </Button>
        </div>
      </div>
    </article>
  )
}

function CatalogShowcaseContent({
  initialCategory,
  initialItems,
}: {
  initialCategory: CatalogCategory
  initialItems: GalleryItem[]
}) {
  const t = useT()
  const label = (text: string) => t(siteCopy(text))
  const routeCtx = useCatalogRoute()
  const category = routeCtx?.category ?? initialCategory

  const items = React.useMemo<GalleryItem[]>(() => {
    if (category === initialCategory) return initialItems
    const match = routeCtx?.groups.find((g) => g.category === category)
    return match ? match.items.map((i) => ({ name: i.name, title: i.title, group: i.group ?? category })) : initialItems
  }, [category, initialCategory, initialItems, routeCtx?.groups])

  const [selectedGroup, setSelectedGroup] = React.useState<string>("All")

  React.useEffect(() => {
    setSelectedGroup("All")
  }, [category])

  const subgroups = React.useMemo(() => {
    const list: string[] = []
    for (const item of items) {
      if (item.group && !list.includes(item.group)) list.push(item.group)
    }
    return list
  }, [items])

  const filtered = React.useMemo(
    () => (selectedGroup === "All" ? items : items.filter((i) => i.group === selectedGroup)),
    [items, selectedGroup]
  )

  const copy = CATEGORY_COPY[category]
  const isTemplate = category === "Templates"

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-5 py-8 md:px-8 md:py-10">
      <header className="flex flex-col gap-2">
        <h1 className="font-heading text-3xl font-semibold tracking-tight text-balance text-foreground">
          <T en={copy.title.en} zh={copy.title.zh} />
        </h1>
        <p className="max-w-xl text-ui-lg text-pretty text-muted-foreground">
          <T en={copy.description.en} zh={copy.description.zh} />
        </p>
      </header>

      <div className="flex flex-wrap items-center justify-between gap-3">
        {subgroups.length > 1 ? (
          <div role="tablist" aria-label={label("Categories")} className="flex flex-wrap items-center gap-1.5">
            {["All", ...subgroups].map((group) => {
              const active = selectedGroup === group
              return (
                <button
                  key={group}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedGroup(group)}
                  className={cn(
                    "inline-flex h-7 cursor-pointer items-center rounded-full px-3 text-ui-sm font-medium transition-colors duration-150 outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    active
                      ? "bg-primary text-primary-foreground"
                      : "bg-fill-hover text-muted-foreground hover:bg-fill-active hover:text-foreground"
                  )}
                >
                  {label(group)}
                </button>
              )
            })}
          </div>
        ) : (
          <span />
        )}
        <span className="text-ui-sm text-muted-foreground tabular-nums">
          {filtered.length}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {filtered.map((item, idx) => (
          <CatalogCard key={item.name} item={item} isTemplate={isTemplate} eager={idx < 2} />
        ))}
      </div>
    </div>
  )
}

export default function CatalogShowcasePage({
  site,
  category,
  items,
}: {
  site: SiteProps
  category: CatalogCategory
  items: GalleryItem[]
}) {
  return (
    <SiteRoot {...site}>
      <CatalogShowcaseContent initialCategory={category} initialItems={items} />
    </SiteRoot>
  )
}
