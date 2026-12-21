"use client"

import * as React from "react"
import Link from "@/shims/link"
import { useRouter } from "@/shims/navigation"
import { navGroups } from "virtual:docs-nav"

import { MenuIcon, SearchIcon } from "lucide-react"
import { GithubLogo, PaneuiLogo } from "@/components/brand/paneui-logo"
import { prefetchPage } from "@/lib/client-nav"
import { siteCopy } from "@/lib/site-copy"
import { useSiteLocale, useT } from "@/lib/site-locale"
import { stripBase } from "@/shims/navigation-path"
import { Button } from "@paneui/ui/components/button"
import { Kbd } from "@paneui/ui/components/kbd"
import { LocaleProvider } from "@paneui/ui/components/locale-provider"
import { ThemeToggle } from "@paneui/ui/components/theme-toggle"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@paneui/ui/components/tooltip"

import { DocsNav, DocsQuickTabs, normalizePath, sectionOf, SIDEBAR_TABS, tabHref, type DocsSection } from "./docs-nav"
import { LanguageToggle } from "./language-toggle"
import { useIsMac } from "./site-search"
import { ThemeSync } from "./theme-sync"

const GITHUB_URL = "https://github.com/taimatsuorg/paneui"
const OPEN_SEARCH_EVENT = "paneui:open-search"

const SiteCommandPalette = React.lazy(() => import("./site-command-palette"))
const SiteMobileDrawer = React.lazy(() => import("./site-mobile-drawer"))

export function useOpenSiteSearch() {
  return React.useCallback(() => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event(OPEN_SEARCH_EVENT))
    }
  }, [])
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

function useSearchHotkey(onToggle: () => void, onOpen: () => void) {
  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && !e.altKey && e.key.toLowerCase() === "k") {
        e.preventDefault()
        onToggle()
      }
    }
    window.addEventListener("keydown", onKey)
    window.addEventListener(OPEN_SEARCH_EVENT, onOpen)
    return () => {
      window.removeEventListener("keydown", onKey)
      window.removeEventListener(OPEN_SEARCH_EVENT, onOpen)
    }
  }, [onToggle, onOpen])
}

/**
 * Persistent docs & catalog chrome rendered once across ClientRouter navigations (`transition:persist`).
 * Keeps sidebar scroll state, quick tabs, theme/language controls, and lazy ⌘K search alive without
 * remounting or re-serializing nav metadata on every page.
 */
export function DocsChrome({ initialPathname }: { initialPathname: string }) {
  const t = useT()
  const locale = useSiteLocale()
  const router = useRouter()
  const label = React.useCallback((text: string) => t(siteCopy(text)), [t])

  const initial = normalizePath(stripBase(initialPathname))
  const [pathname, setPathname] = React.useState(initial)
  const [activeTab, setActiveTab] = React.useState<DocsSection>(() => sectionOf(initial, navGroups))
  const mac = useIsMac()
  const [searchOpen, setSearchOpen] = React.useState(false)
  const [searchMounted, setSearchMounted] = React.useState(false)
  const [drawerOpen, setDrawerOpen] = React.useState(false)
  const [drawerMounted, setDrawerMounted] = React.useState(false)
  const scrollRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    document.documentElement.lang = locale === "zh" ? "zh-CN" : "en"
  }, [locale])

  // Sync pathname optimistically on navigation start (0ms highlight) and reconcile after swap / history traversal.
  React.useEffect(() => {
    const syncTo = (rawPath: string) => {
      const next = normalizePath(stripBase(rawPath))
      setPathname(next)
      setActiveTab(sectionOf(next, navGroups))
      setDrawerOpen(false)
    }
    const onBeforePrep = (raw: Event) => {
      const ev = raw as Event & { to?: URL }
      if (ev.to?.pathname) syncTo(ev.to.pathname)
    }
    const onLocationSync = () => syncTo(window.location.pathname)

    document.addEventListener("astro:before-preparation", onBeforePrep)
    document.addEventListener("astro:after-swap", onLocationSync)
    document.addEventListener("astro:page-load", onLocationSync)
    window.addEventListener("popstate", onLocationSync)
    return () => {
      document.removeEventListener("astro:before-preparation", onBeforePrep)
      document.removeEventListener("astro:after-swap", onLocationSync)
      document.removeEventListener("astro:page-load", onLocationSync)
      window.removeEventListener("popstate", onLocationSync)
    }
  }, [])

  // Warm-cache all 5 quick tab routes when idle so cross-section hops swap in 0ms.
  React.useEffect(() => {
    const id = window.setTimeout(() => {
      for (const tab of SIDEBAR_TABS) {
        if (tab.href !== pathname) prefetchPage(tab.href)
      }
    }, 250)
    return () => window.clearTimeout(id)
  }, [pathname])

  const openSearch = React.useCallback(() => {
    setDrawerOpen(false)
    setSearchMounted(true)
    setSearchOpen(true)
  }, [])

  const toggleSearch = React.useCallback(() => {
    setDrawerOpen(false)
    setSearchMounted(true)
    setSearchOpen((prev) => !prev)
  }, [])

  useSearchHotkey(toggleSearch, openSearch)

  const openDrawer = React.useCallback(() => {
    setDrawerMounted(true)
    setDrawerOpen(true)
  }, [])

  const handleTabHover = React.useCallback((section: DocsSection) => {
    prefetchPage(tabHref(section))
  }, [])

  const handleTabChange = React.useCallback(
    (next: DocsSection) => {
      setActiveTab(next)
      setDrawerOpen(false)
      if (scrollRef.current) scrollRef.current.scrollTop = 0
      const target = tabHref(next)
      if (pathname === target) return
      setPathname(target)
      router.push(target)
    },
    [pathname, router]
  )

  return (
    <LocaleProvider locale={locale}>
      <TooltipProvider>
        <ThemeSync />

        {/* Mobile header */}
        <header className="sticky top-0 z-30 flex h-12 items-center gap-2 bg-shell px-3 md:hidden">
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label={label("Open navigation")}
            onClick={openDrawer}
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
            <DocsNav groups={navGroups} pathname={pathname} activeTab={activeTab} />
          </div>

          <div className="flex items-center justify-between gap-1.5 px-3 pt-1">
            <ThemeToggle variant="ghost" />
            <LanguageToggle />
          </div>
        </aside>

        {/* Mobile navigation drawer: loaded and mounted lazily on first open */}
        {drawerMounted && (
          <React.Suspense fallback={null}>
            <SiteMobileDrawer
              open={drawerOpen}
              onOpenChange={setDrawerOpen}
              pathname={pathname}
              activeTab={activeTab}
              onTabChange={handleTabChange}
              onTabHover={handleTabHover}
              onOpenSearch={openSearch}
            />
          </React.Suspense>
        )}

        {searchMounted && (
          <React.Suspense fallback={null}>
            <SiteCommandPalette open={searchOpen} onOpenChange={setSearchOpen} />
          </React.Suspense>
        )}
      </TooltipProvider>
    </LocaleProvider>
  )
}

/** Minimal chrome for `/` (no sidebar): syncs theme/locale and opens lazy ⌘K search on demand. */
export function HomeChrome() {
  const locale = useSiteLocale()
  const [searchOpen, setSearchOpen] = React.useState(false)
  const [searchMounted, setSearchMounted] = React.useState(false)

  React.useEffect(() => {
    document.documentElement.lang = locale === "zh" ? "zh-CN" : "en"
  }, [locale])

  const openSearch = React.useCallback(() => {
    setSearchMounted(true)
    setSearchOpen(true)
  }, [])

  const toggleSearch = React.useCallback(() => {
    setSearchMounted(true)
    setSearchOpen((prev) => !prev)
  }, [])

  useSearchHotkey(toggleSearch, openSearch)

  return (
    <LocaleProvider locale={locale}>
      <ThemeSync />
      {searchMounted && (
        <React.Suspense fallback={null}>
          <SiteCommandPalette open={searchOpen} onOpenChange={setSearchOpen} />
        </React.Suspense>
      )}
    </LocaleProvider>
  )
}
