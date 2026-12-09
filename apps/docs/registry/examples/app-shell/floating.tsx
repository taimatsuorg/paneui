"use client"

import * as React from "react"

import {
  BlocksIcon,
  CloudIcon,
  SettingsIcon,
  SparklesIcon,
  TrashIcon,
  ZapIcon,
} from "lucide-react"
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

export default function AppShellFloatingDemo() {
  const [query, setQuery] = React.useState("")
  const [activeId, setActiveId] = React.useState("northwind")
  const activeTile = TILES.find((t) => t.id === activeId) ?? TILES[0]
  const q = query.trim().toLowerCase()

  return (
    <div className="w-full max-w-3xl">
      <AppShell variant="window" layout="floating" shortcut={null} className="h-120 w-full">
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
          <div className="frame-inner frame-p-4 flex flex-1 flex-col gap-3 bg-card shadow-border">
            <h3 className="font-heading text-ui-lg font-semibold text-balance">{activeTile.name}</h3>
            <p className="max-w-md text-ui text-pretty text-muted-foreground">
              Floating layout places the sidebar inside an elevated concentric card over the muted shell band.
            </p>
          </div>
        </AppShellMain>
      </AppShell>
    </div>
  )
}
