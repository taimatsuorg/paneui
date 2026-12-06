"use client"

import * as React from "react"

import {
  MessageCircleIcon,
  CircleCheckIcon,
  FolderIcon,
  PlusIcon,
  SettingsIcon,
} from "kubai-icons-react/line"
import {
  AppShell,
  AppShellMain,
  AppShellMainHeader,
  AppShellSidebar,
  AppShellSidebarContent,
  AppShellSidebarFooter,
  AppShellSidebarGroup,
  AppShellSidebarGroupLabel,
  AppShellSidebarHeader,
  AppShellSidebarItem,
  AppShellSidebarMenu,
  AppShellSidebarTile,
  AppShellSidebarTiles,
  AppShellSwitcher,
  AppShellTrigger,
} from "@paneui/ui/components/app-shell"
import { GeneratedAvatar } from "@paneui/ui/components/generated-avatar"
import { Loader } from "@paneui/ui/components/loader"
import { MenuItem } from "@paneui/ui/components/menu"

const PINNED_BOTS = [
  { id: "planner", name: "Planner", role: "Architecture", seed: "bot-planner" },
  { id: "coder", name: "Builder", role: "TypeScript", seed: "bot-builder" },
  { id: "reviewer", name: "Reviewer", role: "Audits", seed: "bot-reviewer" },
  { id: "designer", name: "Tokens", role: "Design", seed: "bot-tokens" },
  { id: "qa", name: "Verifier", role: "Playwright", seed: "bot-qa" },
  { id: "docs", name: "Writer", role: "Docs", seed: "bot-writer" },
]

const PROJECTS = [
  {
    id: "paneui",
    name: "paneui",
    threads: [
      { id: "t-shell", title: "Redesign AppShell layouts", meta: "2m", running: true },
      { id: "t-audit", title: "Verify concentric radius tokens", meta: "18m", running: false },
    ],
  },
  {
    id: "cli",
    name: "cli-sync",
    threads: [
      { id: "t-init", title: "Test idempotent CSS merge", meta: "1h", running: false },
    ],
  },
]

const SESSIONS = [
  { id: "s-perf", title: "Profile initial RSC payload", meta: "3h", unread: true },
  { id: "s-rtl", title: "Audit RTL sidebar mirror rules", meta: "1d", unread: false },
]

export default function AppShellAgentWorkspaceDemo() {
  const [activeBotId, setActiveBotId] = React.useState("coder")
  const [activeThreadId, setActiveThreadId] = React.useState("t-shell")
  const [projectsOpen, setProjectsOpen] = React.useState(true)

  const activeBot = PINNED_BOTS.find((b) => b.id === activeBotId) ?? PINNED_BOTS[0]
  const allThreads = [...PROJECTS.flatMap((p) => p.threads), ...SESSIONS]
  const activeThread = allThreads.find((t) => t.id === activeThreadId) ?? allThreads[0]

  return (
    <div className="w-full max-w-3xl">
      <AppShell variant="window" layout="split" shortcut={null} className="h-124 w-full">
        <AppShellSidebar collapsible="icon">
          <AppShellSidebarHeader>
            <AppShellSwitcher
              name="Local Host"
              avatar={<GeneratedAvatar seed="local-host" size="xs" />}
            >
              <MenuItem>Local Host</MenuItem>
              <MenuItem>Staging Runner</MenuItem>
            </AppShellSwitcher>

            <AppShellSidebarTiles columns={3} aria-label="Pinned agents">
              {PINNED_BOTS.map((bot) => (
                <AppShellSidebarTile
                  key={bot.id}
                  label={bot.name}
                  description={bot.role}
                  icon={<GeneratedAvatar seed={bot.seed} variant="ghost" size="sm" />}
                  active={activeBotId === bot.id}
                  onClick={() => setActiveBotId(bot.id)}
                />
              ))}
            </AppShellSidebarTiles>
          </AppShellSidebarHeader>

          <AppShellSidebarContent>
            <AppShellSidebarGroup>
              <AppShellSidebarGroupLabel
                collapsible
                open={projectsOpen}
                onToggle={() => setProjectsOpen((v) => !v)}
                action={
                  <button
                    type="button"
                    aria-label="New project thread"
                    className="relative grid size-6 cursor-pointer place-items-center rounded-sm text-muted-foreground outline-none after:absolute after:-inset-1 hover:bg-fill-hover hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring pointer-coarse:after:-inset-2.5"
                  >
                    <PlusIcon className="size-3.5" />
                  </button>
                }
              >
                Projects
              </AppShellSidebarGroupLabel>
              {projectsOpen && (
                <AppShellSidebarMenu>
                  {PROJECTS.map((project) => (
                    <AppShellSidebarItem key={project.id} icon={<FolderIcon />} label={project.name} defaultOpen={project.id === "paneui"}>
                      {project.threads.map((thread) => (
                        <AppShellSidebarItem
                          key={thread.id}
                          icon={
                            thread.running ? (
                              <Loader variant="ring" size="sm" label="Running" className="text-success-text" />
                            ) : (
                              <CircleCheckIcon className="text-primary-text" />
                            )
                          }
                          label={thread.title}
                          meta={thread.meta}
                          statusDot={thread.running ? "success" : undefined}
                          active={activeThreadId === thread.id}
                          onClick={() => setActiveThreadId(thread.id)}
                        />
                      ))}
                    </AppShellSidebarItem>
                  ))}
                </AppShellSidebarMenu>
              )}
            </AppShellSidebarGroup>

            <AppShellSidebarGroup>
              <AppShellSidebarGroupLabel>Chats</AppShellSidebarGroupLabel>
              <AppShellSidebarMenu>
                {SESSIONS.map((session) => (
                  <AppShellSidebarItem
                    key={session.id}
                    icon={<MessageCircleIcon />}
                    label={session.title}
                    meta={session.meta}
                    statusDot={session.unread ? "info" : undefined}
                    active={activeThreadId === session.id}
                    onClick={() => setActiveThreadId(session.id)}
                  />
                ))}
              </AppShellSidebarMenu>
            </AppShellSidebarGroup>
          </AppShellSidebarContent>

          <AppShellSidebarFooter>
            <AppShellSidebarMenu>
              <AppShellSidebarItem icon={<SettingsIcon />} label="Settings" active={activeThreadId === "settings"} onClick={() => setActiveThreadId("settings")} />
            </AppShellSidebarMenu>
          </AppShellSidebarFooter>
        </AppShellSidebar>

        <AppShellMain>
          <AppShellMainHeader className="justify-between">
            <div className="flex min-w-0 items-center gap-2">
              <AppShellTrigger />
              <span className="truncate text-ui font-semibold">{activeThread.title}</span>
            </div>
            <span className="shrink-0 text-ui-xs text-muted-foreground">{activeBot.name} · {activeBot.role}</span>
          </AppShellMainHeader>

          <div className="flex flex-1 flex-col gap-3 p-6">
            <p className="font-heading text-lg font-semibold text-balance">{activeThread.title}</p>
            <p className="max-w-md text-ui text-pretty text-muted-foreground">
              Agent workspace sidebar pattern inside AppShell: a 3×2 pinned agent grid that stacks to a single rail column on collapse, collapsible projects, and live thread status.
            </p>
          </div>
        </AppShellMain>
      </AppShell>
    </div>
  )
}
