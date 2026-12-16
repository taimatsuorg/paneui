import { withBase } from "@/shims/navigation-path"

type CachedPage = {
  promise: Promise<FetchedPage | null>
  ts: number
}

type FetchedPage = {
  html: string
  redirected?: string
  mediaType: string
}

const MAX_CACHE = 48
const DEV_TTL_MS = 5000
const NON_HTML_EXT = /\/[^/]+\.[a-z0-9]{1,8}$/i

const pageCache = new Map<string, CachedPage>()
const preloadedModules = new Set<string>()
let parser: DOMParser | undefined
let inited = false

function isSlowConnection() {
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection
  if (!conn) return false
  return Boolean(conn.saveData || (conn.effectiveType && /(?:^|-)2g$/.test(conn.effectiveType)))
}

function cacheKeyOf(href: string): string | null {
  if (typeof window === "undefined") return null
  try {
    const url = new URL(href, window.location.href)
    if (url.origin !== window.location.origin) return null
    if (NON_HTML_EXT.test(url.pathname)) return null
    url.hash = ""
    return url.href
  } catch {
    return null
  }
}

function getFreshEntry(key: string): CachedPage | undefined {
  const entry = pageCache.get(key)
  if (!entry) return undefined
  if (import.meta.env.DEV && Date.now() - entry.ts > DEV_TTL_MS) {
    pageCache.delete(key)
    return undefined
  }
  // Refresh LRU order
  pageCache.delete(key)
  pageCache.set(key, entry)
  return entry
}

function evictIfNeeded() {
  while (pageCache.size > MAX_CACHE) {
    const oldest = pageCache.keys().next().value
    if (oldest) pageCache.delete(oldest)
    else break
  }
}

function preloadIslandScripts(html: string) {
  if (import.meta.env.DEV || typeof document === "undefined") return
  for (const match of html.matchAll(/component-url="([^"]+)"/g)) {
    const url = match[1]
    if (!url || preloadedModules.has(url)) continue
    preloadedModules.add(url)
    const link = document.createElement("link")
    link.rel = "modulepreload"
    link.href = url
    document.head.appendChild(link)
  }
}

function requestPage(key: string, highPriority: boolean, cache?: RequestCache): Promise<FetchedPage | null> {
  const init: RequestInit & { priority?: "high" | "low" } = {
    ...(highPriority ? { priority: "high" } : { priority: "low" }),
    ...(cache ? { cache } : {}),
  }
  return fetch(key, init)
    .then(async (res) => {
      if (!res.ok) return null
      const contentType = res.headers.get("content-type") ?? ""
      const mediaType = contentType.split(";", 1)[0].trim()
      if (mediaType !== "text/html" && mediaType !== "application/xhtml+xml") return null
      const html = await res.text()
      preloadIslandScripts(html)
      return {
        html,
        redirected: res.redirected ? res.url : undefined,
        mediaType,
      }
    })
    .catch(() => null)
}

function fetchPageHtml(key: string, highPriority: boolean): Promise<FetchedPage | null> {
  // Never cache HTML in dev: a transformed source/HMR edit must show on the next navigation.
  if (import.meta.env.DEV) return requestPage(key, highPriority, "no-store")

  const existing = getFreshEntry(key)
  if (existing) return existing.promise

  const promise = requestPage(key, highPriority).then((page) => {
    if (!page) pageCache.delete(key)
    return page
  })

  pageCache.set(key, { promise, ts: Date.now() })
  evictIfNeeded()
  return promise
}

/**
 * Prefetches a same-origin HTML route into the in-memory ClientRouter cache and preloads its
 * React island entry module so clicking swaps with 0ms network delay.
 */
export function prefetchPage(href: string, opts?: { highPriority?: boolean }) {
  if (typeof window === "undefined" || !navigator.onLine) return
  // Dev always fetches live HTML on navigation; warming pages would only create stale snapshots.
  if (import.meta.env.DEV) return
  const highPriority = opts?.highPriority ?? false
  if (!highPriority && isSlowConnection()) return
  const resolved = href.startsWith("/") ? withBase(href) : href
  const key = cacheKeyOf(resolved)
  if (!key) return
  const currentKey = cacheKeyOf(window.location.href)
  if (key === currentKey) return
  void fetchPageHtml(key, highPriority)
}

function preloadNewStylesheets(newDocument: Document) {
  const pending: Promise<unknown>[] = []
  for (const el of newDocument.querySelectorAll("head link[rel=stylesheet]")) {
    const href = el.getAttribute("href")
    if (!href) continue
    if (document.querySelector(`link[rel=stylesheet][href="${href}"]`)) continue
    const link = document.createElement("link")
    link.rel = "preload"
    link.as = "style"
    link.href = href
    pending.push(
      new Promise((resolve) => {
        link.addEventListener("load", resolve, { once: true })
        link.addEventListener("error", resolve, { once: true })
        document.head.appendChild(link)
      })
    )
  }
  return pending
}

function warmPrevNext() {
  if (isSlowConnection()) return
  const links = document.querySelectorAll<HTMLAnchorElement>('a[rel="prev"][href], a[rel="next"][href]')
  for (const a of links) {
    if (a.href) prefetchPage(a.href)
  }
}

/**
 * Installs ClientRouter accelerators once per browsing session:
 * - Serves prefetched/in-flight HTML from memory on `astro:before-preparation`
 * - Preserves `<html>` theme, locale, and package-manager state on `astro:before-swap`
 * - Delegated `pointerover` / `focusin` / `pointerdown` / `touchstart` prefetching for all links
 * - Idle warming of Prev/Next pagination links after each page load
 */
export function initClientNav() {
  if (typeof document === "undefined" || inited) return
  inited = true

  document.addEventListener("astro:before-preparation", (rawEvent) => {
    const ev = rawEvent as Event & {
      to: URL
      formData?: FormData
      newDocument: Document
      signal: AbortSignal
      loader: () => Promise<void>
    }
    if (ev.formData) return
    const key = cacheKeyOf(ev.to.href)
    if (!key) return

    const fallbackLoader = ev.loader
    ev.loader = async () => {
      const response = await fetchPageHtml(key, true)
      if (ev.signal.aborted) return
      if (!response) {
        await fallbackLoader()
        return
      }
      if (response.redirected) {
        const redirectedTo = new URL(response.redirected)
        if (redirectedTo.origin !== ev.to.origin) {
          ev.preventDefault()
          return
        }
        const hash = ev.to.hash
        ev.to = redirectedTo
        ev.to.hash = hash
      }
      parser ??= new DOMParser()
      ev.newDocument = parser.parseFromString(response.html, response.mediaType as DOMParserSupportedType)
      ev.newDocument.querySelectorAll("noscript").forEach((el) => el.remove())
      if (!ev.newDocument.querySelector('[name="astro-view-transitions-enabled"]')) {
        ev.preventDefault()
        return
      }
      const styles = preloadNewStylesheets(ev.newDocument)
      if (styles.length > 0 && !ev.signal.aborted) {
        await Promise.all(styles)
      }
    }
  })

  // Keep dark mode, locale, and package manager intact when Astro swaps <html> attributes.
  document.addEventListener("astro:before-swap", (rawEvent) => {
    const ev = rawEvent as Event & { newDocument: Document }
    const cur = document.documentElement
    const next = ev.newDocument?.documentElement
    if (!next) return
    next.classList.toggle("dark", cur.classList.contains("dark"))
    next.style.colorScheme = cur.style.colorScheme
    if (cur.lang) next.lang = cur.lang
    if (cur.dataset.pm) next.dataset.pm = cur.dataset.pm
  })

  let hoverTimer = 0
  let lastHoveredAnchor: HTMLAnchorElement | null = null

  const anchorFromEvent = (e: Event): HTMLAnchorElement | null => {
    const target = e.target
    if (!(target instanceof Element)) return null
    const a = target.closest("a[href]")
    if (!(a instanceof HTMLAnchorElement)) return null
    if (a.target && a.target !== "_self") return null
    if (a.hasAttribute("download") || a.dataset.astroReload !== undefined) return null
    return a
  }

  document.addEventListener(
    "pointerover",
    (e) => {
      const a = anchorFromEvent(e)
      if (!a || a === lastHoveredAnchor) return
      lastHoveredAnchor = a
      window.clearTimeout(hoverTimer)
      const href = a.href
      hoverTimer = window.setTimeout(() => prefetchPage(href), 20)
    },
    { passive: true }
  )

  document.addEventListener(
    "focusin",
    (e) => {
      const a = anchorFromEvent(e)
      if (a) prefetchPage(a.href)
    },
    { passive: true }
  )

  const onPress = (e: Event) => {
    const a = anchorFromEvent(e)
    if (a) prefetchPage(a.href, { highPriority: true })
  }
  document.addEventListener("pointerdown", onPress, { passive: true })
  document.addEventListener("touchstart", onPress, { passive: true })

  let warmTimer = 0
  document.addEventListener("astro:page-load", () => {
    lastHoveredAnchor = null
    window.clearTimeout(warmTimer)
    warmTimer = window.setTimeout(warmPrevNext, 180)
  })
}
