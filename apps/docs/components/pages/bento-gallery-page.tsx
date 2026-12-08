"use client"

import * as React from "react"
import Link from "next/link"

import { ArrowUpRightIcon, ExternalLinkIcon, SearchIcon } from "lucide-react"
import { PaneuiLogo } from "@/components/brand/paneui-logo"
import { categorySlug } from "@/components/docs/category-icons"
import { LanguageToggle } from "@/components/docs/language-toggle"
import { LazyDemo } from "@/components/docs/lazy-demo"
import { useOpenSiteSearch } from "@/components/docs/site-shell"
import { TemplatePreview } from "@/components/docs/template-preview"
import { ThemeSegmentedControl } from "@/components/docs/theme-controls"
import { WIDE_DEMOS, type GalleryItem } from "@/lib/gallery-types"
import { siteCopy } from "@/lib/site-copy"
import { T, useT } from "@/lib/site-locale"
import { Button } from "@paneui/ui/components/button"
import { cn } from "@paneui/ui/lib/utils"

export type GalleryCategory = "Components" | "Blocks" | "Screens"

const CATEGORY_ZH: Record<string, string> = {
  Components: "基础组件",
  Blocks: "组合组件",
  Screens: "页面",
}

type BentoSpan = 4 | 6 | 8 | 12

const COL_SPAN_CLASS: Record<BentoSpan, string> = {
  4: "sm:col-span-1 lg:col-span-4",
  6: "sm:col-span-1 lg:col-span-6",
  8: "sm:col-span-2 lg:col-span-8",
  12: "sm:col-span-2 lg:col-span-12",
}

function computeBentoSpans(items: readonly GalleryItem[]): BentoSpan[] {
  const spans: BentoSpan[] = []
  let i = 0
  let row = 0

  while (i < items.length) {
    const remaining = items.length - i
    const curWide = WIDE_DEMOS.has(items[i].name)
    const nextWide = i + 1 < items.length && WIDE_DEMOS.has(items[i + 1].name)

    if (remaining === 1) {
      spans.push(12)
      i += 1
    } else if (curWide && nextWide) {
      spans.push(6, 6)
      i += 2
    } else if (curWide) {
      spans.push(8, 4)
      i += 2
    } else if (nextWide) {
      spans.push(4, 8)
      i += 2
    } else if (remaining === 2 || remaining === 4) {
      spans.push(6, 6)
      i += 2
    } else if (row % 2 === 1 && remaining >= 4) {
      spans.push(6, 6)
      i += 2
    } else {
      spans.push(4, 4, 4)
      i += 3
    }
    row += 1
  }

  return spans
}

/**
 * Full-width sidebar-free Bento showcase page for Components, Blocks, or Screens.
 */
export function BentoGalleryPage({
  category,
  items,
  categories,
}: {
  category: GalleryCategory
  items: GalleryItem[]
  categories: { category: string; count: number }[]
}) {
  const t = useT()
  const label = (text: string) => t(siteCopy(text))
  const openSearch = useOpenSiteSearch()
  const spans = React.useMemo(() => computeBentoSpans(items), [items])

  return (
    <div className="flex w-full flex-col gap-3 pb-8">
      {/* Compact top navigation bar */}
      <header className="flex flex-wrap items-center justify-between gap-3 rounded-3xl bg-card px-4 py-2.5 shadow-raised">
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/"
            className="flex h-7 items-center gap-2 rounded-control-md px-2 text-ui-lg font-semibold text-foreground transition-colors outline-none hover:bg-fill-hover focus-visible:ring-2 focus-visible:ring-ring"
          >
            <PaneuiLogo size={18} className="text-foreground" />
            <span>PaneUI</span>
          </Link>

          <span aria-hidden className="h-4 w-px bg-border" />

          <nav aria-label={label("Main")} className="flex flex-wrap items-center gap-1">
            {categories.map((entry) => {
              const active = entry.category === category
              return (
                <Link
                  key={entry.category}
                  href={`/${categorySlug(entry.category)}`}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "inline-flex h-7 items-center gap-1.5 rounded-control-md px-2.5 text-ui transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    active
                      ? "bg-fill-active font-medium text-foreground"
                      : "text-muted-foreground hover:bg-fill-hover hover:text-foreground"
                  )}
                >
                  <span>
                    <T en={entry.category} zh={CATEGORY_ZH[entry.category] ?? entry.category} />
                  </span>
                  <span className="text-ui-xs text-muted-foreground tabular-nums">{entry.count}</span>
                </Link>
              )
            })}
            <Link
              href="/docs"
              className="inline-flex h-7 items-center rounded-control-md px-2.5 text-ui text-muted-foreground transition-colors outline-none hover:bg-fill-hover hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
            >
              <T en="Docs" zh="文档" />
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-1.5">
          {openSearch && (
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label={label("Search docs")}
              onClick={openSearch}
              className="text-muted-foreground hover:text-foreground"
            >
              <SearchIcon />
            </Button>
          )}
          <ThemeSegmentedControl />
          <LanguageToggle />
        </div>
      </header>

      {/* Section header */}
      <div className="flex items-baseline gap-2.5 px-2 pt-2">
        <h1 className="font-heading text-2xl font-semibold tracking-tight text-balance text-foreground">
          <T en={category} zh={CATEGORY_ZH[category] ?? category} />
        </h1>
        <span className="text-ui-sm text-muted-foreground tabular-nums">{items.length}</span>
      </div>

      {/* Bento stream */}
      {category === "Screens" ? (
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
          {items.map((item) => (
            <article
              key={item.name}
              data-slot="screen-bento-card"
              className="group/bento frame-3xl frame-p-2 flex min-w-0 flex-col gap-2 bg-card shadow-raised transition-shadow duration-150 hover:shadow-raised-hover"
            >
              <TemplatePreview name={item.name} height={420} hideFooter frameClassName="rounded-inner" />
              <div className="flex items-center justify-between gap-2 px-2 pb-1">
                <Link
                  href={`/docs/${item.name}`}
                  className="flex min-w-0 flex-1 items-center gap-1.5 rounded-control-md px-1.5 py-1 text-ui-sm font-medium text-muted-foreground transition-colors duration-150 outline-none group-hover/bento:text-foreground hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span className="truncate">{item.title}</span>
                  <ArrowUpRightIcon size={14} className="shrink-0 rtl:-scale-x-100" />
                </Link>
                <Button
                  variant="ghost"
                  size="icon-xs"
                  nativeButton={false}
                  render={<a href={`/templates/${item.name}/`} target="_blank" rel="noreferrer" />}
                  aria-label={label("Open in a new tab")}
                  className="text-muted-foreground hover:text-foreground"
                >
                  <ExternalLinkIcon className="rtl:-scale-x-100" />
                </Button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-12">
          {items.map((item, idx) => {
            const span = spans[idx]
            return (
              <article
                key={item.name}
                data-slot="bento-item-card"
                className={cn(
                  "group/bento relative flex min-w-0 flex-col overflow-hidden rounded-3xl bg-card shadow-raised transition-shadow duration-150 hover:shadow-raised-hover",
                  COL_SPAN_CLASS[span]
                )}
              >
                <LazyDemo
                  name={item.name}
                  fit={span >= 6 ? 760 : 420}
                  eager={idx < 6}
                  className="h-64 w-full"
                />
                <div className="flex items-center justify-between gap-2 px-4 pt-1 pb-4">
                  <Link
                    href={`/docs/${item.name}`}
                    className="flex min-w-0 flex-1 items-center justify-between gap-2 rounded-control px-1.5 py-1 text-ui-sm font-medium text-muted-foreground transition-colors duration-150 outline-none group-hover/bento:text-foreground hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <span className="truncate">{item.title}</span>
                    <ArrowUpRightIcon size={14} className="shrink-0 rtl:-scale-x-100" />
                  </Link>
                </div>
              </article>
            )
          })}
        </div>
      )}
    </div>
  )
}
