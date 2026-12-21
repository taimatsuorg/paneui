"use client"

import * as React from "react"
import Link from "@/shims/link"
import { navGroups } from "virtual:docs-nav"

import { SearchIcon } from "lucide-react"
import { GithubLogo, PaneuiLogo } from "@/components/brand/paneui-logo"
import { siteCopy } from "@/lib/site-copy"
import { useT } from "@/lib/site-locale"
import { Button } from "@paneui/ui/components/button"
import { Drawer, DrawerContent, DrawerTitle } from "@paneui/ui/components/drawer"
import { ThemeToggle } from "@paneui/ui/components/theme-toggle"

import { DocsNav, DocsQuickTabs, type DocsSection } from "./docs-nav"
import { LanguageToggle } from "./language-toggle"

const GITHUB_URL = "https://github.com/taimatsuorg/paneui"

export default function SiteMobileDrawer({
  open,
  onOpenChange,
  pathname,
  activeTab,
  onTabChange,
  onTabHover,
  onOpenSearch,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  pathname: string
  activeTab: DocsSection
  onTabChange: (section: DocsSection) => void
  onTabHover: (section: DocsSection) => void
  onOpenSearch: () => void
}) {
  const t = useT()
  const label = (text: string) => t(siteCopy(text))

  return (
    <Drawer side="left" open={open} onOpenChange={onOpenChange}>
      <DrawerContent
        className="w-72 p-0"
        onClickCapture={(e) => {
          if ((e.target as HTMLElement).closest("a[href]")) onOpenChange(false)
        }}
      >
        <div className="flex h-full flex-col bg-shell">
          <div className="flex h-12 shrink-0 items-center px-3">
            <DrawerTitle className="flex items-center">
              <Link
                href="/"
                className="flex h-7 items-center gap-2 rounded-control-md px-2.5 text-ui-lg font-semibold text-foreground transition-colors outline-none hover:bg-fill-hover focus-visible:ring-2 focus-visible:ring-ring"
              >
                <PaneuiLogo size={18} className="text-foreground" />
                <span>PaneUI</span>
              </Link>
            </DrawerTitle>
          </div>
          <div className="px-3 pb-2">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label={label("Search docs")}
              className="flex h-8 w-full cursor-pointer items-center gap-2 rounded-control bg-card px-2.5 text-ui text-muted-foreground shadow-raised outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
            >
              <SearchIcon className="size-3.5 shrink-0" />
              <span className="truncate">{label("Search docs…")}</span>
            </button>
          </div>
          <div className="px-3 pb-2">
            <DocsQuickTabs activeTab={activeTab} onTabChange={onTabChange} onTabHover={onTabHover} />
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 scrollbar-none scroll-fade-y">
            <DocsNav groups={navGroups} pathname={pathname} activeTab={activeTab} />
          </div>
          <div className="flex items-center justify-between gap-2 border-t border-border px-3 py-2.5">
            <ThemeToggle variant="ghost" />
            <div className="flex items-center gap-1">
              <LanguageToggle />
              <Button
                variant="ghost"
                size="icon-xs"
                nativeButton={false}
                render={<a href={GITHUB_URL} target="_blank" rel="noreferrer" />}
                aria-label={label("GitHub repository")}
                className="text-muted-foreground hover:text-foreground"
              >
                <GithubLogo className="size-4" />
              </Button>
            </div>
          </div>
        </div>
      </DrawerContent>
    </Drawer>
  )
}
