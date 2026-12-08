"use client"

import * as React from "react"

import { Badge } from "@paneui/ui/components/badge"
import { cn } from "@paneui/ui/lib/utils"

import { useDocsChrome } from "./chrome"
import { SIDEBAR_GROUPS } from "./site"

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="px-2.5 pt-4 pb-1 text-ui-xs font-medium text-fg-tertiary select-none">
      {children}
    </div>
  )
}

/**
 * Flat single-edge sidebar navigation matching PaneUI's docs shell:
 * Overview → Getting Started → Foundations → Components → Blocks.
 */
export function DocsNav({ onNavigate }: { onNavigate?: () => void }) {
  const { view, activeId, goHome, selectPage } = useDocsChrome()

  const navButton = (
    key: string,
    title: string,
    active: boolean,
    onClick: () => void,
    badge?: string
  ) => (
    <button
      key={key}
      type="button"
      onClick={() => {
        onClick()
        onNavigate?.()
      }}
      aria-current={active ? "page" : undefined}
      className={cn(
        "flex h-8 w-full cursor-pointer items-center justify-between gap-2 rounded-control px-2.5 text-start text-ui transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring",
        active
          ? "bg-fill-active font-medium text-foreground"
          : "text-muted-foreground hover:bg-fill-hover hover:text-foreground"
      )}
    >
      <span className="truncate">{title}</span>
      {badge && (
        <Badge variant="primary" size="sm">
          {badge}
        </Badge>
      )}
    </button>
  )

  return (
    <nav aria-label="Docs" className="flex flex-col pb-4">
      <div className="flex flex-col gap-0.5 pt-1">
        {navButton("overview", "Overview", view === "home", goHome)}
      </div>

      {SIDEBAR_GROUPS.map((group) => (
        <React.Fragment key={group.label}>
          <SectionLabel>{group.label}</SectionLabel>
          <div className="flex flex-col gap-0.5">
            {group.pages.map((page) =>
              navButton(
                page.id,
                page.title,
                view === "docs" && activeId === page.id,
                () => selectPage(page.id),
                page.badge
              )
            )}
          </div>
        </React.Fragment>
      ))}
    </nav>
  )
}
