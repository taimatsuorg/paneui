"use client"

import * as React from "react"
import Link from "next/link"

import { ArrowRightIcon } from "kubai-icons-react/line"
import { Button } from "@paneui/ui/components/button"
import { SegmentedControl, SegmentedControlItem } from "@paneui/ui/components/segmented-control"
import { GalleryCard, type ComponentsGalleryData, type GalleryItem } from "@/components/pages/components-gallery-page"
import { useT, type Localized } from "@/lib/site-locale"

import { FRAME } from "./landing-chrome"

type CuratedTabId = "featured" | "agents" | "navigation" | "data" | "forms"

const CURATED_TABS: readonly { id: CuratedTabId; label: Localized; items: readonly string[] }[] = [
  {
    id: "featured",
    label: { en: "Featured", zh: "精选" },
    items: [
      "app-shell",
      "agent-composer",
      "command-palette",
      "stat-card",
      "table",
      "date-range-picker",
      "tabs",
      "switch",
      "avatar",
      "button",
    ],
  },
  {
    id: "agents",
    label: { en: "AI & Agents", zh: "智能体" },
    items: [
      "chat-app",
      "file-diff",
      "tool-approval",
      "agent-activity",
      "reasoning-text",
      "todo-list",
      "model-picker",
      "edited-files-card",
      "terminal-view",
      "work-summary",
    ],
  },
  {
    id: "navigation",
    label: { en: "Navigation", zh: "应用与导航" },
    items: [
      "app-shell",
      "file-tree",
      "sidebar-nav",
      "tab-strip",
      "toolbar",
      "workspace-switcher",
      "user-menu",
      "breadcrumb",
      "menubar",
      "outline",
    ],
  },
  {
    id: "data",
    label: { en: "Data & Charts", zh: "数据与图表" },
    items: [
      "table",
      "simple-table",
      "trend-chart",
      "donut-chart",
      "heat-calendar",
      "bar-list",
      "sparkline",
      "stat-card",
      "usage-meter",
      "schema-tree",
    ],
  },
  {
    id: "forms",
    label: { en: "Forms & Overlays", zh: "表单与浮层" },
    items: [
      "color-picker",
      "date-range-picker",
      "combobox",
      "multi-select",
      "input-otp",
      "slider",
      "popover",
      "dialog",
      "drawer",
      "select",
    ],
  },
]

/**
 * Curated tabbed showcase on the homepage: 8-10 live interactive tiles per category without drowning the page.
 */
export function Wall({ gallery, componentTotal }: { gallery: ComponentsGalleryData; componentTotal: number }) {
  const t = useT()
  const [activeTab, setActiveTab] = React.useState<CuratedTabId>("featured")

  const itemMap = React.useMemo(() => {
    const map = new Map<string, GalleryItem>()
    for (const g of gallery.groups) {
      if (g.category === "Templates") continue
      for (const item of g.items) map.set(item.name, item)
    }
    return map
  }, [gallery.groups])

  const currentTab = CURATED_TABS.find((tab) => tab.id === activeTab) ?? CURATED_TABS[0]
  const visibleItems = React.useMemo(
    () => currentTab.items.map((name) => itemMap.get(name)).filter((x): x is GalleryItem => Boolean(x)),
    [currentTab, itemMap]
  )

  return (
    <section id="components" aria-labelledby="wall-title" className={`${FRAME} flex scroll-mt-16 flex-col gap-6`}>
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div className="flex max-w-2xl flex-col gap-1.5">
          <h2 id="wall-title" className="font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            {t({ en: "Built for dense apps", zh: "为高密度应用打磨" })}
          </h2>
          <p className="text-ui-lg text-pretty text-muted-foreground">
            {t({
              en: "Every control shares the same token roles, concentric radii, and copy-paste source.",
              zh: "所有组件共享语义变量、同心圆角与可自由修改的源码。",
            })}
          </p>
        </div>

        <Button variant="outline" size="sm" nativeButton={false} render={<Link href="/docs/components" />}>
          <span>{t({ en: `Browse all ${componentTotal} components`, zh: `浏览全部 ${componentTotal} 个组件` })}</span>
          <ArrowRightIcon data-icon="inline-end" className="rtl:-scale-x-100" />
        </Button>
      </div>

      <div className="flex items-center overflow-x-auto pb-1 scrollbar-none">
        <SegmentedControl
          size="sm"
          value={activeTab}
          onValueChange={(v) => setActiveTab(v as CuratedTabId)}
          aria-label={t({ en: "Component category preview", zh: "组件分类预览" })}
        >
          {CURATED_TABS.map((tab) => (
            <SegmentedControlItem key={tab.id} value={tab.id}>
              {t(tab.label)}
            </SegmentedControlItem>
          ))}
        </SegmentedControl>
      </div>

      <div className="grid grid-flow-row-dense grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {visibleItems.map((item, idx) => (
          <GalleryCard key={`${activeTab}-${item.name}`} item={item} eager={idx < 6} />
        ))}
      </div>
    </section>
  )
}
