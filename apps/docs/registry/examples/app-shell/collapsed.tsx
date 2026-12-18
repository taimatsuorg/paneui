"use client"

import * as React from "react"

import {
  BoxIcon,
  GitBranchIcon,
  KeyboardIcon,
  LayersIcon,
  LayoutGridIcon,
  LogOutIcon,
  PlusIcon,
  RefreshCwIcon,
  ShoppingCartIcon,
  SmartphoneIcon,
  UserCheckIcon,
} from "lucide-react"
import {
  AppShell,
  AppShellMain,
  AppShellMainHeader,
  AppShellSidebar,
  AppShellSidebarContent,
  AppShellSidebarFooter,
  AppShellSidebarGroup,
  AppShellSidebarGroupLabel,
  AppShellSidebarItem,
  AppShellSidebarMenu,
  AppShellSidebarSearch,
  AppShellSidebarUser,
  AppShellSidebarWidget,
  AppShellSwitcher,
  AppShellSwitcherItem,
  AppShellTrigger,
} from "@paneui/ui/components/app-shell"
import { Button } from "@paneui/ui/components/button"
import { GeneratedAvatar } from "@paneui/ui/components/generated-avatar"
import { MenuItem, MenuSeparator, MenuShortcut } from "@paneui/ui/components/menu"
import { Progress } from "@paneui/ui/components/progress"
import { Separator } from "@paneui/ui/components/separator"

const WORKSPACES = [
  { id: "larkspur", name: "Larkspur", description: "Product team · 8 members", icon: <LayersIcon /> },
  { id: "quarry", name: "Quarry", description: "Side project · 2 members", icon: <BoxIcon /> },
] as const

const ITEMS = [
  { id: "my-issues", label: "My issues", icon: <UserCheckIcon />, badge: 4 },
  { id: "current-cycle", label: "Current cycle", icon: <RefreshCwIcon />, badge: 21 },
  { id: "all-issues", label: "All issues", icon: <LayersIcon /> },
] as const

const PROJECTS = [
  { id: "checkout", label: "Checkout v3", badge: 16, icon: <ShoppingCartIcon className="text-success-text" /> },
  { id: "ios", label: "iOS 4.2", badge: 5, icon: <SmartphoneIcon className="text-info-text" /> },
  { id: "payments", label: "Payments API", badge: 4, icon: <GitBranchIcon className="text-primary-text" /> },
  { id: "design", label: "Design system", badge: 3, icon: <LayoutGridIcon className="text-warning-text" /> },
] as const

export default function AppShellCollapsedDemo() {
  const [open, setOpen] = React.useState(false)
  const [workspaceId, setWorkspaceId] = React.useState<string>("larkspur")
  const [activeId, setActiveId] = React.useState("my-issues")
  const workspace = WORKSPACES.find((w) => w.id === workspaceId) ?? WORKSPACES[0]

  return (
    <div className="w-full max-w-4xl">
      <AppShell variant="window" layout="inset" open={open} onOpenChange={setOpen} shortcut={null} className="h-120 w-full">
        <AppShellSidebar collapsible="icon">
          <div className="flex shrink-0 flex-col gap-2">
            <AppShellSwitcher
              name={workspace.name}
              avatar={
                <span className="grid size-5 place-items-center rounded-control-sm bg-foreground text-background [&_svg]:size-3">
                  {workspace.icon}
                </span>
              }
              trailing={<AppShellTrigger />}
            >
              {WORKSPACES.map((ws) => (
                <AppShellSwitcherItem
                  key={ws.id}
                  name={ws.name}
                  description={ws.description}
                  avatar={
                    <span className="grid size-7 place-items-center rounded-control-md bg-foreground text-background [&_svg]:size-4">
                      {ws.icon}
                    </span>
                  }
                  selected={ws.id === workspaceId}
                  onClick={() => setWorkspaceId(ws.id)}
                />
              ))}
            </AppShellSwitcher>

            <AppShellSidebarSearch shortcut="⌘K" onSearchClick={() => setOpen(true)} />
          </div>

          <AppShellSidebarContent>
            <AppShellSidebarGroup>
              <AppShellSidebarMenu>
                {ITEMS.map((item) => (
                  <AppShellSidebarItem
                    key={item.id}
                    icon={item.icon}
                    label={item.label}
                    badge={"badge" in item ? item.badge : undefined}
                    active={activeId === item.id}
                    onClick={() => setActiveId(item.id)}
                  />
                ))}
              </AppShellSidebarMenu>
            </AppShellSidebarGroup>

            <AppShellSidebarGroup hideWhenCollapsed>
              <AppShellSidebarGroupLabel
                action={
                  <button
                    type="button"
                    aria-label="New project"
                    className="relative grid size-6 cursor-pointer place-items-center rounded-control-sm text-muted-foreground outline-none after:absolute after:-inset-1 hover:bg-fill-hover hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring pointer-coarse:after:-inset-2.5"
                  >
                    <PlusIcon className="size-3.5" />
                  </button>
                }
              >
                Projects
              </AppShellSidebarGroupLabel>
              <AppShellSidebarMenu>
                {PROJECTS.map((project) => (
                  <AppShellSidebarItem
                    key={project.id}
                    icon={project.icon}
                    label={project.label}
                    badge={project.badge}
                    active={activeId === project.id}
                    onClick={() => setActiveId(project.id)}
                  />
                ))}
              </AppShellSidebarMenu>
            </AppShellSidebarGroup>
          </AppShellSidebarContent>

          <AppShellSidebarFooter bordered={false}>
            <AppShellSidebarWidget>
              <div className="flex flex-col gap-1.5 px-1.5">
                <div className="flex items-center justify-between gap-2 text-ui-xs">
                  <span className="font-medium text-foreground">Cycle 24</span>
                  <span className="text-muted-foreground tabular-nums">10 days left</span>
                </div>
                <Progress size="sm" value={31} max={101} aria-label="Cycle 24 progress" />
              </div>
              <Separator />
            </AppShellSidebarWidget>

            <AppShellSidebarUser
              name="Emma Collins"
              email="emma@larkspur.shop"
              avatar={<GeneratedAvatar seed="emma@larkspur.shop" size="sm" />}
            >
              <MenuItem>
                <KeyboardIcon />
                <span>Keyboard shortcuts</span>
                <MenuShortcut>?</MenuShortcut>
              </MenuItem>
              <MenuSeparator />
              <MenuItem variant="destructive">
                <LogOutIcon className="rtl:-scale-x-100" />
                <span>Sign out</span>
              </MenuItem>
            </AppShellSidebarUser>
          </AppShellSidebarFooter>
        </AppShellSidebar>

        <AppShellMain>
          <AppShellMainHeader className="justify-between">
            <span className="truncate text-ui font-semibold">{workspace.name} &rsaquo; Checkout v3</span>
            <Button size="xs">
              <PlusIcon data-icon="inline-start" />
              <span>New issue</span>
            </Button>
          </AppShellMainHeader>

          <div className="flex flex-1 flex-col justify-center gap-2 p-6 text-center">
            <p className="text-ui font-medium text-foreground">Collapsed icon rail</p>
            <p className="mx-auto max-w-sm text-ui-sm text-pretty text-muted-foreground">
              Hover or click the workspace mark or search button in the rail to expand back to the full sidebar.
            </p>
          </div>
        </AppShellMain>
      </AppShell>
    </div>
  )
}
