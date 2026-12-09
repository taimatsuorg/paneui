"use client"

import * as React from "react"
import {
  ActivityIcon,
  BookOpenIcon,
  FilterIcon,
  LayoutDashboardIcon,
  LogOutIcon,
  MessageCircleIcon,
  MessageSquareHeartIcon,
  SlidersHorizontalIcon,
  UsersIcon,
} from "lucide-react"
import {
  AppShellSidebar,
  AppShellSidebarContent,
  AppShellSidebarFooter,
  AppShellSidebarGroup,
  AppShellSidebarHeader,
  AppShellSidebarItem,
  AppShellSidebarMenu,
  AppShellTrigger,
} from "@paneui/ui/components/app-shell"
import { Badge } from "@paneui/ui/components/badge"
import { Button } from "@paneui/ui/components/button"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@paneui/ui/components/dialog"
import { Field, FieldError, FieldLabel } from "@paneui/ui/components/field"
import { Input } from "@paneui/ui/components/input"
import { useToast } from "@paneui/ui/components/toast"
import { ThemeToggle } from "@paneui/ui/components/theme-toggle"
import { WorkspaceSwitcher, type Workspace } from "@paneui/ui/components/workspace-switcher"

import type { AnalyticsNavId, AnalyticsSite } from "./analytics-data"

export function AnalyticsSidebar({
  sites,
  activeSite,
  onSelectSite,
  onCreateSite,
  activeNav,
  onSelectNav,
}: {
  sites: readonly AnalyticsSite[]
  activeSite: AnalyticsSite
  onSelectSite: (id: string) => void
  onCreateSite: (name: string, domain: string) => void
  activeNav: AnalyticsNavId
  onSelectNav: (nav: AnalyticsNavId) => void
}) {
  const toast = useToast()
  const [createOpen, setCreateOpen] = React.useState(false)
  const [newName, setNewName] = React.useState("")
  const [newDomain, setNewDomain] = React.useState("")
  const [formError, setFormError] = React.useState("")

  const workspaces: Workspace[] = React.useMemo(
    () =>
      sites.map((site) => ({
        id: site.id,
        name: site.name,
        plan: site.domain,
      })),
    [sites]
  )

  function handleCreate(e: React.FormEvent) {
    e.preventDefault()
    const cleanName = newName.trim()
    const cleanDomain = newDomain.trim()
    if (!cleanName || !cleanDomain) {
      setFormError("Enter both a site name and domain.")
      return
    }
    onCreateSite(cleanName, cleanDomain)
    setNewName("")
    setNewDomain("")
    setFormError("")
    setCreateOpen(false)
  }

  return (
    <>
      <AppShellSidebar collapsible="icon" mobileTitle="Beacon">
        <AppShellSidebarHeader>
          <div className="flex h-8 items-center justify-between gap-2 px-1">
            <div className="flex min-w-0 items-center gap-2 group-data-[state=collapsed]/sidebar:hidden">
              <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground shadow-primary">
                <ActivityIcon className="size-3.5" />
              </span>
              <span className="truncate text-ui-lg font-semibold text-foreground">Beacon</span>
            </div>
            <AppShellTrigger />
          </div>

          <div className="flex flex-col gap-1.5 group-data-[state=collapsed]/sidebar:hidden">
            <WorkspaceSwitcher
              workspaces={workspaces}
              value={activeSite.id}
              onValueChange={onSelectSite}
              onCreate={() => setCreateOpen(true)}
              createLabel="Add website"
              align="start"
            />
            <div className="flex items-center justify-between gap-2 px-2 py-0.5">
              <span className="text-ui-xs font-medium tracking-wider uppercase text-muted-foreground">Time</span>
              <Badge size="sm" variant="chip">
                <span className="tabular-nums">{activeSite.timeDisplay}</span>
              </Badge>
            </div>
          </div>
        </AppShellSidebarHeader>

        <AppShellSidebarContent>
          <AppShellSidebarGroup>
            <AppShellSidebarMenu>
              <AppShellSidebarItem
                icon={<LayoutDashboardIcon />}
                label="Dashboard"
                shortcut="D"
                active={activeNav === "dashboard"}
                onClick={() => onSelectNav("dashboard")}
              />
              <AppShellSidebarItem
                icon={<UsersIcon />}
                label="Visitors"
                shortcut="V"
                active={activeNav === "visitors"}
                onClick={() => onSelectNav("visitors")}
              />
              <AppShellSidebarItem
                icon={<FilterIcon />}
                label="Funnels"
                shortcut="F"
                active={activeNav === "funnels"}
                onClick={() => onSelectNav("funnels")}
              />
              <AppShellSidebarItem
                icon={<SlidersHorizontalIcon />}
                label="Settings"
                active={activeNav === "settings"}
                onClick={() => onSelectNav("settings")}
              />
            </AppShellSidebarMenu>
          </AppShellSidebarGroup>
        </AppShellSidebarContent>

        <AppShellSidebarFooter>
          <AppShellSidebarMenu>
            <AppShellSidebarItem
              icon={<BookOpenIcon />}
              label="Docs"
              render={<a href="/docs/web-analytics/" />}
            />
            <AppShellSidebarItem
              icon={<MessageSquareHeartIcon />}
              label="Give feedback"
              onClick={() => toast.add({ title: "Feedback form opened", description: "Share ideas for the analytics dashboard.", type: "info" })}
            />
            <AppShellSidebarItem
              icon={<MessageCircleIcon />}
              label="Live chat"
              onClick={() => toast.add({ title: "Support online", description: "Typical reply time under 5 minutes.", type: "success" })}
            />
            <AppShellSidebarItem
              icon={<LogOutIcon className="rtl:-scale-x-100" />}
              label="Sign out"
              onClick={() => toast.add({ title: "Demo session", description: "Sign-out is disabled in preview mode." })}
            />
          </AppShellSidebarMenu>
          <div className="flex items-center justify-between gap-2 px-1 pt-1 group-data-[state=collapsed]/sidebar:justify-center group-data-[state=collapsed]/sidebar:px-0">
            <ThemeToggle variant="ghost" />
          </div>
        </AppShellSidebarFooter>
      </AppShellSidebar>

      <Dialog open={createOpen} onOpenChange={setCreateOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add website</DialogTitle>
            <DialogDescription>Track a new domain under your workspace.</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleCreate} className="flex flex-col gap-4">
            <Field>
              <FieldLabel>Name</FieldLabel>
              <Input
                value={newName}
                onChange={(e) => {
                  setNewName(e.target.value)
                  if (formError) setFormError("")
                }}
                placeholder="Acme Marketing"
              />
            </Field>
            <Field invalid={Boolean(formError)}>
              <FieldLabel>Domain</FieldLabel>
              <Input
                value={newDomain}
                onChange={(e) => {
                  setNewDomain(e.target.value)
                  if (formError) setFormError("")
                }}
                placeholder="www.acme.dev"
              />
              <FieldError>{formError}</FieldError>
            </Field>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setCreateOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">Add site</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  )
}
