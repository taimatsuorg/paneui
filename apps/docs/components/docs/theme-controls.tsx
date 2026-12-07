"use client"

import { useT } from "@/lib/site-locale"
import { siteCopy } from "@/lib/site-copy"

import * as React from "react"

import { MonitorIcon, MoonIcon, SunIcon } from "kubai-icons-react/line"
import { cn } from "@paneui/ui/lib/utils"
import { SegmentedControl, SegmentedControlItem } from "@paneui/ui/components/segmented-control"
import { THEME_CHANGE_EVENT, useThemeToggle, type ThemeChangeDetail } from "@paneui/ui/components/theme-toggle"

import { THEME_KEY } from "./theme-script"

type Mode = "light" | "dark" | "system"
const isMode = (v: unknown): v is Mode => v === "light" || v === "dark" || v === "system"
const systemDark = () => matchMedia("(prefers-color-scheme: dark)").matches

function store(mode: Mode) {
  try {
    localStorage.setItem(THEME_KEY, mode)
  } catch {
    // storage can be unavailable (private mode, sandboxed iframes)
  }
}

/** Instant swap (no reveal) for changes the user did not click: OS theme flips, other tabs. */
function applyInstant(dark: boolean) {
  const root = document.documentElement
  if (root.classList.contains("dark") === dark) return
  const mute = document.createElement("style")
  mute.textContent = "*,*::before,*::after{transition:none!important}"
  document.head.appendChild(mute)
  root.classList.toggle("dark", dark)
  root.style.colorScheme = dark ? "dark" : "light"
  void window.getComputedStyle(root).opacity
  requestAnimationFrame(() => requestAnimationFrame(() => mute.remove()))
}

const MODE_OPTIONS: { mode: Mode; label: string; icon: typeof SunIcon }[] = [
  { mode: "light", label: "Light", icon: SunIcon },
  { mode: "dark", label: "Dark", icon: MoonIcon },
  { mode: "system", label: "System", icon: MonitorIcon },
]

/**
 * Three-way Light / Dark / System segmented control synchronized with localStorage["theme"],
 * pre-paint script, storage events across tabs, and OS prefers-color-scheme updates.
 */
export function ThemeSegmentedControl({ className }: { className?: string }) {
  const t = useT()
  const label = (text: string) => t(siteCopy(text))
  const [mode, setMode] = React.useState<Mode>("system")
  const controlRef = React.useRef<HTMLDivElement>(null)
  const pendingSystem = React.useRef(false)

  const { setTheme } = useThemeToggle({
    storageKey: THEME_KEY,
    onThemeChange: () => {
      if (!pendingSystem.current) return
      pendingSystem.current = false
      store("system")
      setMode("system")
    },
  })

  React.useEffect(() => {
    try {
      const stored = localStorage.getItem(THEME_KEY)
      setMode(isMode(stored) ? stored : "system")
    } catch {
      setMode("system")
    }
    const onThemeChange = (e: Event) => {
      const detail = (e as CustomEvent<ThemeChangeDetail>).detail
      if (detail?.storageKey && detail.storageKey !== THEME_KEY) return
      if (isMode(detail?.mode)) setMode(detail.mode)
      else if (isMode(detail?.theme)) setMode(detail.theme)
    }
    const onStorage = (e: StorageEvent) => {
      if (e.key !== THEME_KEY) return
      const m = isMode(e.newValue) ? e.newValue : "system"
      setMode(m)
      applyInstant(m === "dark" || (m === "system" && systemDark()))
    }
    window.addEventListener(THEME_CHANGE_EVENT, onThemeChange)
    window.addEventListener("storage", onStorage)
    return () => {
      window.removeEventListener(THEME_CHANGE_EVENT, onThemeChange)
      window.removeEventListener("storage", onStorage)
    }
  }, [])

  React.useEffect(() => {
    if (mode !== "system") return
    const mq = matchMedia("(prefers-color-scheme: dark)")
    const onChange = () => applyInstant(mq.matches)
    mq.addEventListener("change", onChange)
    return () => mq.removeEventListener("change", onChange)
  }, [mode])

  const choose = (next: Mode) => {
    const rect = controlRef.current?.getBoundingClientRect()
    const origin = rect ? { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 } : undefined
    const dark = next === "dark" || (next === "system" && systemDark())
    const current = document.documentElement.classList.contains("dark")
    pendingSystem.current = false
    if (dark === current) {
      store(next)
      setMode(next)
      return
    }
    if (next === "system") pendingSystem.current = true
    else setMode(next)
    setTheme(dark ? "dark" : "light", { origin })
  }

  return (
    <div ref={controlRef} className={cn("inline-flex", className)}>
      <SegmentedControl
        size="sm"
        value={mode}
        onValueChange={(v) => isMode(v) && choose(v)}
        aria-label={label("Theme")}
      >
        {MODE_OPTIONS.map(({ mode: m, label: optionLabel, icon: Icon }) => {
          const text = label(optionLabel)
          return (
            <SegmentedControlItem key={m} value={m} aria-label={text} title={text}>
              <Icon />
            </SegmentedControlItem>
          )
        })}
      </SegmentedControl>
    </div>
  )
}
