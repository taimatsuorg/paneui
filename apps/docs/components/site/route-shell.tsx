"use client"

import type * as React from "react"

import { ThemeSync } from "@/components/docs/theme-sync"

/**
 * Legacy wrapper kept for compatibility; layout chrome is now rendered in `src/layouts/Base.astro`
 * via persistent `<DocsChrome transition:persist="docs-chrome" />`.
 */
export function RouteShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ThemeSync />
      {children}
    </>
  )
}
