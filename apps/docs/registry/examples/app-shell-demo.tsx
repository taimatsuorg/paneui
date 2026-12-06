"use client"

import * as React from "react"

import {
  BlocksIcon,
  ZapIcon,
  CloudIcon,
  PlusIcon,
  RotateCwIcon,
  ServerIcon,
  SettingsIcon,
  SparklesIcon,
  SquareTerminalIcon,
  TrashIcon,
} from "kubai-icons-react/line"
import { cn } from "@paneui/ui/lib/utils"
import {
  AppShell,
  AppShellHeader,
  AppShellMain,
  AppShellSidebar,
  AppShellSidebarContent,
  AppShellSidebarFooter,
  AppShellSidebarGroup,
  AppShellSidebarGroupLabel,
  AppShellSidebarHeader,
  AppShellSidebarItem,
  AppShellSidebarMenu,
  AppShellSidebarSearch,
  AppShellSidebarTile,
  AppShellSidebarTiles,
  AppShellTrigger,
  AppShellWindowControls,
} from "@paneui/ui/components/app-shell"

const TILES = [
  { id: "northwind", name: "northwind-studio", mark: "N", tone: "bg-tag-gray-bg text-tag-gray-text", icon: null, status: "success" as const },
  { id: "auth", name: "auth-service", mark: null, tone: "bg-tag-blue-bg text-tag-blue-text", icon: <CloudIcon />, status: "success" as const },
  { id: "playground", name: "playground", mark: null, tone: "bg-tag-purple-bg text-tag-purple-text", icon: <ZapIcon />, status: undefined },
]

const SERVICES = [
  { id: "web", name: "web", command: "pnpm dev" },
  { id: "emails", name: "emails", command: "pnpm email" },
]

const LOG_LINES = [
  "10:56:02  web     GET / 200 in 41ms",
  "10:56:02  web     GET /pricing 200 in 63ms",
  "10:56:04  emails  Rendered welcome.tsx in 12ms",
  "10:56:09  web     Compiled /pricing in 312ms",
  "10:56:10  web     GET /api/plans 200 in 18ms",
  "10:56:15  emails  Preview ready on :3001",
  "10:56:31  web     GET /checkout 200 in 522ms",
  "10:56:44  web     GET /api/session 200 in 9ms",
]

const UPTIME_BARS = [24, 30, 36, 44, 52, 68, 88]
const CPU_BARS = [18, 28, 22, 34, 42, 30, 56]

export default function AppShellDemo() {
  const [query, setQuery] = React.useState("")
  const [activeId, setActiveId] = React.useState("northwind")
  const activeTile = TILES.find((t) => t.id === activeId) ?? TILES[0]
  const q = query.trim().toLowerCase()

  return (
    <div className="w-full max-w-3xl">
      <AppShell variant="window" layout="floating" className="h-120 w-full">
        <AppShellHeader
          leading={
            <>
              <AppShellWindowControls tone="color" />
              <AppShellTrigger />
            </>
          }
        >
          <span className="flex min-w-0 items-center gap-2">
            <span className={cn("grid size-6 shrink-0 place-items-center rounded-md text-ui-xs font-semibold icon-bold [&_svg]:size-3.5", activeTile.tone)}>
              {activeTile.icon ?? activeTile.mark}
            </span>
            <span className="truncate text-ui font-semibold">{activeTile.name}</span>
          </span>
        </AppShellHeader>

        <AppShellSidebar collapsible="icon">
          <AppShellSidebarHeader>
            <AppShellSidebarSearch value={query} onValueChange={setQuery} shortcut="⌥⌘F" />
          </AppShellSidebarHeader>

          <AppShellSidebarContent>
            <AppShellSidebarGroup>
              <AppShellSidebarMenu>
                <AppShellSidebarItem
                  icon={<SparklesIcon />}
                  label="Agents"
                  meta="3 live"
                  statusDot="success"
                  active={activeId === "agents"}
                  onClick={() => setActiveId("agents")}
                />
                <AppShellSidebarItem
                  icon={<TrashIcon />}
                  label="Clean up"
                  meta="16.6 GB"
                  active={activeId === "cleanup"}
                  onClick={() => setActiveId("cleanup")}
                />
              </AppShellSidebarMenu>
            </AppShellSidebarGroup>

            <AppShellSidebarTiles columns={3} aria-label="Pinned workspaces">
              {TILES.map((tile) => (
                <AppShellSidebarTile
                  key={tile.id}
                  label={tile.name}
                  icon={
                    <span className={cn("grid size-5 place-items-center rounded-xs text-ui-2xs font-semibold icon-bold [&_svg]:size-3.5", tile.tone)}>
                      {tile.icon ?? tile.mark}
                    </span>
                  }
                  status={tile.status}
                  active={activeId === tile.id}
                  onClick={() => setActiveId(tile.id)}
                />
              ))}
            </AppShellSidebarTiles>

            <AppShellSidebarGroup>
              <AppShellSidebarGroupLabel
                action={
                  <button
                    type="button"
                    aria-label="New workspace"
                    className="relative grid size-6 cursor-pointer place-items-center rounded-sm text-muted-foreground outline-none after:absolute after:-inset-1 hover:bg-fill-hover hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring pointer-coarse:after:-inset-2.5"
                  >
                    <PlusIcon className="size-3.5" />
                  </button>
                }
              >
                Workspaces
              </AppShellSidebarGroupLabel>
              <AppShellSidebarMenu>
                {[
                  { id: "northwind", label: "northwind-studio", icon: <span className="text-ui-2xs font-semibold">N</span> },
                  { id: "auth", label: "auth-service", icon: <CloudIcon className="text-tag-orange-text" /> },
                ]
                  .filter((row) => !q || row.label.includes(q))
                  .map((row) => (
                    <AppShellSidebarItem
                      key={row.id}
                      icon={row.icon}
                      label={row.label}
                      active={activeId === row.id}
                      onClick={() => setActiveId(row.id)}
                    />
                  ))}
              </AppShellSidebarMenu>
            </AppShellSidebarGroup>

            <AppShellSidebarGroup>
              <AppShellSidebarGroupLabel>Servers</AppShellSidebarGroupLabel>
              <AppShellSidebarMenu>
                {[
                  { id: "playground", label: "playground", meta: ":5173", icon: <ZapIcon className="text-tag-purple-text" /> },
                  { id: "ui-kit", label: "ui-kit", meta: ":6006", icon: <BlocksIcon className="text-tag-red-text" /> },
                ]
                  .filter((row) => !q || row.label.includes(q))
                  .map((row) => (
                    <AppShellSidebarItem
                      key={row.id}
                      icon={row.icon}
                      label={row.label}
                      meta={row.meta}
                      active={activeId === row.id}
                      onClick={() => setActiveId(row.id)}
                    />
                  ))}
              </AppShellSidebarMenu>
            </AppShellSidebarGroup>
          </AppShellSidebarContent>

          <AppShellSidebarFooter>
            <AppShellSidebarMenu>
              <AppShellSidebarItem icon={<SettingsIcon />} label="Settings" active={activeId === "settings"} onClick={() => setActiveId("settings")} />
            </AppShellSidebarMenu>
          </AppShellSidebarFooter>
        </AppShellSidebar>

        <AppShellMain>
          <div className="flex min-h-0 flex-1 flex-col gap-2">
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <div className="frame-inner frame-p-3 flex flex-col gap-2 bg-card shadow-raised">
              <div className="flex items-center gap-1.5 text-ui-xs font-medium text-muted-foreground">
                <RotateCwIcon className="size-3.5" />
                <span>Uptime</span>
              </div>
              <p className="font-heading text-xl font-semibold tracking-tight tabular-nums">
                42 <span className="text-ui-sm font-normal text-muted-foreground">min</span>
              </p>
              <div aria-hidden className="flex h-3 items-end gap-1">
                {UPTIME_BARS.map((h, i) => (
                  <span
                    key={i}
                    style={{ height: `${h}%` }}
                    className={cn("flex-1 rounded-2xs", i === UPTIME_BARS.length - 1 ? "bg-foreground" : "bg-fill-active")}
                  />
                ))}
              </div>
              <p className="text-ui-xs text-muted-foreground tabular-nums">Since 10:14</p>
            </div>

            <div className="frame-inner frame-p-3 flex flex-col gap-2 bg-card shadow-raised">
              <div className="flex items-center gap-1.5 text-ui-xs font-medium text-muted-foreground">
                <ServerIcon className="size-3.5" />
                <span>CPU</span>
              </div>
              <p className="font-heading text-xl font-semibold tracking-tight tabular-nums">
                12<span className="text-ui-sm font-normal text-muted-foreground">%</span>
              </p>
              <div aria-hidden className="flex h-3 items-end gap-1">
                {CPU_BARS.map((h, i) => (
                  <span key={i} style={{ height: `${h}%` }} className="flex-1 rounded-2xs bg-fill-active" />
                ))}
              </div>
              <p className="text-ui-xs text-muted-foreground tabular-nums">Peak 38% · 5 min</p>
            </div>
          </div>

          <div className="frame-inner frame-p-3 flex flex-col gap-2 bg-card shadow-raised">
            <div className="flex items-center justify-between text-ui-xs">
              <span className="font-medium text-muted-foreground">Services</span>
              <span className="text-muted-foreground tabular-nums">2 running</span>
            </div>
            <div className="flex flex-col gap-1">
              {SERVICES.map((svc) => (
                <div key={svc.id} className="flex items-center gap-2.5 rounded-inner bg-secondary/60 px-2.5 py-2">
                  <span aria-hidden className="size-2 shrink-0 rounded-full bg-success" />
                  <div className="min-w-0 flex-1 leading-tight">
                    <div className="text-ui font-medium">{svc.name}</div>
                    <div className="font-mono text-ui-xs text-muted-foreground">{svc.command}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="frame-inner frame-p-3 flex min-h-0 flex-1 flex-col gap-2 bg-card shadow-raised">
            <div className="flex items-center gap-1.5 text-ui-xs font-medium text-muted-foreground">
              <SquareTerminalIcon className="size-3.5" />
              <span>Logs</span>
            </div>
            <pre className="scrollbar-hover min-h-0 flex-1 overflow-y-auto rounded-inner bg-surface-sunken p-2.5 font-mono text-ui-xs leading-relaxed text-muted-foreground tabular-nums">
              {LOG_LINES.join("\n")}
            </pre>
          </div>
          </div>
        </AppShellMain>
      </AppShell>
    </div>
  )
}
