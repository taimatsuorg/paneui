"use client"

import * as React from "react"

import {
  BotIcon,
  MessageCircleIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ClipboardListIcon,
  ClockIcon,
  SquarePenIcon,
  HomeIcon,
  InboxIcon,
  LightbulbIcon,
  ServerIcon,
  SparklesIcon,
  TriangleAlertIcon,
} from "kubai-icons-react/line"
import {
  AppShell,
  AppShellMain,
  AppShellMainHeader,
  AppShellSidebar,
  AppShellSidebarContent,
  AppShellSidebarGroup,
  AppShellSidebarGroupLabel,
  AppShellSidebarHeader,
  AppShellSidebarItem,
  AppShellSidebarMenu,
  AppShellSidebarQuickTab,
  AppShellSidebarQuickTabs,
  AppShellSidebarSearch,
  AppShellTrigger,
  AppShellWindowControls,
} from "@paneui/ui/components/app-shell"
import { Button } from "@paneui/ui/components/button"

const FAVORITES = [
  { id: "prep", label: "Preparedness reviews", icon: <ClipboardListIcon /> },
  { id: "compute", label: "Compute and capacity plan", icon: <ServerIcon /> },
  { id: "safety", label: "Safety review queue", icon: <TriangleAlertIcon /> },
  { id: "launch", label: "Model launch tracker", icon: <SparklesIcon /> },
]

const AGENTS = [
  { id: "policy", label: "Usage policy triage", icon: <InboxIcon /> },
  { id: "triage", label: "Finding triage assistant", icon: <BotIcon /> },
  { id: "synthesis", label: "Research synthesis", icon: <LightbulbIcon /> },
]

const QUICK_TABS = [
  { id: "home", label: "Home", icon: <HomeIcon /> },
  { id: "recent", label: "History", icon: <ClockIcon /> },
  { id: "chat", label: "Threads", icon: <MessageCircleIcon /> },
  { id: "launches", label: "Launches", icon: <SparklesIcon /> },
]

export default function AppShellAiWorkspaceDemo() {
  const [query, setQuery] = React.useState("")
  const [tab, setTab] = React.useState("home")
  const [activeId, setActiveId] = React.useState("prep")
  const q = query.trim().toLowerCase()

  const activeItem = [...FAVORITES, ...AGENTS].find((x) => x.id === activeId) ?? FAVORITES[0]

  return (
    <div className="w-full max-w-3xl">
      <AppShell variant="window" layout="split" shortcut={null} className="h-124 w-full">
        <AppShellSidebar collapsible="icon">
          <AppShellSidebarHeader>
            <div className="flex h-8 items-center justify-between gap-1 px-1 group-data-[state=collapsed]/sidebar:justify-center group-data-[state=collapsed]/sidebar:px-0">
              <div className="flex items-center gap-2 group-data-[state=collapsed]/sidebar:hidden">
                <AppShellWindowControls />
                <AppShellTrigger />
              </div>
              <div className="hidden items-center group-data-[state=collapsed]/sidebar:flex">
                <AppShellTrigger />
              </div>
              <div className="flex items-center gap-0.5 group-data-[state=collapsed]/sidebar:hidden">
                <Button variant="ghost" size="icon-sm" aria-label="Inbox" className="text-muted-foreground">
                  <InboxIcon />
                </Button>
                <Button variant="ghost" size="icon-sm" aria-label="New thread" className="text-muted-foreground">
                  <SquarePenIcon />
                </Button>
              </div>
            </div>

            <AppShellSidebarSearch placeholder="Search or ask" value={query} onValueChange={setQuery} />

            <AppShellSidebarQuickTabs aria-label="Views">
              {QUICK_TABS.map((t) => (
                <AppShellSidebarQuickTab
                  key={t.id}
                  icon={t.icon}
                  label={t.label}
                  active={tab === t.id}
                  onClick={() => setTab(t.id)}
                />
              ))}
            </AppShellSidebarQuickTabs>
          </AppShellSidebarHeader>

          <AppShellSidebarContent>
            <AppShellSidebarGroup>
              <AppShellSidebarGroupLabel>Favorites</AppShellSidebarGroupLabel>
              <AppShellSidebarMenu>
                {FAVORITES.filter((x) => !q || x.label.toLowerCase().includes(q)).map((item) => (
                  <AppShellSidebarItem
                    key={item.id}
                    icon={item.icon}
                    label={item.label}
                    active={activeId === item.id}
                    onClick={() => setActiveId(item.id)}
                  />
                ))}
              </AppShellSidebarMenu>
            </AppShellSidebarGroup>

            <AppShellSidebarGroup>
              <AppShellSidebarGroupLabel>Agents</AppShellSidebarGroupLabel>
              <AppShellSidebarMenu>
                {AGENTS.filter((x) => !q || x.label.toLowerCase().includes(q)).map((item) => (
                  <AppShellSidebarItem
                    key={item.id}
                    icon={
                      <span className="grid size-5 place-items-center rounded-full bg-secondary [&_svg]:size-3">
                        {item.icon}
                      </span>
                    }
                    label={item.label}
                    active={activeId === item.id}
                    onClick={() => setActiveId(item.id)}
                  />
                ))}
              </AppShellSidebarMenu>
            </AppShellSidebarGroup>
          </AppShellSidebarContent>
        </AppShellSidebar>

        <AppShellMain>
          <AppShellMainHeader className="gap-1">
            <Button variant="ghost" size="icon-sm" aria-label="Back" className="text-muted-foreground">
              <ChevronLeftIcon className="rtl:-scale-x-100" />
            </Button>
            <Button variant="ghost" size="icon-sm" aria-label="Forward" className="text-muted-foreground">
              <ChevronRightIcon className="rtl:-scale-x-100" />
            </Button>
          </AppShellMainHeader>

          <div className="flex flex-1 flex-col gap-3 p-6">
            <h3 className="font-heading text-lg font-semibold text-balance">{activeItem.label}</h3>
            <p className="max-w-md text-ui text-pretty text-muted-foreground">
              Active AI workspace document in a clean split-pane shell with quick mode tabs and pinned agents.
            </p>
          </div>
        </AppShellMain>
      </AppShell>
    </div>
  )
}
