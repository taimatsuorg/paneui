"use client"

import * as React from "react"
import { searchNavGroups } from "virtual:docs-search-index"

import { CommandPalette } from "@paneui/ui/blocks/command-palette/command-palette"
import { siteCopy } from "@/lib/site-copy"
import { useT } from "@/lib/site-locale"

import { useSiteSearchItems } from "./site-search"

/**
 * Lazy-loaded global ⌘K command palette. Loaded on first open along with `virtual:docs-search-index`
 * so bilingual item descriptions and dialog primitives stay out of the initial page bundle.
 */
export default function SiteCommandPalette({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const t = useT()
  const items = useSiteSearchItems(searchNavGroups)

  return (
    <CommandPalette
      items={items}
      open={open}
      onOpenChange={onOpenChange}
      hotkey=""
      placeholder={t(siteCopy("Search docs and components…"))}
    />
  )
}
