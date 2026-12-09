"use client"

import * as React from "react"
import { ActivityIcon } from "lucide-react"
import { AppShell, AppShellMain, AppShellTrigger } from "@paneui/ui/components/app-shell"
import { useToast } from "@paneui/ui/components/toast"
import { TooltipProvider } from "@paneui/ui/components/tooltip"

import {
  answerAnalyticsQuery,
  INITIAL_SITES,
  type AnalyticsNavId,
  type AnalyticsSite,
  type DateRangeId,
} from "./parts/analytics-data"
import { AnalyticsSidebar } from "./parts/analytics-sidebar"
import { AssistantDock } from "./parts/assistant-dock"
import { DashboardView } from "./parts/dashboard-view"
import { FunnelsView } from "./parts/funnels-view"
import { SettingsView } from "./parts/settings-view"
import { VisitorsView } from "./parts/visitors-view"

export function WebAnalytics() {
  const toast = useToast()
  const [sites, setSites] = React.useState<AnalyticsSite[]>(INITIAL_SITES)
  const [activeSiteId, setActiveSiteId] = React.useState(INITIAL_SITES[0].id)
  const [activeNav, setActiveNav] = React.useState<AnalyticsNavId>("dashboard")
  const [rangeId, setRangeId] = React.useState<DateRangeId>("30d")
  const [assistantAnswer, setAssistantAnswer] = React.useState<{ query: string; text: string } | null>(null)

  const activeSite = React.useMemo(
    () => sites.find((s) => s.id === activeSiteId) ?? sites[0],
    [sites, activeSiteId]
  )

  React.useEffect(() => {
    setAssistantAnswer(null)
  }, [activeSite.id, activeNav])

  React.useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      const target = e.target as HTMLElement | null
      if (target?.closest("input, textarea, select, [contenteditable=true]")) return
      if (e.metaKey || e.ctrlKey || e.altKey) return
      const key = e.key.toLowerCase()
      if (key === "d") setActiveNav("dashboard")
      else if (key === "v") setActiveNav("visitors")
      else if (key === "f") setActiveNav("funnels")
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  function handleCreateSite(name: string, domain: string) {
    const id = `site-${Date.now().toString(36)}`
    const template = INITIAL_SITES[0]
    const next: AnalyticsSite = {
      ...template,
      id,
      name,
      domain,
      projectId: `project_${id}`,
      onlineCount: 1,
      monthlyEvents: 0,
      events: [],
    }
    setSites((prev) => [...prev, next])
    setActiveSiteId(id)
    setActiveNav("dashboard")
    toast.add({ title: `Added ${name}`, description: domain, type: "success" })
  }

  function handleRenameSite(nextName: string) {
    setSites((prev) => prev.map((s) => (s.id === activeSite.id ? { ...s, name: nextName } : s)))
    toast.add({ title: "Project name updated", description: nextName, type: "success" })
  }

  function handleResetSiteData() {
    setSites((prev) =>
      prev.map((s) =>
        s.id === activeSite.id
          ? {
              ...s,
              onlineCount: 0,
              monthlyEvents: 0,
              totalVisitorsCount: 0,
              events: [],
              visitors: [],
            }
          : s
      )
    )
    toast.add({ title: "Project data reset", description: activeSite.domain, type: "success" })
  }

  function handleAsk(query: string) {
    const text = answerAnalyticsQuery(activeSite, rangeId, query)
    setAssistantAnswer({ query, text })
  }

  return (
    <TooltipProvider>
      <AppShell layout="inset" variant="page">
        <AnalyticsSidebar
          sites={sites}
          activeSite={activeSite}
          onSelectSite={setActiveSiteId}
          onCreateSite={handleCreateSite}
          activeNav={activeNav}
          onSelectNav={setActiveNav}
        />

        <AppShellMain surface="recessed">
          <div className="sticky top-0 z-20 flex h-12 items-center gap-2 border-b border-border/70 bg-surface-recessed px-4 lg:hidden">
            <AppShellTrigger />
            <ActivityIcon className="size-4 shrink-0 text-primary-text" />
            <span className="text-ui-lg font-semibold text-foreground">Beacon</span>
            <span className="ms-auto truncate text-ui-sm text-muted-foreground">{activeSite.domain}</span>
          </div>

          <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-5 px-4 pt-6 pb-24 sm:px-6 lg:px-8">
            {activeNav === "dashboard" && (
              <DashboardView site={activeSite} rangeId={rangeId} onRangeChange={setRangeId} />
            )}
            {activeNav === "visitors" && <VisitorsView site={activeSite} />}
            {activeNav === "funnels" && (
              <FunnelsView site={activeSite} rangeId={rangeId} onRangeChange={setRangeId} />
            )}
            {activeNav === "settings" && (
              <SettingsView
                site={activeSite}
                onRenameSite={handleRenameSite}
                onResetSiteData={handleResetSiteData}
              />
            )}
          </div>

          <AssistantDock
            placeholder="Ask Beacon..."
            answer={assistantAnswer}
            onClearAnswer={() => setAssistantAnswer(null)}
            onSubmit={handleAsk}
          />
        </AppShellMain>
      </AppShell>
    </TooltipProvider>
  )
}
