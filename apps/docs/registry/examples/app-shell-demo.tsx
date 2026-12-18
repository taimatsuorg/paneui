"use client"

import * as React from "react"

import {
  CircleDashedIcon,
  CircleDotIcon,
  CircleIcon,
  GitBranchIcon,
  KeyboardIcon,
  LayersIcon,
  LayoutGridIcon,
  Link2Icon,
  LogOutIcon,
  MessageSquareIcon,
  PlusIcon,
  RefreshCwIcon,
  SearchIcon,
  ShoppingCartIcon,
  SignalHighIcon,
  SignalMediumIcon,
  SmartphoneIcon,
  UserCheckIcon,
  BoxIcon,
} from "lucide-react"
import { cn } from "@paneui/ui/lib/utils"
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
import { Badge } from "@paneui/ui/components/badge"
import { Button } from "@paneui/ui/components/button"
import { GeneratedAvatar } from "@paneui/ui/components/generated-avatar"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@paneui/ui/components/input-group"
import { Kbd } from "@paneui/ui/components/kbd"
import { MenuItem, MenuSeparator, MenuShortcut } from "@paneui/ui/components/menu"
import { Progress } from "@paneui/ui/components/progress"
import { SegmentedControl, SegmentedControlItem } from "@paneui/ui/components/segmented-control"
import { Separator } from "@paneui/ui/components/separator"

const WORKSPACES = [
  { id: "larkspur", name: "Larkspur", description: "Product team · 8 members", icon: <LayersIcon /> },
  { id: "quarry", name: "Quarry", description: "Side project · 2 members", icon: <BoxIcon /> },
] as const

const PRIMARY_NAV = [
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

type ColumnId = "backlog" | "todo" | "progress"

const COLUMNS: readonly {
  id: ColumnId
  label: string
  count: string
  icon: React.ReactNode
  issues: readonly {
    id: string
    title: string
    tag: string
    assignee: string
    priority: "high" | "medium"
    meta?: string
    comments?: number
  }[]
}[] = [
  {
    id: "backlog",
    label: "Backlog",
    count: "4",
    icon: <CircleDashedIcon className="size-3.5 text-muted-foreground" />,
    issues: [
      { id: "CHK-231", title: "Save cards for later with network tokens", tag: "Backend", assignee: "maya@larkspur.shop", priority: "medium" },
      { id: "CHK-236", title: "Address autocomplete for UK postcodes", tag: "Frontend", assignee: "dana@larkspur.shop", priority: "medium", comments: 2 },
      { id: "CHK-240", title: "One page checkout for returning buyers", tag: "Growth", assignee: "jonas@larkspur.shop", priority: "high" },
    ],
  },
  {
    id: "todo",
    label: "Todo",
    count: "5",
    icon: <CircleIcon className="size-3.5 text-muted-foreground" />,
    issues: [
      { id: "CHK-219", title: "Express sheet on product pages", tag: "Frontend", assignee: "priya@larkspur.shop", priority: "high", meta: "Nov 18" },
      { id: "CHK-221", title: "Retry 3DS challenge on timeout", tag: "Bug", assignee: "emma@larkspur.shop", priority: "high", meta: "Nov 14", comments: 5 },
      { id: "CHK-224", title: "Order summary skeleton while totals load", tag: "Design", assignee: "leo@larkspur.shop", priority: "medium" },
    ],
  },
  {
    id: "progress",
    label: "In progress",
    count: "4/4",
    icon: <CircleDotIcon className="size-3.5 text-warning-text" />,
    issues: [
      { id: "CHK-208", title: "Split shipping and billing steps", tag: "Frontend", assignee: "emma@larkspur.shop", priority: "high", meta: "3/5", comments: 6 },
      { id: "CHK-211", title: "Idempotency keys for payment intents", tag: "Backend", assignee: "maya@larkspur.shop", priority: "high", meta: "1/2" },
      { id: "CHK-214", title: "New payment method picker", tag: "Design", assignee: "dana@larkspur.shop", priority: "medium", comments: 4 },
    ],
  },
]

export default function AppShellDemo() {
  const [workspaceId, setWorkspaceId] = React.useState<string>("larkspur")
  const [activeNav, setActiveNav] = React.useState<string>("checkout")
  const [sidebarQuery, setSidebarQuery] = React.useState("")
  const [issueQuery, setIssueQuery] = React.useState("")
  const [groupBy, setGroupBy] = React.useState("status")

  const workspace = WORKSPACES.find((w) => w.id === workspaceId) ?? WORKSPACES[0]
  const activeProject = PROJECTS.find((p) => p.id === activeNav) ?? PRIMARY_NAV.find((n) => n.id === activeNav) ?? PROJECTS[0]
  const sq = sidebarQuery.trim().toLowerCase()
  const iq = issueQuery.trim().toLowerCase()

  return (
    <div className="w-full max-w-4xl">
      <AppShell variant="window" layout="inset" className="h-132 w-full">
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

            <AppShellSidebarSearch value={sidebarQuery} onValueChange={setSidebarQuery} shortcut="⌘K" />
          </div>

          <AppShellSidebarContent>
            <AppShellSidebarGroup>
              <AppShellSidebarMenu>
                {PRIMARY_NAV.filter((item) => !sq || item.label.toLowerCase().includes(sq)).map((item) => (
                  <AppShellSidebarItem
                    key={item.id}
                    icon={item.icon}
                    label={item.label}
                    badge={"badge" in item ? item.badge : undefined}
                    active={activeNav === item.id}
                    onClick={() => setActiveNav(item.id)}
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
                {PROJECTS.filter((project) => !sq || project.label.toLowerCase().includes(sq)).map((project) => (
                  <AppShellSidebarItem
                    key={project.id}
                    icon={project.icon}
                    label={project.label}
                    badge={project.badge}
                    active={activeNav === project.id}
                    onClick={() => setActiveNav(project.id)}
                  />
                ))}
              </AppShellSidebarMenu>
            </AppShellSidebarGroup>
          </AppShellSidebarContent>

          <AppShellSidebarFooter bordered={false}>
            <AppShellSidebarWidget>
              <div className="flex flex-col gap-1.5 px-1.5">
                <div className="flex items-center justify-between gap-2 text-ui-xs">
                  <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
                    <RefreshCwIcon className="size-3.5 text-muted-foreground" />
                    <span>Cycle 24</span>
                  </span>
                  <span className="text-muted-foreground tabular-nums">10 days left</span>
                </div>
                <Progress size="sm" value={31} max={101} aria-label="Cycle 24 progress" />
                <div className="flex items-center justify-between gap-2 text-ui-xs text-muted-foreground tabular-nums">
                  <span>31 of 101 points</span>
                  <span>Day 4 of 14</span>
                </div>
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
            <div className="flex min-w-0 flex-1 items-center gap-1.5 text-ui whitespace-nowrap">
              <span className="text-muted-foreground">{workspace.name}</span>
              <span aria-hidden className="text-muted-foreground/60">&rsaquo;</span>
              <span className="truncate font-semibold text-foreground">{activeProject.label}</span>
              <span className="ms-1 hidden shrink-0 text-ui-xs text-muted-foreground tabular-nums sm:inline">21 issues</span>
            </div>
            <div className="flex shrink-0 items-center gap-1.5">
              <Button variant="outline" size="xs">
                <Link2Icon data-icon="inline-start" />
                <span>Share</span>
              </Button>
              <Button size="xs">
                <PlusIcon data-icon="inline-start" />
                <span>New issue</span>
              </Button>
            </div>
          </AppShellMainHeader>

          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 px-3 py-2">
            <div className="flex min-w-0 flex-1 items-center gap-1.5">
              <InputGroup size="sm" className="w-40">
                <InputGroupAddon>
                  <SearchIcon />
                </InputGroupAddon>
                <InputGroupInput
                  value={issueQuery}
                  onChange={(e) => setIssueQuery(e.target.value)}
                  placeholder="Filter issues"
                  aria-label="Filter issues"
                />
                <InputGroupAddon align="inline-end">
                  <Kbd size="sm">/</Kbd>
                </InputGroupAddon>
              </InputGroup>
              <Button variant="outline" size="xs">
                <SignalHighIcon data-icon="inline-start" />
                <span>Priority</span>
              </Button>
            </div>

            <SegmentedControl size="xs" value={groupBy} onValueChange={setGroupBy} aria-label="Group issues">
              <SegmentedControlItem value="status">Status</SegmentedControlItem>
              <SegmentedControlItem value="assignee">Assignee</SegmentedControlItem>
            </SegmentedControl>
          </div>

          <div className="min-h-0 flex-1 overflow-auto p-3">
            <div className="grid min-w-145 grid-cols-3 gap-2.5">
              {COLUMNS.map((col) => {
                const items = col.issues.filter(
                  (issue) =>
                    !iq ||
                    issue.title.toLowerCase().includes(iq) ||
                    issue.id.toLowerCase().includes(iq) ||
                    issue.tag.toLowerCase().includes(iq)
                )
                return (
                  <div key={col.id} className="frame-lg frame-p-1 flex flex-col gap-1 bg-surface-recessed">
                    <div className="flex items-center justify-between gap-2 px-1.5 py-1">
                      <span className="flex min-w-0 items-center gap-1.5 text-ui-sm font-medium whitespace-nowrap text-foreground">
                        {col.icon}
                        <span>{col.label}</span>
                        <span className="text-muted-foreground tabular-nums">{col.count}</span>
                      </span>
                      <button
                        type="button"
                        aria-label={`Add issue to ${col.label}`}
                        className="relative grid size-6 shrink-0 cursor-pointer place-items-center rounded-control-sm text-muted-foreground outline-none after:absolute after:-inset-0.5 hover:bg-fill-hover hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <PlusIcon className="size-3.5" />
                      </button>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      {items.map((issue) => (
                        <div
                          key={issue.id}
                          className={cn(
                            "flex flex-col gap-2 rounded-inner bg-card p-2.5 shadow-border transition-colors duration-150",
                            groupBy === "assignee" && "bg-surface-recessed"
                          )}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-ui-xs text-muted-foreground tabular-nums">{issue.id}</span>
                            <GeneratedAvatar seed={issue.assignee} size="xs" />
                          </div>
                          <p className="text-ui leading-snug font-medium text-foreground">{issue.title}</p>
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-1.5">
                              {issue.priority === "high" ? (
                                <SignalHighIcon className="size-3.5 text-destructive-text" />
                              ) : (
                                <SignalMediumIcon className="size-3.5 text-muted-foreground" />
                              )}
                              <Badge variant="chip" size="sm">{issue.tag}</Badge>
                            </div>
                            {(issue.meta || issue.comments) && (
                              <span className="inline-flex shrink-0 items-center gap-1.5 text-ui-xs whitespace-nowrap text-muted-foreground tabular-nums">
                                {issue.comments && (
                                  <span className="inline-flex items-center gap-0.5">
                                    <MessageSquareIcon className="size-3" />
                                    <span>{issue.comments}</span>
                                  </span>
                                )}
                                {issue.meta && <span>{issue.meta}</span>}
                              </span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </AppShellMain>
      </AppShell>
    </div>
  )
}
