"use client"

import * as React from "react"
import { navigate, transitionEnabledOnThisPage } from "astro:transitions/client"

import { prefetchPage } from "@/lib/client-nav"

import { stripBase, withBase } from "./navigation-path"

/*
 * Lightweight navigation hooks for the Astro site. Each page island is wrapped in
 * <PathnameProvider> with the path Astro rendered, so usePathname() is identical on the
 * server and in the browser. Paths are returned without the base path or trailing slash.
 */

const PathnameContext = React.createContext<string | null>(null)

export function PathnameProvider({ pathname, children }: { pathname: string; children: React.ReactNode }) {
  return <PathnameContext.Provider value={stripBase(pathname)}>{children}</PathnameContext.Provider>
}

function subscribeLocation(cb: () => void) {
  window.addEventListener("popstate", cb)
  document.addEventListener("astro:after-swap", cb)
  return () => {
    window.removeEventListener("popstate", cb)
    document.removeEventListener("astro:after-swap", cb)
  }
}

export function usePathname(): string {
  const ctx = React.useContext(PathnameContext)
  const live = React.useSyncExternalStore(
    subscribeLocation,
    () => stripBase(window.location.pathname),
    () => ctx ?? "/"
  )
  return ctx ?? live
}

export function useSearchParams(): URLSearchParams {
  const search = React.useSyncExternalStore(
    subscribeLocation,
    () => window.location.search,
    () => ""
  )
  return React.useMemo(() => new URLSearchParams(search), [search])
}

type NavigateOptions = { scroll?: boolean }

function go(href: string, history: "push" | "replace") {
  const target = withBase(href)
  if (typeof window === "undefined") return
  if (transitionEnabledOnThisPage()) {
    void navigate(target, { history })
  } else if (history === "replace") {
    window.location.replace(target)
  } else {
    window.location.assign(target)
  }
}

export function useRouter() {
  return React.useMemo(
    () => ({
      push: (href: string, ...[]: [NavigateOptions?]) => go(href, "push"),
      replace: (href: string, ...[]: [NavigateOptions?]) => go(href, "replace"),
      back: () => window.history.back(),
      forward: () => window.history.forward(),
      refresh: () => window.location.reload(),
      prefetch: (href: string) => prefetchPage(href),
    }),
    []
  )
}
