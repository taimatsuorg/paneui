"use client"

import { useT, type Localized } from "@/lib/site-locale"
import { siteCopy } from "@/lib/site-copy"

import * as React from "react"
import Link from "next/link"

import { cn } from "@paneui/ui/lib/utils"
import { Badge } from "@paneui/ui/components/badge"

import {
  COMPONENTS_HREF,
  COMPONENTS_TITLE,
  FOUNDATION_PAGES,
  GUIDE_PAGES,
  OVERVIEW_HREF,
  OVERVIEW_TITLE,
  TEMPLATES_HREF,
  TEMPLATES_TITLE,
} from "./docs-pages"
import { isNew } from "./whats-new"

export type NavGroup = { category: string; items: { name: string; title: string; description: Localized }[] }

/** Strip trailing slash so "/docs/button/" and "/docs/button" match identically. */
export function normalizePath(pathname: string | null) {
  if (!pathname || pathname === "/") return "/"
  return pathname.replace(/\/+$/, "")
}

export type DocsSection = "docs" | "components" | "icons" | "templates"

/** The header section a path belongs to. */
export function sectionOf(pathname: string, groups: NavGroup[]): DocsSection {
  if (GUIDE_PAGES.some((g) => g.href === pathname) || FOUNDATION_PAGES.some((f) => f.href === pathname)) return "docs"
  if (
    pathname === TEMPLATES_HREF ||
    groups.some((g) => g.category === "Templates" && g.items.some((i) => pathname === `/docs/${i.name}`))
  ) {
    return "templates"
  }
  return "components"
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="px-2.5 pt-4 pb-1 text-ui-xs font-medium text-fg-tertiary select-none">
      {children}
    </div>
  )
}

/**
 * Clean single-edge flat sidebar navigation:
 * Overview → Getting Started → Foundations → Components (grouped by category) → Templates.
 */
export function DocsNav({ groups, pathname }: { groups: NavGroup[]; pathname: string }) {
  const t = useT()
  const label = (text: string) => t(siteCopy(text))
  const activeRef = React.useRef<HTMLAnchorElement>(null)

  React.useEffect(() => {
    activeRef.current?.scrollIntoView({ block: "nearest" })
  }, [pathname])

  const templates = groups.filter((g) => g.category === "Templates").flatMap((g) => g.items)
  const components = groups.filter((g) => g.category !== "Templates")

  const navLink = (href: string, title: string, badge?: React.ReactNode) => {
    const active = pathname === href
    return (
      <Link
        key={href}
        ref={active ? activeRef : undefined}
        href={href}
        aria-current={active ? "page" : undefined}
        className={cn(
          "flex h-7 items-center justify-between gap-2 rounded-control-md px-2.5 text-ui transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring",
          active
            ? "bg-card font-medium text-foreground shadow-raised"
            : "text-muted-foreground hover:bg-fill-hover hover:text-foreground"
        )}
      >
        <span className="truncate">{label(title)}</span>
        {badge}
      </Link>
    )
  }

  return (
    <nav aria-label={label("Docs")} className="flex flex-col pb-4">
      <div className="flex flex-col gap-0.5 pt-1">
        {navLink(OVERVIEW_HREF, OVERVIEW_TITLE)}
      </div>

      <SectionLabel>{label("Getting Started")}</SectionLabel>
      <div className="flex flex-col gap-0.5">
        {GUIDE_PAGES.map((p) => navLink(p.href, p.title))}
      </div>

      <SectionLabel>{label("Foundations")}</SectionLabel>
      <div className="flex flex-col gap-0.5">
        {FOUNDATION_PAGES.map((p) => navLink(p.href, p.title))}
      </div>

      <SectionLabel>{label(COMPONENTS_TITLE)}</SectionLabel>
      <div className="flex flex-col gap-0.5">
        {navLink(COMPONENTS_HREF, "All Components")}
        {components.map((g) => (
          <div key={g.category} className="mt-2 flex flex-col gap-0.5">
            <div className="px-2.5 py-1 text-ui-xs font-medium text-fg-tertiary">
              {label(g.category === "Foundations" ? "Primitives" : g.category)}
            </div>
            {g.items.map((i) =>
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
        ))}
      </div>

      {templates.length > 0 && (
        <>
          <SectionLabel>{label(TEMPLATES_TITLE)}</SectionLabel>
          <div className="flex flex-col gap-0.5">
            {navLink(TEMPLATES_HREF, "All Templates")}
            {templates.map((i) => navLink(`/docs/${i.name}`, i.title))}
          </div>
        </>
      )}
    </nav>
  )
}
