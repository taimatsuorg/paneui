"use client"

import { useT, useSiteLocale } from "@/lib/site-locale"
import { siteCopy } from "@/lib/site-copy"
import { LocaleProvider } from "@paneui/ui/components/locale-provider"

import * as React from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { stripBase, withBase } from "@/shims/next-navigation"

import { MenuIcon, SearchIcon } from "lucide-react"
import { CommandPalette } from "@paneui/ui/blocks/command-palette/command-palette"
import { GithubLogo, PaneuiLogo } from "@/components/brand/paneui-logo"
import { Button } from "@paneui/ui/components/button"
import { Drawer, DrawerContent, DrawerTitle } from "@paneui/ui/components/drawer"
import { Kbd } from "@paneui/ui/components/kbd"
import { Tooltip, TooltipContent, TooltipTrigger } from "@paneui/ui/components/tooltip"

import { DocsNav, DocsQuickTabs, normalizePath, sectionOf, SIDEBAR_TABS, tabHref, type DocsSection, type NavGroup } from "./docs-nav"
import { LanguageToggle } from "./language-toggle"
import { useIsMac, useSiteSearchItems } from "./site-search"
import { ThemeSegmentedControl } from "./theme-controls"
import { ThemeSync } from "./theme-sync"

const GITHUB_URL = "https://github.com/taimatsuorg/paneui"
const CATALOG_PATH_TO_CATEGORY: Record<string, "Components" | "Blocks" | "Charts" | "Templates"> = {
  "/components": "Components",
  "/blocks": "Blocks",
  "/charts": "Charts",
  "/templates": "Templates",
}

const prefetchedUrls = new Set<string>()
function prefetchRoute(href: string) {
  if (typeof document === "undefined") return
  const url = withBase(href)
  if (prefetchedUrls.has(url)) return
  prefetchedUrls.add(url)
  const link = document.createElement("link")
  link.rel = "prefetch"
  link.href = url
  document.head.appendChild(link)
}

const SiteSearchContext = React.createContext<(() => void) | null>(null)
const CatalogRouteContext = React.createContext<{
  category: "Components" | "Blocks" | "Charts" | "Templates" | null
  groups: NavGroup[]
} | null>(null)

export function useOpenSiteSearch() {
  return React.useContext(SiteSearchContext)
}

export function useCatalogRoute() {
  return React.useContext(CatalogRouteContext)
}

function Brand() {
  return (
    <Link
      href="/"
      className="flex h-7 items-center gap-2 rounded-control-md px-2.5 text-ui-lg font-semibold text-foreground transition-colors outline-none hover:bg-fill-hover focus-visible:ring-2 focus-visible:ring-ring"
    >
      <PaneuiLogo size={18} className="text-foreground" />
      <span>PaneUI</span>
    </Link>
  )
}

/**
 * Full-site shell: full-viewport scrolling Bento hero on `/`, and sticky bg-shell sidebar with
 * AI Workspace quick tabs + Drawer + inset bg-surface-recessed container on all docs & catalog routes.
 */
export function SiteShell({ groups, children }: { groups: NavGroup[]; children: React.ReactNode }) {
  const t = useT()
  const locale = useSiteLocale()
  const router = useRouter()
  React.useEffect(() => {
    document.documentElement.lang = locale === "zh" ? "zh-CN" : "en"
  }, [locale])
  const label = React.useCallback((text: string) => t(siteCopy(text)), [t])
  const initialPathname = normalizePath(usePathname())
  const [pathname, setPathname] = React.useState(initialPathname)
  const mac = useIsMac()
  const [searchOpen, setSearchOpen] = React.useState(false)
  const [drawerOpen, setDrawerOpen] = React.useState(false)
  const [activeTab, setActiveTab] = React.useState<DocsSection>(() => sectionOf(initialPathname, groups))
  const scrollRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    setPathname(initialPathname)
    setActiveTab(sectionOf(initialPathname, groups))
  }, [initialPathname, groups])

  React.useEffect(() => {
    const onPopState = () => {
      const next = normalizePath(stripBase(window.location.pathname))
      if (next in CATALOG_PATH_TO_CATEGORY && pathname in CATALOG_PATH_TO_CATEGORY) {
        setPathname(next)
        setActiveTab(sectionOf(next, groups))
      } else {
        window.location.reload()
      }
    }
    window.addEventListener("popstate", onPopState)
    return () => window.removeEventListener("popstate", onPopState)
  }, [pathname, groups])

  // Warm-cache all 5 tab routes when idle so cross-section hops feel instant.
  React.useEffect(() => {
    if (pathname === "/") return
    const warm = () => {
      for (const tab of SIDEBAR_TABS) {
        if (tab.href !== pathname) prefetchRoute(tab.href)
      }
    }
    const id = window.setTimeout(warm, 350)
    return () => window.clearTimeout(id)
  }, [pathname])

  const handleTabHover = React.useCallback((section: DocsSection) => {
    prefetchRoute(tabHref(section))
  }, [])

  const handleTabChange = React.useCallback(
    (next: DocsSection) => {
      setActiveTab(next)
      setDrawerOpen(false)
      if (scrollRef.current) scrollRef.current.scrollTop = 0
      const target = tabHref(next)
      if (pathname === target) return
      // Instant 0ms client-side switch when moving between Components / Blocks / Charts / Templates.
      if (pathname in CATALOG_PATH_TO_CATEGORY && target in CATALOG_PATH_TO_CATEGORY) {
        window.history.pushState(null, "", withBase(target))
        setPathname(target)
        document.title = `${CATALOG_PATH_TO_CATEGORY[target]} · PaneUI`
        window.scrollTo({ top: 0 })
        return
      }
      router.push(target)
    },
    [pathname, router]
  )

  const items = useSiteSearchItems(groups)
  const isHome = pathname === "/"
  const catalogCategory = CATALOG_PATH_TO_CATEGORY[pathname] ?? null
  const catalogCtx = React.useMemo(
    () => ({ category: catalogCategory, groups }),
    [catalogCategory, groups]
  )

  const openSearch = React.useCallback(() => {
    setDrawerOpen(false)
    setSearchOpen(true)
  }, [])

  return (
    <LocaleProvider locale={locale}>
      <CatalogRouteContext.Provider value={catalogCtx}>
      <SiteSearchContext.Provider value={openSearch}>
      <div data-slot="docs-shell" className="flex min-h-dvh flex-col bg-shell text-foreground md:flex-row">
        <ThemeSync />

        {!isHome && (
          <>
            {/* Mobile header */}
            <header className="sticky top-0 z-30 flex h-12 items-center gap-2 bg-shell px-3 md:hidden">
              <Button
                variant="ghost"
                size="icon-sm"
                aria-label={label("Open navigation")}
                onClick={() => setDrawerOpen(true)}
              >
                <MenuIcon />
              </Button>
              <Brand />
              <div className="ms-auto flex items-center gap-1.5">
                <Button
                  variant="ghost"
                  size="icon-sm"
                  aria-label={label("Search docs")}
                  aria-keyshortcuts={mac ? "Meta+K" : "Control+K"}
                  onClick={openSearch}
                >
                  <SearchIcon />
                </Button>
                <ThemeSegmentedControl />
              </div>
            </header>

            {/* Desktop sidebar */}
            <aside className="sticky top-0 hidden h-dvh w-72 shrink-0 flex-col gap-2.5 bg-shell py-3 md:flex">
              <div className="flex items-center justify-between gap-2 px-3">
                <Brand />
                <Tooltip>
                  <TooltipTrigger
                    render={
                      <Button
                        variant="ghost"
                        size="icon-xs"
                        nativeButton={false}
                        render={<a href={GITHUB_URL} target="_blank" rel="noreferrer" />}
                        aria-label={label("GitHub repository")}
                        className="text-muted-foreground hover:text-foreground"
                      />
                    }
                  >
                    <GithubLogo className="size-4" />
                  </TooltipTrigger>
                  <TooltipContent side="bottom">GitHub</TooltipContent>
                </Tooltip>
              </div>

              <div className="px-3">
                <button
                  type="button"
                  onClick={openSearch}
                  aria-label={label("Search docs")}
                  aria-keyshortcuts={mac ? "Meta+K" : "Control+K"}
                  className="flex h-8 w-full cursor-pointer items-center gap-2 rounded-control bg-card ps-2.5 pe-1.5 text-ui text-muted-foreground shadow-raised transition-colors outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <SearchIcon className="size-3.5 shrink-0" />
                  <span className="truncate">{label("Search docs…")}</span>
                  <span className="ms-auto flex shrink-0 items-center gap-1">
                    <Kbd size="sm">{mac ? "⌘" : "Ctrl"}</Kbd>
                    <Kbd size="sm">K</Kbd>
                  </span>
                </button>
              </div>

              <div className="px-3">
                <DocsQuickTabs activeTab={activeTab} onTabChange={handleTabChange} onTabHover={handleTabHover} />
              </div>

              <div
                ref={scrollRef}
                data-slot="docs-sidebar-scroll"
                className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 scrollbar-none scroll-fade-y"
              >
                <DocsNav groups={groups} pathname={pathname} activeTab={activeTab} />
              </div>

              <div className="flex items-center justify-between gap-1.5 px-3 pt-1">
                <ThemeSegmentedControl />
                <LanguageToggle />
              </div>
            </aside>
          </>
        )}

        {/* Content pane: full-viewport home on /; inset sheet on docs and catalog routes */}
        <div className="flex min-w-0 flex-1 flex-col">
          {isHome ? (
            <main id="main" className="min-h-dvh w-full">
              {children}
            </main>
          ) : (
            <main
              id="main"
              className="flex-1 overflow-x-clip bg-surface-recessed shadow-raised md:my-1.5 md:me-1.5 md:rounded-3xl"
            >
              {children}
            </main>
          )}
        </div>

        {/* Mobile navigation drawer */}
        {!isHome && (
          <Drawer side="left" open={drawerOpen} onOpenChange={setDrawerOpen}>
            <DrawerContent
              className="w-72 p-0"
              onClickCapture={(e) => {
                if ((e.target as HTMLElement).closest("a[href]")) setDrawerOpen(false)
              }}
            >
              <div className="flex h-full flex-col bg-shell">
                <div className="flex h-12 shrink-0 items-center px-3">
                  <DrawerTitle className="flex items-center">
                    <Brand />
                  </DrawerTitle>
                </div>
                <div className="px-3 pb-2">
                  <button
                    type="button"
                    onClick={openSearch}
                    aria-label={label("Search docs")}
                    className="flex h-8 w-full cursor-pointer items-center gap-2 rounded-control bg-card px-2.5 text-ui text-muted-foreground shadow-raised outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <SearchIcon className="size-3.5 shrink-0" />
                    <span className="truncate">{label("Search docs…")}</span>
                  </button>
                </div>
                <div className="px-3 pb-2">
                  <DocsQuickTabs activeTab={activeTab} onTabChange={handleTabChange} onTabHover={handleTabHover} />
                </div>
                <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 scrollbar-none scroll-fade-y">
                  <DocsNav groups={groups} pathname={pathname} activeTab={activeTab} />
                </div>
                <div className="flex items-center justify-between gap-2 border-t border-border px-3 py-2.5">
                  <ThemeSegmentedControl />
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
        )}

        <CommandPalette
          items={items}
          open={searchOpen}
          onOpenChange={setSearchOpen}
          placeholder={label("Search docs and components…")}
        />
      </div>
      </SiteSearchContext.Provider>
      </CatalogRouteContext.Provider>
    </LocaleProvider>
  )
}
