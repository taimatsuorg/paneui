"use client"

import * as React from "react"

import {
  BlocksIcon,
  ZapIcon,
  CloudIcon,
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

export default function AppShellCollapsedDemo() {
  const [activeId, setActiveId] = React.useState("northwind")
  const [open, setOpen] = React.useState(false)
  const activeTile = TILES.find((t) => t.id === activeId) ?? TILES[0]

  return (
    <div className="w-full max-w-3xl">
      <AppShell variant="window" layout="floating" open={open} onOpenChange={setOpen} shortcut={null} className="h-120 w-full">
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
            <AppShellSidebarSearch shortcut="⌥⌘F" onSearchClick={() => setOpen(true)} />
          </AppShellSidebarHeader>

          <AppShellSidebarContent>
            <AppShellSidebarGroup>
              <AppShellSidebarMenu>
                <AppShellSidebarItem icon={<SparklesIcon />} label="Agents" meta="3 live" statusDot="success" active={activeId === "agents"} onClick={() => setActiveId("agents")} />
                <AppShellSidebarItem icon={<TrashIcon />} label="Clean up" meta="16.6 GB" active={activeId === "cleanup"} onClick={() => setActiveId("cleanup")} />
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
              <AppShellSidebarGroupLabel>Workspaces</AppShellSidebarGroupLabel>
              <AppShellSidebarMenu>
                <AppShellSidebarItem icon={<span className="text-ui-2xs font-semibold">N</span>} label="northwind-studio" active={activeId === "northwind"} onClick={() => setActiveId("northwind")} />
                <AppShellSidebarItem icon={<CloudIcon className="text-tag-orange-text" />} label="auth-service" active={activeId === "auth"} onClick={() => setActiveId("auth")} />
              </AppShellSidebarMenu>
            </AppShellSidebarGroup>

            <AppShellSidebarGroup>
              <AppShellSidebarGroupLabel>Servers</AppShellSidebarGroupLabel>
              <AppShellSidebarMenu>
                <AppShellSidebarItem icon={<ZapIcon className="text-tag-purple-text" />} label="playground" meta=":5173" active={activeId === "playground"} onClick={() => setActiveId("playground")} />
                <AppShellSidebarItem icon={<BlocksIcon className="text-tag-red-text" />} label="ui-kit" meta=":6006" active={activeId === "ui-kit"} onClick={() => setActiveId("ui-kit")} />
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
            <div className="frame-inner frame-p-3 flex flex-col gap-1.5 bg-card shadow-raised">
              <div className="flex items-center gap-1.5 text-ui-xs font-medium text-muted-foreground">
                <ServerIcon className="size-3.5" />
                <span>Uptime</span>
              </div>
              <p className="font-heading text-xl font-semibold tracking-tight tabular-nums">
                42 <span className="text-ui-sm font-normal text-muted-foreground">min</span>
              </p>
              <p className="text-ui-xs text-muted-foreground tabular-nums">Since 10:14</p>
            </div>
            <div className="frame-inner frame-p-3 flex flex-col gap-1.5 bg-card shadow-raised">
              <div className="flex items-center gap-1.5 text-ui-xs font-medium text-muted-foreground">
                <SquareTerminalIcon className="size-3.5" />
                <span>CPU</span>
              </div>
              <p className="font-heading text-xl font-semibold tracking-tight tabular-nums">
                12<span className="text-ui-sm font-normal text-muted-foreground">%</span>
              </p>
              <p className="text-ui-xs text-muted-foreground tabular-nums">Peak 38% · 5 min</p>
            </div>
          </div>
          <div className="frame-inner frame-p-3 flex min-h-0 flex-1 flex-col gap-1.5 bg-card shadow-raised">
            <div className="flex items-center justify-between text-ui-xs text-muted-foreground">
              <span className="font-medium">Services</span>
              <span className="tabular-nums">2 running</span>
            </div>
            <div className="flex items-center gap-2.5 rounded-inner bg-secondary/60 px-2.5 py-2">
              <span aria-hidden className="size-2 shrink-0 rounded-full bg-success" />
              <div className="min-w-0 leading-tight">
                <div className="text-ui font-medium">web</div>
                <div className="font-mono text-ui-xs text-muted-foreground">pnpm dev</div>
              </div>
            </div>
            <div className="flex items-center gap-2.5 rounded-inner bg-secondary/60 px-2.5 py-2">
              <span aria-hidden className="size-2 shrink-0 rounded-full bg-success" />
              <div className="min-w-0 leading-tight">
                <div className="text-ui font-medium">emails</div>
                <div className="font-mono text-ui-xs text-muted-foreground">pnpm email</div>
              </div>
            </div>
          </div>
          </div>
        </AppShellMain>
      </AppShell>
    </div>
  )
}
