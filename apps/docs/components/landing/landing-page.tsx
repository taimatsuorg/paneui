"use client"

import Link from "@/shims/link"

import { MeadowHero } from "@paneui/ui/blocks/meadow-hero/meadow-hero"
import { Button } from "@paneui/ui/components/button"
import { Kbd } from "@paneui/ui/components/kbd"
import { ThemeToggle } from "@paneui/ui/components/theme-toggle"

import { SearchIcon } from "lucide-react"
import { GithubLogo, PaneuiLogo } from "@/components/brand/paneui-logo"
import { AgentOnboardButton } from "@/components/docs/agent-onboarding"
import { LanguageToggle } from "@/components/docs/language-toggle"
import { useIsMac } from "@/components/docs/site-search"
import { T, useT } from "@/lib/site-locale"

const GITHUB_URL = "https://github.com/taimatsuorg/paneui"

/** The landing page opens directly on the meadow hero. */
export function LandingPage() {
  const t = useT()
  const mac = useIsMac()
  const openSearch = () => window.dispatchEvent(new Event("paneui:open-search"))

  return (
    <div data-slot="home-page" className="relative isolate min-h-dvh w-full overflow-x-clip bg-background text-foreground">
      <header data-slot="home-header" className="absolute inset-x-0 top-0 z-30 px-3 pt-3 sm:px-4">
        <div className="mx-auto flex h-14 w-full max-w-6xl items-center gap-3 px-3 sm:gap-4 sm:px-5">
          <Link
            href="/"
            className="flex items-center gap-2 rounded-control-md px-1 py-1 text-ui-lg font-semibold text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <PaneuiLogo size={20} className="text-foreground" />
            <span>PaneUI</span>
          </Link>
          <div className="ms-auto flex items-center gap-1.5">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={openSearch}
              className="hidden w-40 justify-between px-2.5 font-normal text-muted-foreground md:inline-flex xl:w-52"
            >
              <SearchIcon className="size-3.5 shrink-0" />
              <span className="min-w-0 flex-1 truncate text-start">{t({ en: "Search...", zh: "搜索..." })}</span>
              <Kbd size="sm">{mac ? "⌘K" : "Ctrl+K"}</Kbd>
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              aria-label="Search"
              onClick={openSearch}
              className="text-muted-foreground md:hidden"
            >
              <SearchIcon />
            </Button>
            <Button
              variant="ghost"
              size="icon-sm"
              nativeButton={false}
              render={<a href={GITHUB_URL} target="_blank" rel="noreferrer" />}
              aria-label="GitHub"
              className="hidden text-muted-foreground sm:inline-flex"
            >
              <GithubLogo className="size-4" />
            </Button>
            <ThemeToggle variant="ghost" className="hidden sm:inline-flex" />
            <LanguageToggle />
          </div>
        </div>
      </header>

      <main>
        <MeadowHero
          data-slot="home-hero"
          className="min-h-[max(700px,100svh)]"
          contentClassName="pt-[clamp(180px,24vh,270px)]"
          title={<T en="The Foundation for your Design System" zh="为你的设计系统打下基础" />}
          description={
            <T
              en="Composable, accessible components with thoughtful defaults. Copy the source into your app and make it your own."
              zh="可组合、可访问的组件，自带合理的默认值。源码直接进入你的应用，随你定制和扩展。"
            />
          }
          primaryAction={
            <Button
              size="xl"
              nativeButton={false}
              render={<Link href="/docs" />}
              className="rounded-full bg-black px-6 text-white shadow-none hover:bg-black/85 active:bg-black/80 dark:bg-white dark:text-black dark:hover:bg-white/85 dark:active:bg-white/80"
            >
              <T en="Get Started" zh="开始使用" />
            </Button>
          }
          secondaryAction={<AgentOnboardButton />}
        />
      </main>
    </div>
  )
}
