"use client"

import type * as React from "react"
import { usePathname } from "next/navigation"

import type { NavGroup } from "@/components/docs/docs-nav"
import { SiteShell } from "@/components/docs/site-shell"
import { ThemeSync } from "@/components/docs/theme-sync"

/**
 * Full-page templates under /templates/* and the /preview frame render bare and follow
 * light/dark mode changes. Everything else (including / and /docs/*) renders inside SiteShell.
 */
export function RouteShell({ groups, children }: { groups: NavGroup[]; children: React.ReactNode }) {
  const pathname = usePathname() ?? "/"
  if (
    pathname === "/templates" ||
    pathname.startsWith("/templates/") ||
    pathname === "/preview" ||
    pathname.startsWith("/preview/")
  ) {
    return (
      <>
        <ThemeSync />
        {children}
      </>
    )
  }
  return <SiteShell groups={groups}>{children}</SiteShell>
}
