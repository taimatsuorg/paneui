"use client"

import * as React from "react"

import {
  BellIcon,
  BookmarkIcon,
  ChatIcon,
  FolderIcon,
  InboxIcon,
  SettingsIcon,
  UsersIcon,
} from "@paneui/ui/icons"
import {
  AppShell,
  AppShellMain,
  AppShellMainHeader,
  AppShellRail,
  AppShellRailAvatar,
  AppShellRailGroup,
  AppShellRailItem,
  AppShellRailSpacer,
  AppShellSidebar,
  AppShellSidebarContent,
  AppShellSidebarGroup,
  AppShellSidebarGroupLabel,
  AppShellSidebarHeader,
  AppShellSidebarItem,
  AppShellSidebarMenu,
} from "@paneui/ui/components/app-shell"

const SECTIONS = [
  { id: "chat", label: "Messages", icon: <ChatIcon />, badge: 4 },
  { id: "team", label: "People", icon: <UsersIcon /> },
  { id: "activity", label: "Activity", icon: <BellIcon /> },
  { id: "saved", label: "Saved", icon: <InboxIcon /> },
]

const CHANNELS = [
  { id: "general", label: "general", unread: false },
  { id: "design-ops", label: "design-ops", unread: true },
  { id: "releases", label: "releases", unread: false },
]

export default function AppShellActivityRailDemo() {
  const [section, setSection] = React.useState("chat")
  const [channel, setChannel] = React.useState("design-ops")

  return (
    <div className="w-full max-w-3xl">
      <AppShell variant="window" layout="inset" shortcut={null} className="h-120 w-full">
        <AppShellSidebar
          panelClassName="p-0"
          rail={
            <AppShellRail aria-label="Workspace sections">
              <AppShellRailGroup>
                {SECTIONS.map((s) => (
                  <AppShellRailItem
                    key={s.id}
                    label={s.label}
                    icon={s.icon}
                    badge={s.badge}
                    active={section === s.id}
                    onClick={() => setSection(s.id)}
                  />
                ))}
              </AppShellRailGroup>
              <AppShellRailSpacer />
              <AppShellRailGroup>
                <AppShellRailItem label="Settings" icon={<SettingsIcon />} />
                <AppShellRailAvatar label="Mira Chen" status="online" hint="Online">
                  <span className="text-ui-2xs font-semibold">MC</span>
                </AppShellRailAvatar>
              </AppShellRailGroup>
            </AppShellRail>
          }
        >
          <AppShellSidebarHeader className="flex h-11 justify-center px-2">
            <span className="truncate text-ui font-semibold">Northwind</span>
          </AppShellSidebarHeader>
          <AppShellSidebarContent className="px-2 pb-2">
            <AppShellSidebarGroup>
              <AppShellSidebarGroupLabel>Channels</AppShellSidebarGroupLabel>
              <AppShellSidebarMenu>
                {CHANNELS.map((c) => (
                  <AppShellSidebarItem
                    key={c.id}
                    icon={<FolderIcon />}
                    label={`#${c.label}`}
                    statusDot={c.unread ? "primary" : undefined}
                    active={channel === c.id}
                    onClick={() => setChannel(c.id)}
                  />
                ))}
              </AppShellSidebarMenu>
            </AppShellSidebarGroup>
            <AppShellSidebarGroup>
              <AppShellSidebarGroupLabel>Pinned</AppShellSidebarGroupLabel>
              <AppShellSidebarMenu>
                <AppShellSidebarItem icon={<BookmarkIcon />} label="Q3 planning doc" active={channel === "q3"} onClick={() => setChannel("q3")} />
              </AppShellSidebarMenu>
            </AppShellSidebarGroup>
          </AppShellSidebarContent>
        </AppShellSidebar>

        <AppShellMain>
          <AppShellMainHeader trigger>
            <span className="text-ui font-semibold">#{channel}</span>
          </AppShellMainHeader>
          <div className="flex flex-1 flex-col gap-2 p-6">
            <h3 className="font-heading text-lg font-semibold text-balance">Three-column activity rail</h3>
            <p className="max-w-md text-ui text-pretty text-muted-foreground">
              Collapsing hides the secondary navigation drawer while leaving the fixed 48px icon strip anchored on screen.
            </p>
          </div>
        </AppShellMain>
      </AppShell>
    </div>
  )
}
