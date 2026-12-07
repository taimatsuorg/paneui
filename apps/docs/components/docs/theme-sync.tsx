"use client"

import * as React from "react"

import { THEME_KEY } from "./theme-script"

/** Mirrors THEME_CHANGE_EVENT in the theme toggle (fired once a light/dark switch is done). */
const THEME_CHANGE_EVENT = "theme-change"

/** Theme state carried on <html>: the `dark` class and `color-scheme`. */
export type RootTheme = {
  dark: boolean
}

export const readRootTheme = (root: HTMLElement): RootTheme => ({
  dark: root.classList.contains("dark"),
})

/**
 * Apply theme state to a document's <html> with transitions muted for the swap,
 * so an embedded or background page snaps to the new colours instead of easing.
 */
export function applyRootTheme(doc: Document, { dark }: RootTheme) {
  const root = doc.documentElement
  if (root.classList.contains("dark") === dark) return
  const mute = doc.createElement("style")
  mute.textContent = "*,*::before,*::after{transition:none!important}"
  doc.head.appendChild(mute)
  root.classList.toggle("dark", dark)
  root.style.colorScheme = dark ? "dark" : "light"
  const win = doc.defaultView
  if (!win) return mute.remove()
  win.setTimeout(() => mute.remove(), 700)
}

/** Theme state as stored in localStorage (what the pre-paint script reads). */
function readStoredTheme(): RootTheme {
  let mode: string | null = null
  try {
    mode = localStorage.getItem(THEME_KEY)
  } catch {
    // storage can be unavailable (private mode, sandboxed iframes)
  }
  const m = mode ?? "system"
  return { dark: m === "dark" || (m === "system" && matchMedia("(prefers-color-scheme: dark)").matches) }
}

/**
 * Keeps a chrome-less page (the /templates/* routes) in step with theme changes made elsewhere:
 * another tab, or the docs page embedding it, via `storage` events, plus OS theme flips while in "system" mode.
 */
export function ThemeSync() {
  React.useEffect(() => {
    const sync = () => applyRootTheme(document, readStoredTheme())
    const onStorage = (e: StorageEvent) => {
      if (e.key === null || e.key === THEME_KEY) sync()
    }
    const mq = matchMedia("(prefers-color-scheme: dark)")
    window.addEventListener("storage", onStorage)
    mq.addEventListener("change", sync)
    return () => {
      window.removeEventListener("storage", onStorage)
      mq.removeEventListener("change", sync)
    }
  }, [])
  return null
}

/**
 * Keeps a same-origin preview iframe in the docs page's theme: copies the `dark` class from this
 * page's <html> into the frame whenever it changes, and once more on every load.
 */
export function useFrameThemeSync(frameRef: React.RefObject<HTMLIFrameElement | null>, enabled = true) {
  const sync = React.useCallback(() => {
    try {
      const doc = frameRef.current?.contentDocument
      if (!doc?.documentElement || !doc.head || doc.URL === "about:blank") return
      applyRootTheme(doc, readRootTheme(document.documentElement))
    } catch {
      // cross-origin frame: it follows via storage events instead (ThemeSync)
    }
  }, [frameRef])

  React.useEffect(() => {
    if (!enabled) return
    sync()
    const mo = new MutationObserver(sync)
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })
    const events = [THEME_CHANGE_EVENT, "storage"]
    for (const e of events) window.addEventListener(e, sync)
    return () => {
      mo.disconnect()
      for (const e of events) window.removeEventListener(e, sync)
    }
  }, [enabled, sync])

  return sync
}
