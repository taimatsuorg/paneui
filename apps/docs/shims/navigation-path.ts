/*
 * Pure base-path helpers shared by the site shell, router helpers and plain
 * scripts. Kept out of `navigation.tsx`: the Base.astro script imports these
 * before React's Fast Refresh preamble runs.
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
