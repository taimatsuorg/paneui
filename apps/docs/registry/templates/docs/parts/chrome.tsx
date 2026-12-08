"use client"

import * as React from "react"
import { GitHubDark, GitHubLight } from "@ridemountainpig/svgl-react"

import { MenuIcon, MonitorIcon, MoonIcon, SearchIcon, SunIcon } from "lucide-react"
import { BrandIcon } from "@paneui/ui/components/brand-icon"
import { Button } from "@paneui/ui/components/button"
import { Kbd } from "@paneui/ui/components/kbd"
import { SegmentedControl, SegmentedControlItem } from "@paneui/ui/components/segmented-control"
import { THEME_CHANGE_EVENT, useThemeToggle, type ThemeChangeDetail } from "@paneui/ui/components/theme-toggle"
import { Tooltip, TooltipContent, TooltipTrigger } from "@paneui/ui/components/tooltip"
import { cn } from "@paneui/ui/lib/utils"

import { DEFAULT_PAGE_ID } from "./site"

export type DocsChromeValue = {
  view: "docs" | "home"
  activeId: string
  goHome: () => void
  selectPage: (id: string) => void
  openSearch: () => void
  openNav: () => void
}

export const DocsChromeContext = React.createContext<DocsChromeValue>({
  view: "docs",
  activeId: DEFAULT_PAGE_ID,
  goHome: () => {},
  selectPage: () => {},
  openSearch: () => {},
  openNav: () => {},
})

export const useDocsChrome = () => React.useContext(DocsChromeContext)

/** Simple geometric mark representing framed panes. */
export function TesselLogo({ size = 18, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn("shrink-0", className)}
    >
      <rect x="2.5" y="2.5" width="8.5" height="8.5" rx="2.5" fill="currentColor" />
      <rect x="13" y="2.5" width="8.5" height="8.5" rx="2.5" fill="currentColor" fillOpacity="0.45" />
      <rect x="2.5" y="13" width="8.5" height="8.5" rx="2.5" fill="currentColor" fillOpacity="0.45" />
      <rect x="13" y="13" width="8.5" height="8.5" rx="2.5" fill="currentColor" />
    </svg>
  )
}

export function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex h-7 cursor-pointer items-center gap-2 rounded-control-md px-2.5 text-ui-lg font-semibold text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <TesselLogo size={18} className="text-foreground" />
      <span>Tessel</span>
    </button>
  )
}

export function SearchTrigger({ compact = false }: { compact?: boolean }) {
  const { openSearch } = useDocsChrome()
  if (compact) {
    return (
      <Button
        variant="ghost"
        size="icon-sm"
        aria-label="Search docs"
        aria-keyshortcuts="Meta+K"
        onClick={openSearch}
      >
        <SearchIcon />
      </Button>
    )
  }

  return (
    <button
      type="button"
      onClick={openSearch}
      aria-label="Search docs"
      aria-keyshortcuts="Meta+K"
      className="flex h-8 w-full cursor-pointer items-center gap-2 rounded-control bg-card ps-2.5 pe-1.5 text-ui text-muted-foreground shadow-raised transition-colors outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
    >
      <SearchIcon className="size-3.5 shrink-0" />
      <span className="truncate">Search docs…</span>
      <span className="ms-auto flex shrink-0 items-center gap-1">
        <Kbd size="sm">⌘</Kbd>
        <Kbd size="sm">K</Kbd>
      </span>
    </button>
  )
}

type ThemeMode = "light" | "dark" | "system"
const isMode = (v: unknown): v is ThemeMode => v === "light" || v === "dark" || v === "system"

const THEME_MODES: readonly { value: ThemeMode; label: string; icon: typeof SunIcon }[] = [
  { value: "light", label: "Light", icon: SunIcon },
  { value: "dark", label: "Dark", icon: MoonIcon },
  { value: "system", label: "System", icon: MonitorIcon },
]

export function DocsThemeSwitch({ className }: { className?: string }) {
  const [mode, setMode] = React.useState<ThemeMode>("light")
  const pendingSystem = React.useRef(false)
  const { setTheme } = useThemeToggle({
    onThemeChange: () => {
      if (!pendingSystem.current) return
      pendingSystem.current = false
      setMode("system")
    },
  })

  React.useEffect(() => {
    const sync = () => {
      const dark = document.documentElement.classList.contains("dark")
      setMode(dark ? "dark" : "light")
    }
    sync()
    const onChange = (e: Event) => {
      const detail = (e as CustomEvent<ThemeChangeDetail>).detail
      if (isMode(detail?.mode)) setMode(detail.mode)
      else if (isMode(detail?.theme)) setMode(detail.theme)
    }
    window.addEventListener(THEME_CHANGE_EVENT, onChange)
    return () => window.removeEventListener(THEME_CHANGE_EVENT, onChange)
  }, [])

  const choose = (next: ThemeMode) => {
    const systemDark = typeof window !== "undefined" && window.matchMedia("(prefers-color-scheme: dark)").matches
    const targetDark = next === "dark" || (next === "system" && systemDark)
    const currentDark = document.documentElement.classList.contains("dark")
    pendingSystem.current = next === "system"
    if (targetDark === currentDark) {
      setMode(next)
      return
    }
    if (next !== "system") setMode(next)
    setTheme(targetDark ? "dark" : "light")
  }

  return (
    <SegmentedControl
      size="sm"
      value={mode}
      onValueChange={(v) => isMode(v) && choose(v)}
      aria-label="Theme"
      className={className}
    >
      {THEME_MODES.map(({ value, label, icon: Icon }) => (
        <SegmentedControlItem key={value} value={value} aria-label={label} title={label}>
          <Icon />
        </SegmentedControlItem>
      ))}
    </SegmentedControl>
  )
}

export function GitHubLinkButton() {
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            variant="ghost"
            size="icon-xs"
            nativeButton={false}
            render={<a href="#github" onClick={(e) => e.preventDefault()} />}
            aria-label="GitHub repository"
            className="text-muted-foreground hover:text-foreground"
          />
        }
      >
        <BrandIcon icon={{ light: GitHubLight, dark: GitHubDark }} color="current" className="size-4" />
      </TooltipTrigger>
      <TooltipContent side="bottom">GitHub</TooltipContent>
    </Tooltip>
  )
}

export function MobileDocsBar() {
  const { openNav, goHome } = useDocsChrome()
  return (
    <header className="sticky top-0 z-30 flex h-12 items-center gap-2 bg-shell px-3 md:hidden">
      <Button variant="ghost" size="icon-sm" aria-label="Open navigation" onClick={openNav}>
        <MenuIcon />
      </Button>
      <Brand onClick={goHome} />
      <div className="ms-auto flex items-center gap-1.5">
        <SearchTrigger compact />
        <DocsThemeSwitch />
      </div>
    </header>
  )
}
