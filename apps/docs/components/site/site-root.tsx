"use client"

import * as React from "react"
import { PathnameProvider } from "@/shims/navigation"

import { ThemeSync } from "@/components/docs/theme-sync"
import { useSiteLocale } from "@/lib/site-locale"
import { LocaleProvider } from "@paneui/ui/components/locale-provider"
import { ToastProvider } from "@paneui/ui/components/toast"
import { TooltipProvider } from "@paneui/ui/components/tooltip"

export type SiteProps = { pathname: string }

/**
 * Lightweight provider root for each page content island. The outer docs shell and persistent
 * sidebar live in Base.astro (`<DocsChrome transition:persist="docs-chrome" />`) so navigations
 * swap only `<main>` without remounting the sidebar or re-serializing nav groups into HTML.
 */
export function SiteRoot({ pathname, children }: SiteProps & { children: React.ReactNode }) {
  const locale = useSiteLocale()
  React.useEffect(() => {
    document.documentElement.lang = locale === "zh" ? "zh-CN" : "en"
  }, [locale])

  return (
    <PathnameProvider pathname={pathname}>
      <LocaleProvider locale={locale}>
        <ToastProvider>
          <TooltipProvider>
            <ThemeSync />
            {children}
          </TooltipProvider>
        </ToastProvider>
      </LocaleProvider>
    </PathnameProvider>
  )
}
