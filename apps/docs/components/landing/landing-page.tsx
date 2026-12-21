"use client"

import * as React from "react"
import Link from "@/shims/link"

import { ArrowRightIcon, CheckIcon, ChevronRightIcon, FileCode2Icon, FolderIcon, SearchIcon, SparklesIcon } from "lucide-react"
import { GithubLogo, PaneuiLogo } from "@/components/brand/paneui-logo"
import { InstallCommand } from "@/components/docs/install-command"
import { LanguageToggle } from "@/components/docs/language-toggle"
import { ThemeSegmentedControl } from "@/components/docs/theme-controls"
import { REGISTRY_NAME } from "@/lib/site-constants"
import { T } from "@/lib/site-locale"
import { Button } from "@paneui/ui/components/button"

const GITHUB_URL = "https://github.com/taimatsuorg/paneui"

function BentoCard({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-full flex-col gap-3 overflow-hidden rounded-3xl bg-card p-5 shadow-border">
      {children}
    </div>
  )
}

function ControlsTile() {
  return (
    <BentoCard>
      <div className="flex items-center justify-between">
        <span className="text-ui-xs font-medium text-muted-foreground">Controls</span>
        <span className="inline-flex h-5 w-9 items-center rounded-full bg-primary p-0.5 shadow-well">
          <span className="ms-auto size-4 rounded-full bg-primary-foreground shadow-raised" />
        </span>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <span className="inline-flex h-7 items-center rounded-control-md bg-primary px-3 text-ui-xs font-medium text-primary-foreground">
          Deploy
        </span>
        <span className="inline-flex h-7 items-center rounded-control-md bg-card px-3 text-ui-xs font-medium text-foreground shadow-raised">
          Preview
        </span>
        <span className="inline-flex h-7 items-center rounded-control-md bg-fill-hover px-2.5 text-ui-xs font-medium text-muted-foreground">
          Cancel
        </span>
      </div>
      <div className="inline-flex items-center gap-1 rounded-control bg-surface-sunken p-0.5">
        <span className="flex-1 rounded-control-md bg-card px-2.5 py-1 text-center text-ui-xs font-medium text-foreground shadow-raised">
          Day
        </span>
        <span className="flex-1 px-2.5 py-1 text-center text-ui-xs text-muted-foreground">Week</span>
        <span className="flex-1 px-2.5 py-1 text-center text-ui-xs text-muted-foreground">Month</span>
      </div>
    </BentoCard>
  )
}

function StatTile() {
  return (
    <BentoCard>
      <div className="flex items-center justify-between gap-2">
        <span className="text-ui-xs text-muted-foreground">Active sessions</span>
        <span className="rounded-control-sm bg-success-subtle px-1.5 py-0.5 text-ui-2xs font-medium text-success-text tabular-nums">
          +14.2%
        </span>
      </div>
      <div className="font-heading text-2xl font-semibold tracking-tight text-foreground tabular-nums">
        48,290
      </div>
      <div className="flex h-10 items-end gap-1.5 pt-1">
        {[38, 52, 46, 68, 60, 84, 76, 94].map((h, i) => (
          <span
            key={i}
            className="flex-1 rounded-xs bg-chart-1/80"
            style={{ height: `${h}%` }}
          />
        ))}
      </div>
    </BentoCard>
  )
}

function CommandTile() {
  return (
    <BentoCard>
      <div className="flex items-center gap-2 rounded-control bg-surface-recessed px-2.5 py-1.5 text-ui-xs text-muted-foreground shadow-border">
        <SearchIcon className="size-3.5 shrink-0" />
        <span>Jump to component…</span>
        <span className="ms-auto rounded-xs bg-card px-1.5 py-0.5 font-mono text-ui-2xs shadow-chip">⌘K</span>
      </div>
      <div className="flex flex-col gap-1">
        <div className="flex items-center justify-between rounded-control-md bg-fill-active px-2.5 py-1.5 text-ui-xs font-medium text-foreground">
          <span>App Shell</span>
          <span className="text-ui-2xs text-muted-foreground">Layout</span>
        </div>
        <div className="flex items-center justify-between px-2.5 py-1.5 text-ui-xs text-muted-foreground">
          <span>Data Table</span>
          <span className="text-ui-2xs text-fg-tertiary">Data</span>
        </div>
        <div className="flex items-center justify-between px-2.5 py-1.5 text-ui-xs text-muted-foreground">
          <span>Trend Chart</span>
          <span className="text-ui-2xs text-fg-tertiary">Charts</span>
        </div>
      </div>
    </BentoCard>
  )
}

function ChartBarsTile() {
  return (
    <BentoCard>
      <div className="flex items-center justify-between">
        <span className="text-ui-xs font-medium text-foreground">Throughput</span>
        <span className="font-mono text-ui-2xs text-muted-foreground tabular-nums">99.98%</span>
      </div>
      <div className="flex h-24 items-end gap-2 rounded-2xl bg-surface-recessed px-4 py-3 shadow-border">
        <span className="h-10 flex-1 rounded-sm bg-chart-1/85" />
        <span className="h-14 flex-1 rounded-sm bg-chart-2/85" />
        <span className="h-12 flex-1 rounded-sm bg-chart-3/85" />
        <span className="h-18 flex-1 rounded-sm bg-chart-1" />
        <span className="h-15 flex-1 rounded-sm bg-chart-2" />
        <span className="h-11 flex-1 rounded-sm bg-chart-4/85" />
      </div>
    </BentoCard>
  )
}

function AgentTurnTile() {
  return (
    <BentoCard>
      <div className="flex items-center gap-2 text-ui-xs">
        <span className="grid size-5 place-items-center rounded-full bg-primary text-primary-foreground">
          <SparklesIcon className="size-3" />
        </span>
        <span className="font-medium text-foreground">Worked for 14s</span>
        <span className="ms-auto font-mono text-ui-2xs text-success-text tabular-nums">+42</span>
        <span className="font-mono text-ui-2xs text-destructive-text tabular-nums">-9</span>
      </div>
      <div className="flex flex-col gap-1.5 rounded-2xl bg-surface-recessed p-3 shadow-border">
        <div className="flex items-center gap-2 text-ui-xs text-muted-foreground">
          <CheckIcon className="size-3.5 text-success-text" />
          <span className="truncate font-mono text-ui-2xs text-foreground">app-shell.tsx</span>
        </div>
        <div className="flex items-center gap-2 text-ui-xs text-muted-foreground">
          <CheckIcon className="size-3.5 text-success-text" />
          <span className="truncate font-mono text-ui-2xs text-foreground">docs-nav.tsx</span>
        </div>
      </div>
    </BentoCard>
  )
}

function ShellPreviewTile() {
  return (
    <BentoCard>
      <div className="flex h-28 gap-2 rounded-2xl bg-shell p-2.5 shadow-border">
        <div className="flex w-14 shrink-0 flex-col gap-1.5">
          <span className="h-2.5 w-10 rounded-full bg-foreground/25" />
          <span className="h-4 w-full rounded-sm bg-card shadow-raised" />
          <span className="h-1.5 w-11 rounded-full bg-foreground/15" />
          <span className="h-1.5 w-9 rounded-full bg-foreground/10" />
        </div>
        <div className="flex flex-1 flex-col gap-2 rounded-xl bg-background p-3 shadow-border">
          <span className="h-2.5 w-20 rounded-full bg-foreground/20" />
          <span className="h-1.5 w-full rounded-full bg-foreground/10" />
          <span className="h-1.5 w-3/4 rounded-full bg-foreground/10" />
          <div className="mt-auto flex gap-1.5">
            <span className="h-4 w-12 rounded-sm bg-primary/85" />
            <span className="h-4 w-10 rounded-sm bg-fill-hover" />
          </div>
        </div>
      </div>
    </BentoCard>
  )
}

function SettingsTile() {
  return (
    <BentoCard>
      <span className="text-ui-xs font-medium text-foreground">Workspace settings</span>
      <div className="flex flex-col divide-y divide-border">
        {[
          { label: "Dark mode sync", on: true },
          { label: "Keyboard shortcuts", on: true },
          { label: "Reduced motion", on: false },
        ].map((row) => (
          <div key={row.label} className="flex items-center justify-between py-2 first:pt-0 last:pb-0">
            <span className="text-ui-xs text-muted-foreground">{row.label}</span>
            <span
              className={`inline-flex h-4 w-7 items-center rounded-full p-0.5 ${
                row.on ? "bg-primary" : "bg-surface-sunken shadow-well"
              }`}
            >
              <span
                className={`size-3 rounded-full shadow-raised ${
                  row.on ? "ms-auto bg-primary-foreground" : "bg-card"
                }`}
              />
            </span>
          </div>
        ))}
      </div>
    </BentoCard>
  )
}

function BarListTile() {
  return (
    <BentoCard>
      <span className="text-ui-xs font-medium text-foreground">Top routes</span>
      <div className="flex flex-col gap-2">
        {[
          { name: "/docs/app-shell", pct: "86%", val: "12.4k" },
          { name: "/docs/data-table", pct: "64%", val: "8.9k" },
          { name: "/docs/trend-chart", pct: "48%", val: "6.2k" },
        ].map((row) => (
          <div key={row.name} className="flex flex-col gap-1">
            <div className="flex items-center justify-between text-ui-2xs">
              <span className="font-mono text-foreground">{row.name}</span>
              <span className="text-muted-foreground tabular-nums">{row.val}</span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-sunken">
              <div className="h-full rounded-full bg-chart-2" style={{ width: row.pct }} />
            </div>
          </div>
        ))}
      </div>
    </BentoCard>
  )
}

function FileTreeTile() {
  return (
    <BentoCard>
      <span className="text-ui-xs font-medium text-foreground">Explorer</span>
      <div className="flex flex-col gap-1.5 text-ui-xs text-muted-foreground">
        <div className="flex items-center gap-1.5 text-foreground">
          <ChevronRightIcon className="size-3 rotate-90" />
          <FolderIcon className="size-3.5" />
          <span className="font-medium">components</span>
        </div>
        <div className="flex items-center gap-1.5 ps-5">
          <FileCode2Icon className="size-3.5 text-info-text" />
          <span className="font-mono text-ui-2xs">app-shell.tsx</span>
        </div>
        <div className="flex items-center gap-1.5 ps-5">
          <FileCode2Icon className="size-3.5 text-info-text" />
          <span className="font-mono text-ui-2xs">command.tsx</span>
        </div>
        <div className="flex items-center gap-1.5 ps-5">
          <FileCode2Icon className="size-3.5 text-success-text" />
          <span className="font-mono text-ui-2xs">globals.css</span>
        </div>
      </div>
    </BentoCard>
  )
}

function CodeTile() {
  return (
    <BentoCard>
      <div className="flex items-center justify-between">
        <span className="font-mono text-ui-2xs text-muted-foreground">globals.css</span>
        <span className="rounded-xs bg-fill-hover px-1.5 py-0.5 font-mono text-ui-2xs text-muted-foreground">CSS</span>
      </div>
      <div className="flex flex-col gap-1 rounded-xl bg-code p-3 font-mono text-ui-2xs text-muted-foreground shadow-border">
        <span>:root &#123;</span>
        <span className="ps-3 text-foreground">--radius: 0.5rem;</span>
        <span className="ps-3 text-info-text">--ring: oklch(63.5% 0.2 254);</span>
        <span>&#125;</span>
      </div>
    </BentoCard>
  )
}

function UsageTile() {
  return (
    <BentoCard>
      <div className="flex items-center justify-between text-ui-xs">
        <span className="font-medium text-foreground">Token budget</span>
        <span className="text-muted-foreground tabular-nums">72 / 100k</span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-surface-sunken">
        <div className="h-full w-[72%] rounded-full bg-primary" />
      </div>
      <div className="flex flex-wrap gap-1.5">
        <span className="rounded-control-sm bg-tag-blue-bg px-2 py-0.5 text-ui-2xs font-medium text-tag-blue-text">
          Components
        </span>
        <span className="rounded-control-sm bg-tag-green-bg px-2 py-0.5 text-ui-2xs font-medium text-tag-green-text">
          Blocks
        </span>
        <span className="rounded-control-sm bg-tag-purple-bg px-2 py-0.5 text-ui-2xs font-medium text-tag-purple-text">
          Charts
        </span>
      </div>
    </BentoCard>
  )
}

function StatusTile() {
  return (
    <BentoCard>
      <div className="flex items-center gap-2 rounded-xl bg-success-subtle px-3 py-2 text-ui-xs text-success-text">
        <span className="size-2 rounded-full bg-success" />
        <span className="font-medium">All checks passing</span>
      </div>
      <div className="flex items-center gap-2 rounded-xl bg-info-subtle px-3 py-2 text-ui-xs text-info-text">
        <span className="size-2 rounded-full bg-info" />
        <span className="font-medium">Registry synced</span>
      </div>
      <div className="flex items-center gap-2 rounded-xl bg-warning-subtle px-3 py-2 text-ui-xs text-warning-text">
        <span className="size-2 rounded-full bg-warning" />
        <span className="font-medium">2 pending reviews</span>
      </div>
    </BentoCard>
  )
}

const BENTO_TILES: readonly React.ComponentType[] = [
  ControlsTile,
  StatTile,
  CommandTile,
  ChartBarsTile,
  AgentTurnTile,
  ShellPreviewTile,
  SettingsTile,
  BarListTile,
  FileTreeTile,
  CodeTile,
  UsageTile,
  StatusTile,
]

/** Deterministic first paint; cards pick a new random tile after mount. */
const BENTO_ORDER = [
  0, 4, 8, 3, 5, 9, 1, 6, 2, 10, 7, 11,
  4, 1, 9, 5, 8, 3, 6, 10, 0, 7, 2, 11,
] as const

type FlipPhase = "idle" | "out" | "in"

function FlipTile({ initial, position }: { initial: number; position: number }) {
  const [tile, setTile] = React.useState(initial)
  const [phase, setPhase] = React.useState<FlipPhase>("idle")

  React.useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    let timers: number[] = []
    let cancelled = false
    const clear = () => {
      for (const timer of timers) window.clearTimeout(timer)
      timers = []
    }
    const schedule = (delay: number) => {
      if (query.matches) return
      timers.push(
        window.setTimeout(() => {
          if (cancelled || query.matches) return
          setPhase("out")
          timers.push(
            window.setTimeout(() => {
              if (cancelled) return
              setTile((previous) => {
                let next = Math.floor(Math.random() * BENTO_TILES.length)
                if (next === previous) next = (next + 1) % BENTO_TILES.length
                return next
              })
              setPhase("in")
              timers.push(
                window.setTimeout(() => {
                  if (cancelled) return
                  setPhase("idle")
                  schedule(2600 + Math.random() * 4600)
                }, 240)
              )
            }, 220)
          )
        }, delay)
      )
    }
    schedule(1100 + (position % 8) * 420 + Math.random() * 700)
    const onChange = () => {
      clear()
      setPhase("idle")
      if (!query.matches) schedule(900 + Math.random() * 900)
    }
    query.addEventListener("change", onChange)
    return () => {
      cancelled = true
      clear()
      query.removeEventListener("change", onChange)
    }
  }, [position])

  const Tile = BENTO_TILES[tile]!
  return (
    <div data-bento-tile="" className="h-44" style={{ perspective: "1200px" }}>
      <div data-bento-flip={phase === "idle" ? undefined : phase} className="h-full will-change-transform">
        <Tile />
      </div>
    </div>
  )
}

function FlippingBentoBackdrop() {
  return (
    <div
      aria-hidden="true"
      data-slot="home-bento-backdrop"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      <div
        data-bento-grid=""
        className="grid h-full w-full grid-cols-2 content-start gap-3 px-3 pt-3 opacity-70 sm:grid-cols-3 lg:grid-cols-4 dark:opacity-55"
      >
        {BENTO_ORDER.map((tile, position) => (
          <FlipTile key={position} initial={tile} position={position} />
        ))}
      </div>

      {/* Soft edge & center radial veil so the hero sits on the same surface as the backdrop */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse min(680px, 92vw) min(460px, 70vh) at 50% 50%, var(--shell) 0%, var(--shell) 28%, color-mix(in oklch, var(--shell) 88%, transparent) 50%, color-mix(in oklch, var(--shell) 30%, transparent) 82%, transparent 100%)",
        }}
      />
      <div
        className="absolute inset-x-0 top-0 h-28"
        style={{ background: "linear-gradient(to bottom, var(--shell), transparent)" }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-28"
        style={{ background: "linear-gradient(to top, var(--shell), transparent)" }}
      />
    </div>
  )
}

/**
 * Full-viewport landing view with a randomly flipping Bento backdrop and hero content on the same surface.
 */
export function LandingPage() {
  return (
    <div className="relative flex min-h-dvh w-full items-center justify-center overflow-hidden bg-shell px-4 py-12">
      <FlippingBentoBackdrop />

      <section className="relative z-10 flex w-full max-w-xl flex-col items-center gap-6 p-8 text-center sm:p-11">
        <div data-slot="home-hero-controls" className="flex items-center justify-center gap-1.5">
          <ThemeSegmentedControl />
          <LanguageToggle />
        </div>

        <div className="flex items-center justify-center gap-3.5">
          <PaneuiLogo size={48} className="text-foreground" />
          <h1 className="font-heading text-5xl font-semibold tracking-tight text-balance text-foreground sm:text-6xl">
            PaneUI
          </h1>
        </div>

        <p className="max-w-md text-sm text-pretty text-muted-foreground sm:text-base">
          <T en="Desktop-density React components you own." zh="面向桌面密度的开源 React 组件库。" />
        </p>

        <InstallCommand
          args={`add @${REGISTRY_NAME}/theme @${REGISTRY_NAME}/button`}
          className="w-full max-w-lg text-start"
        />

        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <Button size="lg" nativeButton={false} render={<Link href="/docs" />}>
            <T en="Get started" zh="开始使用" />
            <ArrowRightIcon data-icon="inline-end" className="rtl:-scale-x-100" />
          </Button>
          <Button
            variant="outline"
            size="icon-lg"
            nativeButton={false}
            render={<a href={GITHUB_URL} target="_blank" rel="noreferrer" />}
            aria-label="GitHub"
          >
            <GithubLogo className="size-4" />
          </Button>
        </div>
      </section>
    </div>
  )
}
