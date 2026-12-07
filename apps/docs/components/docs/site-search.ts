"use client"

import * as React from "react"
import { useRouter } from "next/navigation"

import type { CommandPaletteItem } from "@paneui/ui/blocks/command-palette/command-palette"
import { siteCopy } from "@/lib/site-copy"
import { useT } from "@/lib/site-locale"

import { categoryIcons, ComponentsIcon, guideIcons } from "./category-icons"
import type { DocsSection, NavGroup } from "./docs-nav"
import { COMPONENTS_HREF, FOUNDATION_PAGES, GUIDE_PAGES, ICONS_HREF, OVERVIEW_HREF, OVERVIEW_TITLE, TEMPLATES_HREF } from "./docs-pages"

export const HEADER_LINKS: readonly { id: DocsSection; label: string; href: string }[] = [
  { id: "docs", label: "Docs", href: "/docs" },
  { id: "components", label: "Components", href: COMPONENTS_HREF },
  { id: "icons", label: "Icons", href: ICONS_HREF },
  { id: "templates", label: "Templates", href: TEMPLATES_HREF },
]

export function useIsMac() {
  const [mac, setMac] = React.useState(true)
  React.useEffect(() => setMac(/Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent)), [])
  return mac
}

/** Shared global ⌘K command-palette item index across docs pages and the homepage. */
export function useSiteSearchItems(groups: NavGroup[]): CommandPaletteItem[] {
  const t = useT()
  const label = React.useCallback((text: string) => t(siteCopy(text)), [t])
  const router = useRouter()

  return React.useMemo<CommandPaletteItem[]>(() => {
    const go = (href: string) => () => router.push(href)
    return [
      {
        id: OVERVIEW_HREF,
        label: label(OVERVIEW_TITLE),
        group: label("Getting started"),
        icon: guideIcons["/docs"],
        keywords: ["overview", "home", "bento", "showcase"],
        onSelect: go(OVERVIEW_HREF),
      },
      ...GUIDE_PAGES.map((p) => ({
        id: p.href,
        label: label(p.title),
        group: label("Getting started"),
        icon: guideIcons[p.href],
        keywords: [...p.keywords, t(p.description)],
        onSelect: go(p.href),
      })),
      ...FOUNDATION_PAGES.map((p) => ({
        id: p.href,
        label: label(p.title),
        group: label("Foundations"),
        icon: guideIcons[p.href] ?? categoryIcons.Foundations,
        keywords: [...p.keywords, t(p.description)],
        onSelect: go(p.href),
      })),
      {
        id: COMPONENTS_HREF,
        label: label("Components overview"),
        group: label("Components"),
        icon: ComponentsIcon,
        keywords: ["components", "all", "gallery", "previews"],
        onSelect: go(COMPONENTS_HREF),
      },
      {
        id: TEMPLATES_HREF,
        label: label("All templates"),
        group: label("Templates"),
        icon: categoryIcons.Templates,
        keywords: ["templates", "apps", "saas", "vscode", "workspace", "chat"],
        onSelect: go(TEMPLATES_HREF),
      },
      {
        id: ICONS_HREF,
        label: label("Icons"),
        group: label("Getting started"),
        icon: guideIcons[ICONS_HREF],
        keywords: ["icons", "svg", "glyphs", "mcp", "copy", "search", "library"],
        onSelect: go(ICONS_HREF),
      },
      ...groups.flatMap((g) =>
        g.items.map((i) => ({
          id: i.name,
          label: i.title,
          group: label(g.category),
          icon: categoryIcons[g.category],
          keywords: [i.name, t(i.description)],
          onSelect: go(`/docs/${i.name}`),
        }))
      ),
    ]
  }, [groups, router, t, label])
}
