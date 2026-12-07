"use client"

import * as React from "react"
import Link from "next/link"

import { MenuIcon, SearchIcon } from "kubai-icons-react/line"
import { CommandPalette } from "@paneui/ui/blocks/command-palette/command-palette"
import { GithubLogo, PaneuiLogo } from "@/components/brand/paneui-logo"
import { Button } from "@paneui/ui/components/button"
import { Drawer, DrawerContent, DrawerTitle } from "@paneui/ui/components/drawer"
import { Kbd } from "@paneui/ui/components/kbd"
import { ThemeSwitch } from "@paneui/ui/components/theme-toggle"
import { Tooltip, TooltipContent, TooltipTrigger } from "@paneui/ui/components/tooltip"
import type { NavGroup } from "@/components/docs/docs-nav"
import { COMPONENTS_HREF, ICONS_HREF, TEMPLATES_HREF } from "@/components/docs/docs-pages"
import { LanguageToggle } from "@/components/docs/language-toggle"
import { HEADER_LINKS, useIsMac, useSiteSearchItems } from "@/components/docs/site-search"
import { AccentControl } from "@/components/docs/theme-controls"
import { THEME_KEY } from "@/components/docs/theme-script"
import { ThemeSync } from "@/components/docs/theme-sync"
import { siteCopy } from "@/lib/site-copy"
import { useT, type Localized } from "@/lib/site-locale"

export const GITHUB_URL = "https://github.com/taimatsuorg/paneui"

/** The page's one frame: every band of the homepage, the header and the footer share these margins. */
export const FRAME = "mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8"

const navLink =
  "rounded-md px-2 py-1 text-ui font-medium text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"

/** Unified sticky bar matching the docs header: mark, four top-level links, global ⌘K palette, accent and theme controls. */
export function LandingHeader({ groups }: { groups: NavGroup[] }) {
  const t = useT()
  const label = React.useCallback((text: string) => t(siteCopy(text)), [t])
  const mac = useIsMac()
  const shortcut = mac ? "⌘K" : "Ctrl K"
  const [searchOpen, setSearchOpen] = React.useState(false)
  const [drawerOpen, setDrawerOpen] = React.useState(false)
  const items = useSiteSearchItems(groups)

  const openSearch = React.useCallback(() => {
    setDrawerOpen(false)
    setSearchOpen(true)
  }, [])

  return (
    <>
      <ThemeSync />
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-sm">
        <div className={`${FRAME} flex h-12 items-center gap-2`}>
          <Button variant="ghost" size="icon-sm" aria-label={label("Open navigation")} onClick={() => setDrawerOpen(true)} className="md:hidden">
            <MenuIcon />
          </Button>
          <Link
            href="/"
            aria-label={t({ en: "PaneUI home", zh: "PaneUI 首页" })}
            className="flex items-center gap-2 rounded-sm text-ui-lg font-semibold outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <PaneuiLogo size={20} />
            PaneUI
          </Link>
          <nav aria-label={label("Main")} className="ms-3 hidden items-center gap-0.5 md:flex">
            {HEADER_LINKS.map((l) => (
              <Link key={l.id} href={l.href} className={navLink}>
                {label(l.label)}
              </Link>
            ))}
          </nav>
          <div className="ms-auto flex items-center gap-1">
            <Button
              variant="secondary"
              size="sm"
              onClick={openSearch}
              aria-label={label("Search docs")}
              aria-keyshortcuts={mac ? "Meta+K" : "Control+K"}
              className="me-1 w-7 justify-center px-0 text-muted-foreground lg:w-52 lg:justify-start lg:ps-2 lg:pe-1"
            >
              <SearchIcon />
              <span className="hidden lg:inline">{label("Search docs…")}</span>
              <Kbd size="sm" className="ms-auto hidden lg:inline-flex">
                {shortcut}
              </Kbd>
            </Button>
            <Tooltip>
              <TooltipTrigger
                render={
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    nativeButton={false}
                    render={<a href={GITHUB_URL} target="_blank" rel="noreferrer" />}
                    aria-label={label("GitHub repository")}
                  />
                }
              >
                <GithubLogo className="size-4" />
              </TooltipTrigger>
              <TooltipContent side="bottom">GitHub</TooltipContent>
            </Tooltip>
            <AccentControl />
            <LanguageToggle />
            <ThemeSwitch storageKey={THEME_KEY} className="ms-1" />
          </div>
        </div>
      </header>

      <Drawer side="left" open={drawerOpen} onOpenChange={setDrawerOpen}>
        <DrawerContent
          className="w-72"
          onClickCapture={(e) => {
            if ((e.target as HTMLElement).closest("a[href]")) setDrawerOpen(false)
          }}
        >
          <div className="flex h-14 shrink-0 items-center px-4">
            <DrawerTitle className="flex items-center gap-2 text-ui-lg font-semibold">
              <PaneuiLogo size={20} />
              PaneUI
            </DrawerTitle>
          </div>
          <div className="flex flex-col gap-2 px-3 pb-4">
            <Button variant="secondary" size="sm" onClick={openSearch} className="w-full justify-start text-muted-foreground">
              <SearchIcon data-icon="inline-start" />
              <span>{label("Search docs…")}</span>
              <Kbd size="sm" className="ms-auto">
                {shortcut}
              </Kbd>
            </Button>
            <nav aria-label={label("Main")} className="flex flex-col gap-0.5 pt-1">
              {HEADER_LINKS.map((l) => (
                <Link
                  key={l.id}
                  href={l.href}
                  className="flex h-9 items-center rounded-control px-2.5 text-ui font-medium text-foreground/85 outline-none hover:bg-fill-hover hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {label(l.label)}
                </Link>
              ))}
            </nav>
          </div>
        </DrawerContent>
      </Drawer>

      <CommandPalette items={items} open={searchOpen} onOpenChange={setSearchOpen} placeholder={label("Search docs and components…")} />
    </>
  )
}

const LINKS: { label: Localized; href: string; external?: boolean }[] = [
  { label: { en: "Docs", zh: "文档" }, href: "/docs" },
  { label: { en: "Components", zh: "组件" }, href: COMPONENTS_HREF },
  { label: { en: "Icons", zh: "图标" }, href: ICONS_HREF },
  { label: { en: "Templates", zh: "模板" }, href: TEMPLATES_HREF },
  { label: { en: "Design skill", zh: "设计技能" }, href: "/docs/skill" },
  { label: "GitHub", href: GITHUB_URL, external: true },
]

const footLink = "rounded-sm text-ui text-muted-foreground outline-none transition-colors duration-150 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"

/** The close: the mark set large on the frame's left edge, then the licence and the links on one row. */
export function LandingFooter() {
  const t = useT()
  return (
    <footer className={`${FRAME} flex flex-col gap-10 pt-16 pb-10 lg:pt-24`}>
      <Link
        href="/"
        aria-label={t({ en: "PaneUI home", zh: "PaneUI 首页" })}
        className="flex w-fit items-center gap-3 rounded-lg font-heading text-5xl font-semibold tracking-tight outline-none focus-visible:ring-2 focus-visible:ring-ring sm:gap-4 sm:text-7xl"
      >
        <PaneuiLogo size={56} className="size-11 sm:size-16" />
        PaneUI
      </Link>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <span className="text-ui text-muted-foreground">{t({ en: "MIT License", zh: "MIT 许可" })}</span>
        <nav aria-label={t({ en: "Footer", zh: "页脚" })}>
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {LINKS.map((link) => (
              <li key={link.href}>
                {link.external ? (
                  <a href={link.href} className={footLink} target="_blank" rel="noreferrer">
                    {t(link.label)}
                  </a>
                ) : (
                  <Link href={link.href} className={footLink}>
                    {t(link.label)}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  )
}
