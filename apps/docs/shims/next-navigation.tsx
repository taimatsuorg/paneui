"use client"

import * as React from "react"
import { navigate, transitionEnabledOnThisPage } from "astro:transitions/client"

import { prefetchPage } from "@/lib/client-nav"

/*
 * Minimal next/navigation for the Astro site. Each page island is wrapped in <PathnameProvider>
 * with the path Astro rendered, so usePathname() is identical on the server and in the browser.
 * Paths are returned without the base path and without the trailing slash (like Next).
 */

const BASE = (import.meta.env.BASE_URL ?? "/").replace(/\/+$/, "")

export function stripBase(pathname: string) {
  let p = pathname
  if (BASE && (p === BASE || p.startsWith(`${BASE}/`))) p = p.slice(BASE.length) || "/"
  if (p.length > 1) p = p.replace(/\/+$/, "")
  return p || "/"
}

function ensureTrailingSlash(href: string) {
  const match = /^([^?#]*)(.*)$/.exec(href)
  if (!match) return href
  const [, pathname, suffix] = match
  if (!pathname || pathname.endsWith("/") || /\/[^/]+\.[^/]+$/.test(pathname)) return href
  return `${pathname}/${suffix}`
}

/** Adds the base path and trailing slash to a root-relative href (`/docs/x` → `/base/docs/x/`). */
export function withBase(href: string) {
  if (!href.startsWith("/") || href.startsWith("//")) return href
  const normalized = ensureTrailingSlash(href)
  if (!BASE) return normalized
  if (normalized === BASE || normalized.startsWith(`${BASE}/`)) return normalized
  return `${BASE}${normalized}`
}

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

export function useParams<T extends Record<string, string>>(): T {
  return {} as T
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

export function notFound(): never {
  throw new Error("NEXT_NOT_FOUND")
}

export function redirect(href: string): never {
  if (typeof window !== "undefined") go(href, "replace")
  throw new Error(`NEXT_REDIRECT ${href}`)
}
