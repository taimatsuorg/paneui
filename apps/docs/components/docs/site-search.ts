"use client"

import * as React from "react"
import { useRouter } from "@/shims/navigation"

import type { CommandPaletteItem } from "@paneui/ui/blocks/command-palette/command-palette"
import { siteCopy } from "@/lib/site-copy"
import { useT } from "@/lib/site-locale"

import { categoryIcons, guideIcons } from "./category-icons"
import type { DocsSection, NavGroup } from "./docs-nav"
import {
  BLOCKS_HREF,
  BLOCKS_TITLE,
  CHARTS_HREF,
  CHARTS_TITLE,
  COMPONENTS_HREF,
  COMPONENTS_TITLE,
  GUIDE_PAGES,
  HOME_HREF,
  HOME_TITLE,
  TEMPLATES_HREF,
  TEMPLATES_TITLE,
} from "./docs-pages"

export const HEADER_LINKS: readonly { id: DocsSection; label: string; href: string }[] = [
  { id: "docs", label: "Docs", href: "/docs" },
  { id: "components", label: "Components", href: COMPONENTS_HREF },
  { id: "blocks", label: "Blocks", href: BLOCKS_HREF },
  { id: "charts", label: "Charts", href: CHARTS_HREF },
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
        id: HOME_HREF,
        label: label(HOME_TITLE),
        group: label("Getting started"),
        icon: guideIcons[HOME_HREF],
        keywords: ["overview", "home", "hero"],
        onSelect: go(HOME_HREF),
      },
      {
        id: COMPONENTS_HREF,
        label: label(COMPONENTS_TITLE),
        group: label("Getting started"),
        icon: guideIcons[COMPONENTS_HREF],
        keywords: ["components", "bento", "gallery", "primitives"],
        onSelect: go(COMPONENTS_HREF),
      },
      {
        id: BLOCKS_HREF,
        label: label(BLOCKS_TITLE),
        group: label("Getting started"),
        icon: guideIcons[BLOCKS_HREF],
        keywords: ["blocks", "bento", "gallery", "composite"],
        onSelect: go(BLOCKS_HREF),
      },
      {
        id: CHARTS_HREF,
        label: label(CHARTS_TITLE),
        group: label("Getting started"),
        icon: guideIcons[CHARTS_HREF],
        keywords: ["charts", "bento", "gallery", "data", "visualization"],
        onSelect: go(CHARTS_HREF),
      },
      {
        id: TEMPLATES_HREF,
        label: label(TEMPLATES_TITLE),
        group: label("Getting started"),
        icon: guideIcons[TEMPLATES_HREF],
        keywords: ["templates", "screens", "bento", "docs", "workspace", "analytics"],
        onSelect: go(TEMPLATES_HREF),
      },
      ...GUIDE_PAGES.map((p) => ({
        id: p.href,
        label: label(p.title),
        group: label("Getting started"),
        icon: guideIcons[p.href],
        keywords: [...p.keywords, t(p.description)],
        onSelect: go(p.href),
      })),
      ...groups.flatMap((g) =>
        g.items.map((i) => ({
          id: i.name,
          label: i.title,
          group: label(g.category),
          icon: categoryIcons[g.category],
          keywords: i.description ? [i.name, t(i.description)] : [i.name],
          onSelect: go(`/docs/${i.name}`),
        }))
      ),
    ]
  }, [groups, router, t, label])
}
