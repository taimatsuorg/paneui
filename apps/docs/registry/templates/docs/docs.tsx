"use client"

import * as React from "react"

import { CommandPalette } from "@paneui/ui/blocks/command-palette/command-palette"
import { Drawer, DrawerContent, DrawerTitle } from "@paneui/ui/components/drawer"

import { Brand, DocsChromeContext, DocsThemeSwitch, GitHubLinkButton, SearchTrigger } from "./parts/chrome"
import { DocsNav } from "./parts/docs-nav"
import { DocsPageLayout, ShowcaseHomeLayout } from "./parts/layouts"
import { DEFAULT_PAGE_ID, buildSearchItems } from "./parts/site"

export type DocsLayout = "docs" | "home"

/**
 * Showcase home and inset documentation shell in two layouts: `"docs"` (sidebar + inset page)
 * and `"home"` (sidebar-free Bento hero canvas).
 */
export function DocsTemplate({ layout = "docs" }: { layout?: DocsLayout }) {
  const [view, setView] = React.useState<"docs" | "home">(layout)
  const [activeId, setActiveId] = React.useState<string>(DEFAULT_PAGE_ID)
  const [navOpen, setNavOpen] = React.useState(false)
  const [searchOpen, setSearchOpen] = React.useState(false)

  React.useEffect(() => {
    setView(layout)
  }, [layout])

  const goHome = React.useCallback(() => {
    setNavOpen(false)
    setView("home")
  }, [])

  const selectPage = React.useCallback((id: string) => {
    setNavOpen(false)
    setActiveId(id)
    setView("docs")
  }, [])

  const chrome = React.useMemo(
    () => ({
      view,
      activeId,
      goHome,
      selectPage,
      openSearch: () => setSearchOpen(true),
      openNav: () => setNavOpen(true),
    }),
    [view, activeId, goHome, selectPage]
  )

  const searchItems = React.useMemo(() => buildSearchItems(goHome, selectPage), [goHome, selectPage])

  return (
    <DocsChromeContext.Provider value={chrome}>
      {view === "home" ? <ShowcaseHomeLayout /> : <DocsPageLayout />}

      <Drawer side="left" open={navOpen} onOpenChange={setNavOpen}>
        <DrawerContent className="w-72 p-0">
          <div className="flex h-full flex-col bg-shell">
            <div className="flex h-12 shrink-0 items-center px-3">
              <DrawerTitle className="sr-only">Docs navigation</DrawerTitle>
              <Brand onClick={goHome} />
            </div>
            <div className="px-3 pb-2">
              <SearchTrigger />
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 scrollbar-none scroll-fade-y">
              <DocsNav onNavigate={() => setNavOpen(false)} />
            </div>
            <div className="flex items-center justify-between gap-2 border-t border-border px-3 py-2.5">
              <DocsThemeSwitch />
              <GitHubLinkButton />
            </div>
          </div>
        </DrawerContent>
      </Drawer>

      <CommandPalette items={searchItems} open={searchOpen} onOpenChange={setSearchOpen} placeholder="Search docs…" />
    </DocsChromeContext.Provider>
  )
}
