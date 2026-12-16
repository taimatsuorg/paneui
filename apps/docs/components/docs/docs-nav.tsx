"use client"

import { useT, type Localized } from "@/lib/site-locale"
import { siteCopy } from "@/lib/site-copy"

import * as React from "react"
import Link from "@/shims/link"

import {
  AppWindowIcon,
  BlocksIcon,
  BookOpenIcon,
  ChartColumnIcon,
  ShapesIcon,
} from "lucide-react"
import { cn } from "@paneui/ui/lib/utils"
import { AppShellSidebarQuickTab, AppShellSidebarQuickTabs } from "@paneui/ui/components/app-shell"
import { Badge } from "@paneui/ui/components/badge"

import { GUIDE_PAGES } from "./docs-pages"
import { isNew } from "./whats-new"

export type NavItem = { name: string; title: string; description?: Localized; group?: string }
export type NavGroup = { category: string; items: NavItem[] }

/** Strip trailing slash so "/docs/button/" and "/docs/button" match identically. */
export function normalizePath(pathname: string | null) {
  if (!pathname || pathname === "/") return "/"
  return pathname.replace(/\/+$/, "")
}

export type DocsSection = "docs" | "components" | "blocks" | "charts" | "templates"

const SECTION_TO_CATEGORY: Record<Exclude<DocsSection, "docs">, string> = {
  components: "Components",
  blocks: "Blocks",
  charts: "Charts",
  templates: "Templates",
}

export const SIDEBAR_TABS: readonly {
  id: DocsSection
  label: string
  href: string
  icon: React.ComponentType<{ className?: string }>
}[] = [
  { id: "docs", label: "Docs", href: "/docs", icon: BookOpenIcon },
  { id: "components", label: "Components", href: "/components", icon: ShapesIcon },
  { id: "blocks", label: "Blocks", href: "/blocks", icon: BlocksIcon },
  { id: "charts", label: "Charts", href: "/charts", icon: ChartColumnIcon },
  { id: "templates", label: "Templates", href: "/templates", icon: AppWindowIcon },
]

export function tabHref(section: DocsSection): string {
  return SIDEBAR_TABS.find((t) => t.id === section)?.href ?? "/docs"
}

/** The sidebar tab section a path belongs to. */
export function sectionOf(pathname: string, groups: NavGroup[]): DocsSection {
  if (pathname === "/components") return "components"
  if (pathname === "/blocks") return "blocks"
  if (pathname === "/charts") return "charts"
  if (pathname === "/templates") return "templates"
  if (GUIDE_PAGES.some((g) => g.href === pathname)) return "docs"
  if (groups.some((g) => g.category === "Templates" && g.items.some((i) => pathname === `/docs/${i.name}`))) {
    return "templates"
  }
  if (groups.some((g) => g.category === "Charts" && g.items.some((i) => pathname === `/docs/${i.name}`))) {
    return "charts"
  }
  if (groups.some((g) => g.category === "Blocks" && g.items.some((i) => pathname === `/docs/${i.name}`))) {
    return "blocks"
  }
  return "components"
}

/** AI Workspace-style compact icon tabs switching the sidebar between Docs, Components, Blocks, Charts, and Templates. */
export function DocsQuickTabs({
  activeTab,
  onTabChange,
  onTabHover,
}: {
  activeTab: DocsSection
  onTabChange: (tab: DocsSection) => void
  onTabHover?: (tab: DocsSection) => void
}) {
  const t = useT()
  const label = (text: string) => t(siteCopy(text))

  return (
    <AppShellSidebarQuickTabs aria-label={label("Sections")} className="w-full justify-between">
      {SIDEBAR_TABS.map((tab) => {
        const Icon = tab.icon
        return (
          <AppShellSidebarQuickTab
            key={tab.id}
            icon={<Icon />}
            label={label(tab.label)}
            active={activeTab === tab.id}
            onClick={() => onTabChange(tab.id)}
            onMouseEnter={() => onTabHover?.(tab.id)}
            onFocus={() => onTabHover?.(tab.id)}
          />
        )
      })}
    </AppShellSidebarQuickTabs>
  )
}

function SectionLabel({ children, first = false }: { children: React.ReactNode; first?: boolean }) {
  return (
    <div
      className={cn(
        "px-2.5 pb-1 text-ui-xs font-medium text-fg-tertiary select-none",
        first ? "pt-1" : "pt-4"
      )}
    >
      {children}
    </div>
  )
}

function groupBySubgroup(items: NavItem[], fallback: string): { label: string; items: NavItem[] }[] {
  const result: { label: string; items: NavItem[] }[] = []
  const byLabel = new Map<string, NavItem[]>()
  for (const item of items) {
    const key = item.group || fallback
    let bucket = byLabel.get(key)
    if (!bucket) {
      bucket = []
      byLabel.set(key, bucket)
      result.push({ label: key, items: bucket })
    }
    bucket.push(item)
  }
  return result
}

/**
 * Tab-scoped single-edge sidebar navigation: renders only the sections and items belonging to the
 * active Quick Tab (Docs, Components, Blocks, Charts, or Templates).
 */
export function DocsNav({
  groups,
  pathname,
  activeTab,
}: {
  groups: NavGroup[]
  pathname: string
  activeTab: DocsSection
}) {
  const t = useT()
  const label = (text: string) => t(siteCopy(text))
  const activeRef = React.useRef<HTMLAnchorElement>(null)

  React.useEffect(() => {
    const el = activeRef.current
    if (!el) return
    const scroller = el.closest('[data-slot="docs-sidebar-scroll"]')
    if (scroller) {
      const elRect = el.getBoundingClientRect()
      const scRect = scroller.getBoundingClientRect()
      if (elRect.top >= scRect.top && elRect.bottom <= scRect.bottom) return
    }
    el.scrollIntoView({ block: "nearest" })
  }, [pathname, activeTab])

  const navLink = (href: string, title: string, badge?: React.ReactNode) => {
    const active = pathname === href
    return (
      <Link
        key={href}
        ref={active ? activeRef : undefined}
        href={href}
        aria-current={active ? "page" : undefined}
        className={cn(
          "flex h-8 w-full items-center justify-between gap-2 rounded-control px-2.5 text-ui transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring",
          active
            ? "bg-fill-active font-medium text-foreground"
            : "text-muted-foreground hover:bg-fill-hover hover:text-foreground"
        )}
      >
        <span className="truncate">{label(title)}</span>
        {badge}
      </Link>
    )
  }

  if (activeTab === "docs") {
    return (
      <nav aria-label={label("Docs")} className="flex flex-col pb-4">
        <SectionLabel first>{label("Getting Started")}</SectionLabel>
        <div className="flex flex-col gap-0.5">
          {GUIDE_PAGES.map((p) => navLink(p.href, p.title))}
        </div>
      </nav>
    )
  }

  const category = SECTION_TO_CATEGORY[activeTab]
  const group = groups.find((g) => g.category === category)
  const subgroups = group ? groupBySubgroup(group.items, category) : []

  return (
    <nav aria-label={label(category)} className="flex flex-col pb-4">
      {subgroups.map((sub, idx) => (
        <React.Fragment key={sub.label}>
          <SectionLabel first={idx === 0}>{label(sub.label)}</SectionLabel>
          <div className="flex flex-col gap-0.5">
            {sub.items.map((i) =>
              navLink(
                `/docs/${i.name}`,
                i.title,
                isNew(i.name) ? (
                  <Badge variant="primary" size="sm">
                    {label("New")}
                  </Badge>
                ) : undefined
              )
            )}
          </div>
        </React.Fragment>
      ))}
    </nav>
  )
}
