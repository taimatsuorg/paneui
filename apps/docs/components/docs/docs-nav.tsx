"use client"

import { useT, type Localized } from "@/lib/site-locale"
import { siteCopy } from "@/lib/site-copy"

import * as React from "react"
import Link from "next/link"

import { cn } from "@paneui/ui/lib/utils"
import { Badge } from "@paneui/ui/components/badge"

import { categorySlug } from "./category-icons"
import {
  FOUNDATION_PAGES,
  GUIDE_PAGES,
  OVERVIEW_HREF,
  OVERVIEW_TITLE,
} from "./docs-pages"
import { isNew } from "./whats-new"

export type NavGroup = { category: string; items: { name: string; title: string; description: Localized }[] }

/** Strip trailing slash so "/docs/button/" and "/docs/button" match identically. */
export function normalizePath(pathname: string | null) {
  if (!pathname || pathname === "/") return "/"
  return pathname.replace(/\/+$/, "")
}

export type DocsSection = "docs" | "components" | "blocks" | "screens"

/** The header section a path belongs to. */
export function sectionOf(pathname: string, groups: NavGroup[]): DocsSection {
  if (GUIDE_PAGES.some((g) => g.href === pathname) || FOUNDATION_PAGES.some((f) => f.href === pathname)) return "docs"
  if (groups.some((g) => g.category === "Screens" && g.items.some((i) => pathname === `/docs/${i.name}`))) {
    return "screens"
  }
  if (groups.some((g) => g.category === "Blocks" && g.items.some((i) => pathname === `/docs/${i.name}`))) {
    return "blocks"
  }
  return "components"
}

function SectionLabel({ href, children }: { href?: string; children: React.ReactNode }) {
  if (href) {
    return (
      <Link
        href={href}
        className="rounded-control px-2.5 pt-4 pb-1 text-ui-xs font-medium text-fg-tertiary transition-colors outline-none select-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
      >
        {children}
      </Link>
    )
  }
  return (
    <div className="px-2.5 pt-4 pb-1 text-ui-xs font-medium text-fg-tertiary select-none">
      {children}
    </div>
  )
}

/**
 * Clean single-edge flat sidebar navigation:
 * Overview → Getting Started → Foundations → Components → Blocks → Screens.
 */
export function DocsNav({ groups, pathname }: { groups: NavGroup[]; pathname: string }) {
  const t = useT()
  const label = (text: string) => t(siteCopy(text))
  const activeRef = React.useRef<HTMLAnchorElement>(null)

  React.useEffect(() => {
    activeRef.current?.scrollIntoView({ block: "nearest" })
  }, [pathname])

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

      {groups.map((g) => (
        <React.Fragment key={g.category}>
          <SectionLabel href={`/${categorySlug(g.category)}`}>{label(g.category)}</SectionLabel>
          <div className="flex flex-col gap-0.5">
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
        </React.Fragment>
      ))}
    </nav>
  )
}
