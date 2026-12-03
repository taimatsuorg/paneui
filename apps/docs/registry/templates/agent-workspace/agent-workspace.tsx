"use client"

import * as React from "react"

import {
  BotIcon,
  FolderIcon,
  MoonIcon,
  PanelRightIcon,
  PlusIcon,
  SettingsIcon,
  TerminalSquareIcon,
  XIcon,
} from "@paneui/ui/icons"
import { cn } from "@paneui/ui/lib/utils"
import { CommandPalette, type CommandPaletteItem } from "@paneui/ui/blocks/command-palette/command-palette"
import { BottomSheet, BottomSheetContent, BottomSheetTitle } from "@paneui/ui/components/bottom-sheet"
import { Button } from "@paneui/ui/components/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@paneui/ui/components/dialog"
import { Drawer, DrawerContent, DrawerTitle } from "@paneui/ui/components/drawer"
import { FileDiff } from "@paneui/ui/components/file-diff"
import { GeneratedAvatar } from "@paneui/ui/components/generated-avatar"
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
  type ResizablePanelGroupHandle,
} from "@paneui/ui/components/resizable"
import { useThemeToggle } from "@paneui/ui/components/theme-toggle"
import { TooltipProvider } from "@paneui/ui/components/tooltip"

import { ChatStage } from "./parts/chat-stage"
import { PreviewExpandedDialog } from "./parts/floating-previews"
import { WorkspaceDock, type DockTab } from "./parts/workspace-dock"
import {
  INITIAL_MCPS,
  INITIAL_SKILLS,
  SettingsSidebar,
  SettingsStage,
  type McpEntry,
  type SettingsSectionId,
  type SkillEntry,
} from "./parts/workspace-settings"
import { WorkspaceSidebar } from "./parts/workspace-sidebar"
import {
  DEMO_FILES,
  DEMO_FILE_CONTENTS,
  DEMO_TERMINAL_OUTPUT,
  HOSTS,
  INITIAL_AGENT_TABS,
  INITIAL_BOTS,
  INITIAL_PROJECTS,
  INITIAL_THREADS,
  MODELS,
  runDemoShell,
  type AccessMode,
  type AgentPreviewTab,
  type CustomBot,
  type DemoTerminalTab,
  type EditedFile,
  type RuntimeMode,
  type WorkspaceOutput,
  type WorkspaceProject,
  type WorkspaceSource,
  type WorkspaceThread,
} from "./parts/workspace-store"

const OUTPUT_TEMPLATES: Omit<WorkspaceOutput, "id">[] = [
  { title: "Contrast audit report.md", kind: "report", updatedLabel: "now" },
  { title: "Token patch notes.md", kind: "patch", updatedLabel: "now" },
  { title: "Staging verification.md", kind: "note", updatedLabel: "now" },
]

const SOURCE_TEMPLATES: Omit<WorkspaceSource, "id">[] = [
  { label: "docs.paneui.dev/tokens", kind: "web", url: "https://portal.staging.local/releases" },
  { label: "github.com/paneui/paneui/issues/422", kind: "github", url: "https://directory.staging.local/billing" },
  { label: "src/components/workspace-sidebar.tsx", kind: "file", filePath: "src/components/workspace-sidebar.tsx" },
]

const MOBILE_QUERY = "(max-width: 767.98px)"

function useIsMobile() {
  return React.useSyncExternalStore(
    (onChange) => {
      const mq = window.matchMedia(MOBILE_QUERY)
      mq.addEventListener("change", onChange)
      return () => mq.removeEventListener("change", onChange)
    },
    () => window.matchMedia(MOBILE_QUERY).matches,
    () => false,
  )
}

/**
 * Frontend-first multi-agent workspace with a unified sidebar (3x2 pinned bots,
 * bookmarks, chats, and agent tabs), parallel subagent timeline, toggleable floating
 * preview cards, and a resizable Terminal / Files / Browser dock.
 */
export function AgentWorkspace() {
  const { theme, setTheme, toggle: toggleTheme } = useThemeToggle()
  const mobile = useIsMobile()

  const [hostId, setHostId] = React.useState(HOSTS[0].id)
  const [bots, setBots] = React.useState<CustomBot[]>(INITIAL_BOTS)
  const [skills, setSkills] = React.useState<SkillEntry[]>(INITIAL_SKILLS)
  const [mcps, setMcps] = React.useState<McpEntry[]>(INITIAL_MCPS)
  const [activeBotId, setActiveBotId] = React.useState(INITIAL_BOTS[0].id)
  const [projects, setProjects] = React.useState<WorkspaceProject[]>(INITIAL_PROJECTS)
  const [expandedProjects, setExpandedProjects] = React.useState<Record<string, boolean>>(() =>
    Object.fromEntries(INITIAL_PROJECTS.map((p) => [p.id, p.defaultExpanded])),
  )
  const [threads, setThreads] = React.useState<WorkspaceThread[]>(INITIAL_THREADS)
  const [viewMode, setViewMode] = React.useState<"bot" | "thread">("thread")
  const [activeThreadId, setActiveThreadId] = React.useState<string | null>(INITIAL_THREADS[0].id)
  const [draftProjectId, setDraftProjectId] = React.useState<string | null>(INITIAL_PROJECTS[0].id)
  const [draftTitle, setDraftTitle] = React.useState("New Chat")
  const [editingTitle, setEditingTitle] = React.useState(false)
  const [showArchived, setShowArchived] = React.useState(false)
  const [splitPane, setSplitPane] = React.useState<{
    direction: "horizontal" | "vertical"
    kind: "bot" | "thread"
    id: string | null
    botId: string
  } | null>(null)

  const [agentTabs, setAgentTabs] = React.useState<AgentPreviewTab[]>(INITIAL_AGENT_TABS)
  const [focusedTabId, setFocusedTabId] = React.useState<string | null>(INITIAL_AGENT_TABS[0].id)
  const [expandedTab, setExpandedTab] = React.useState<AgentPreviewTab | null>(null)
  const [railPreference, setRailPreference] = React.useState<"auto" | "open" | "closed">("auto")

  const [sidebarOpen, setSidebarOpen] = React.useState(true)
  const [dockOpen, setDockOpen] = React.useState(false)
  const [dockTab, setDockTab] = React.useState<DockTab>("terminal")
  const [dockTabs, setDockTabs] = React.useState<DockTab[]>(["terminal", "explorer", "browser", "previews"])
  const [selectedFile, setSelectedFile] = React.useState<string | null>(DEMO_FILES[0])
  const [browserUrl, setBrowserUrl] = React.useState(INITIAL_AGENT_TABS[0].url)

  const [terminals, setTerminals] = React.useState<DemoTerminalTab[]>([
    { id: "term-1", title: "Terminal 1", output: DEMO_TERMINAL_OUTPUT },
  ])

  const [runtime, setRuntime] = React.useState<RuntimeMode>("local")
  const [accessMode, setAccessMode] = React.useState<AccessMode>("guard")
  const [model, setModel] = React.useState(MODELS[0].id)
  const [effort, setEffort] = React.useState("high")

  const [paletteOpen, setPaletteOpen] = React.useState(false)
  const [settingsOpen, setSettingsOpen] = React.useState(false)
  const [settingsSection, setSettingsSection] = React.useState<SettingsSectionId>("plugins")
  const [navDrawerOpen, setNavDrawerOpen] = React.useState(false)
  const [dockSheetOpen, setDockSheetOpen] = React.useState(false)
  const [reviewFiles, setReviewFiles] = React.useState<EditedFile[] | null>(null)

  const outerGroupRef = React.useRef<ResizablePanelGroupHandle>(null)
  const innerGroupRef = React.useRef<ResizablePanelGroupHandle>(null)
  const composerRef = React.useRef<HTMLTextAreaElement>(null)
  const streamTimerRef = React.useRef<number | undefined>(undefined)

  React.useEffect(() => () => window.clearTimeout(streamTimerRef.current), [])

  const activeHost = HOSTS.find((h) => h.id === hostId) ?? HOSTS[0]
  const activeBot = bots.find((b) => b.id === activeBotId) ?? bots[0]
  const activeThread = threads.find((t) => t.id === activeThreadId) ?? null
  const activeProjectId = viewMode === "bot" ? null : activeThread ? activeThread.projectId : draftProjectId
  const activeProject = projects.find((p) => p.id === activeProjectId) ?? null
  const archivedCount = React.useMemo(() => threads.filter((t) => t.archived).length, [threads])

  const threadPreviewTabs = React.useMemo(() => {
    if (!activeThread?.previewTabIds?.length) return []
    const allowed = new Set(activeThread.previewTabIds)
    return agentTabs.filter((tab) => allowed.has(tab.id))
  }, [activeThread, agentTabs])
  const isBrowsingPages = threadPreviewTabs.some((t) => t.status === "checking")
  const summaryOpen =
    railPreference === "open"
      ? true
      : railPreference === "closed"
        ? false
        : !mobile && isBrowsingPages
  const summaryRailVisible = !mobile && !dockOpen && summaryOpen

  const activeSubagents = React.useMemo(
    () =>
      activeThread
        ? activeThread.entries.flatMap((entry) => (entry.kind === "subagents" ? entry.tasks : []))
        : [],
    [activeThread],
  )
  const activeOutputs = activeThread?.outputs ?? []
  const activeSources = activeThread?.sources ?? []

  const selectThread = React.useCallback((threadId: string) => {
    setViewMode("thread")
    setActiveThreadId(threadId)
    setEditingTitle(false)
    setRailPreference("auto")
    setThreads((prev) =>
      prev.map((t) => {
        if (t.id !== threadId) return t
        setActiveBotId(t.botId)
        setDraftProjectId(t.projectId)
        if (t.projectId) {
          setExpandedProjects((exp) => (exp[t.projectId!] ? exp : { ...exp, [t.projectId!]: true }))
        }
        return { ...t, unread: false }
      }),
    )
    setNavDrawerOpen(false)
  }, [])

  const handleSelectBot = React.useCallback(
    (botId: string) => {
      setViewMode("bot")
      setActiveBotId(botId)
      setSettingsOpen(false)
      setEditingTitle(false)
      setNavDrawerOpen(false)
      const bot = bots.find((b) => b.id === botId)
      if (bot) setModel(bot.defaultModel)
      const match = threads.find((t) => !t.archived && t.botId === botId && t.projectId === null)
      if (match) {
        setActiveThreadId(match.id)
      } else {
        setActiveThreadId(null)
        setDraftProjectId(null)
        setDraftTitle("New Chat")
      }
      setRailPreference("auto")
    },
    [bots, threads],
  )

  const handleTogglePinBot = React.useCallback((botId: string) => {
    setBots((prev) =>
      prev.map((b) => {
        if (b.id !== botId) return b
        if (!b.pinned && prev.filter((item) => item.pinned).length >= 6) return b
        return { ...b, pinned: !b.pinned }
      }),
    )
  }, [])

  const handleRenameBot = React.useCallback((botId: string, name: string) => {
    setBots((prev) => prev.map((b) => (b.id === botId ? { ...b, name } : b)))
  }, [])

  const handleRenameThread = React.useCallback((threadId: string, title: string) => {
    setThreads((prev) => prev.map((t) => (t.id === threadId ? { ...t, title } : t)))
  }, [])

  const handleTogglePinThread = React.useCallback((threadId: string) => {
    setThreads((prev) => prev.map((t) => (t.id === threadId ? { ...t, pinned: !t.pinned } : t)))
  }, [])

  const handleArchiveThread = React.useCallback(
    (threadId: string) => {
      const target = threads.find((t) => t.id === threadId)
      const nextArchived = !target?.archived
      setThreads((prev) =>
        prev.map((t) => (t.id === threadId ? { ...t, archived: nextArchived } : t)),
      )
      if (threadId === activeThreadId && nextArchived) {
        const fallback = threads.find((t) => t.id !== threadId && !t.archived) ?? null
        setActiveThreadId(fallback?.id ?? null)
        setDraftProjectId(fallback?.projectId ?? null)
        setEditingTitle(false)
      }
      if (nextArchived) {
        setSplitPane((curr) => (curr?.kind === "thread" && curr.id === threadId ? null : curr))
      }
    },
    [threads, activeThreadId],
  )

  const handleChangeProjectBranch = React.useCallback((projectId: string, branch: string) => {
    setProjects((prev) => prev.map((p) => (p.id === projectId ? { ...p, branch } : p)))
  }, [])

  const handleToggleSkill = React.useCallback((id: string, checked: boolean) => {
    setSkills((prev) => prev.map((s) => (s.id === id ? { ...s, enabled: checked } : s)))
  }, [])

  const handleToggleMcp = React.useCallback((id: string, checked: boolean) => {
    setMcps((prev) => prev.map((m) => (m.id === id ? { ...m, enabled: checked } : m)))
  }, [])

  const handleImportSkill = React.useCallback(() => {
    setSkills((prev) => [
      {
        id: `skill-custom-${prev.length + 1}`,
        title: `Workspace Lint Probe ${prev.length - INITIAL_SKILLS.length + 1}`,
        description: "Validate semantic token usage and contrast ratios across workspace diffs.",
        enabled: true,
        chipTone: "primary",
        chipIcon: "code",
      },
      ...prev,
    ])
  }, [])

  const handleImportMcp = React.useCallback(() => {
    setMcps((prev) => [
      {
        id: `mcp-custom-${prev.length + 1}`,
        title: `Docs Registry MCP ${prev.length - INITIAL_MCPS.length + 1}`,
        endpoint: "http://127.0.0.1:4120/mcp",
        description: "Expose live component APIs and registry metadata over local HTTP.",
        enabled: true,
        chipTone: "neutral",
        chipIcon: "plug",
      },
      ...prev,
    ])
  }, [])

  const startNewChat = React.useCallback((projectId: string | null = null) => {
    setViewMode("thread")
    setDraftProjectId(projectId)
    setDraftTitle("New Chat")
    setEditingTitle(false)
    if (projectId) {
      setExpandedProjects((prev) => ({ ...prev, [projectId]: true }))
    }
    setActiveThreadId(null)
    setRailPreference("auto")
    setNavDrawerOpen(false)
    requestAnimationFrame(() => composerRef.current?.focus())
  }, [])

  const handleSplit = React.useCallback(
    (direction: "horizontal" | "vertical", target?: { kind: "bot" | "thread"; id: string }) => {
      const targetKind = target ? target.kind : viewMode
      const targetId = target ? target.id : targetKind === "bot" ? activeBotId : activeThreadId
      const targetThread = targetKind === "thread" ? threads.find((t) => t.id === targetId) : null
      setSplitPane({
        direction,
        kind: targetKind,
        id: targetId,
        botId: targetKind === "bot" ? (targetId ?? activeBotId) : (targetThread?.botId ?? activeBotId),
      })
    },
    [viewMode, activeBotId, activeThreadId, threads],
  )

  const handleReplaceWithNew = React.useCallback(
    (target?: { kind: "bot" | "thread"; id: string }) => {
      if (target?.kind === "bot") {
        setViewMode("bot")
        setActiveBotId(target.id)
        setActiveThreadId(null)
        setDraftProjectId(null)
        setDraftTitle("New Chat")
        setEditingTitle(false)
        requestAnimationFrame(() => composerRef.current?.focus())
        return
      }
      if (target?.kind === "thread") {
        const match = threads.find((t) => t.id === target.id)
        startNewChat(match?.projectId ?? null)
        return
      }
      if (viewMode === "bot") {
        setActiveThreadId(null)
        setDraftProjectId(null)
        setDraftTitle("New Chat")
        setEditingTitle(false)
        requestAnimationFrame(() => composerRef.current?.focus())
        return
      }
      startNewChat(activeProjectId)
    },
    [viewMode, activeProjectId, threads, startNewChat],
  )

  const handleCopyEntity = React.useCallback(
    (target: { kind: "bot" | "thread"; id: string }, mode: "title" | "link" | "summary") => {
      if (typeof window === "undefined") return
      if (target.kind === "bot") {
        const bot = bots.find((b) => b.id === target.id)
        const text =
          mode === "link"
            ? `${window.location.origin}/templates/agent-workspace/?bot=${encodeURIComponent(target.id)}`
            : (bot?.name ?? "")
        void navigator.clipboard?.writeText(text)?.catch(() => {})
        return
      }
      const thread = threads.find((t) => t.id === target.id)
      if (!thread) return
      const text =
        mode === "link"
          ? `${window.location.origin}/templates/agent-workspace/?thread=${encodeURIComponent(thread.id)}`
          : mode === "summary"
            ? `# ${thread.title}\n\n- Entries: ${thread.entries.length}\n- Sources: ${thread.sources?.length ?? 0}`
            : thread.title
      void navigator.clipboard?.writeText(text)?.catch(() => {})
    },
    [bots, threads],
  )

  const handleToggleProject = React.useCallback((projectId: string) => {
    setExpandedProjects((prev) => ({ ...prev, [projectId]: !prev[projectId] }))
  }, [])

  const handleSetAllProjectsExpanded = React.useCallback(
    (expanded: boolean) => {
      setExpandedProjects(Object.fromEntries(projects.map((p) => [p.id, expanded])))
    },
    [projects],
  )

  const handleAddProject = React.useCallback(() => {
    const idx = projects.length + 1
    const created: WorkspaceProject = {
      id: `proj-custom-${Date.now().toString(36)}`,
      name: `workspace-${idx}`,
      path: `~/dev/workspace-${idx}`,
      branch: "main",
      branches: ["main", "dev"],
      defaultExpanded: true,
    }
    setProjects((prev) => [...prev, created])
    setExpandedProjects((prev) => ({ ...prev, [created.id]: true }))
  }, [projects.length])

  const revealTab = React.useCallback((tabId: string) => {
    setFocusedTabId(tabId)
    setRailPreference("open")
    setDockOpen(false)
  }, [])

  const handleCloseTab = React.useCallback(
    (tabId: string) => {
      setAgentTabs((prev) => prev.filter((t) => t.id !== tabId))
      if (focusedTabId === tabId) setFocusedTabId(null)
      if (expandedTab?.id === tabId) setExpandedTab(null)
    },
    [focusedTabId, expandedTab],
  )

  const handleOpenDock = React.useCallback(
    (tab: DockTab) => {
      setDockTab(tab)
      if (!dockTabs.includes(tab)) {
        setDockTabs((prev) => [...prev, tab])
      }
      if (mobile) {
        setDockSheetOpen(true)
        return
      }
      setDockOpen(true)
    },
    [dockTabs, mobile],
  )

  const handleToggleSummary = React.useCallback(() => {
    if (!mobile && dockOpen) {
      setDockOpen(false)
      setRailPreference("open")
      return
    }
    setRailPreference(summaryOpen ? "closed" : "open")
  }, [mobile, dockOpen, summaryOpen])

  const handleRevealFile = React.useCallback(
    (path: string) => {
      setSelectedFile(path)
      handleOpenDock("explorer")
    },
    [handleOpenDock],
  )

  const handleCreateOutput = React.useCallback(() => {
    if (!activeThreadId) return
    setThreads((prev) =>
      prev.map((t) => {
        if (t.id !== activeThreadId) return t
        const existing = t.outputs ?? []
        const template = OUTPUT_TEMPLATES[existing.length % OUTPUT_TEMPLATES.length]
        const created: WorkspaceOutput = { id: `out-${Date.now().toString(36)}`, ...template }
        return { ...t, outputs: [created, ...existing] }
      }),
    )
  }, [activeThreadId])

  const handleRemoveOutput = React.useCallback(
    (outputId: string) => {
      if (!activeThreadId) return
      setThreads((prev) =>
        prev.map((t) =>
          t.id === activeThreadId
            ? { ...t, outputs: (t.outputs ?? []).filter((o) => o.id !== outputId) }
            : t,
        ),
      )
    },
    [activeThreadId],
  )

  const handleOpenOutput = React.useCallback(() => {
    handleOpenDock("explorer")
  }, [handleOpenDock])

  const handleAddSource = React.useCallback(() => {
    if (!activeThreadId) return
    setThreads((prev) =>
      prev.map((t) => {
        if (t.id !== activeThreadId) return t
        const existing = t.sources ?? []
        const template = SOURCE_TEMPLATES[existing.length % SOURCE_TEMPLATES.length]
        const created: WorkspaceSource = { id: `src-${Date.now().toString(36)}`, ...template }
        return { ...t, sources: [...existing, created] }
      }),
    )
  }, [activeThreadId])

  const handleOpenSource = React.useCallback(
    (source: WorkspaceSource) => {
      if (source.filePath) {
        handleRevealFile(source.filePath)
        return
      }
      if (source.url) {
        setBrowserUrl(source.url)
        handleOpenDock("browser")
      }
    },
    [handleRevealFile, handleOpenDock],
  )

  const handleSubmitPrompt = React.useCallback(
    (text: string) => {
      const targetId = activeThreadId ?? `thread-${Date.now().toString(36)}`
      const userEntryId = `u-${Date.now().toString(36)}`
      const modelInfo = MODELS.find((m) => m.id === model) ?? MODELS[0]
      const wantsBrowse = /\/preview|\b(browse|page|staging)\b|https?:\/\//i.test(text)
      const liveTabId = wantsBrowse ? `tab-live-${Date.now().toString(36)}` : null

      if (liveTabId) {
        const liveTab: AgentPreviewTab = {
          id: liveTabId,
          title: "Live Staging Check",
          url: "https://staging.local/audit",
          kind: "portal",
          provider: activeBot.provider,
          modelLabel: modelInfo.name,
          status: "checking",
        }
        setAgentTabs((prev) => [liveTab, ...prev])
        setFocusedTabId(liveTabId)
        setRailPreference("auto")
      }

      if (!activeThreadId) {
        const created: WorkspaceThread = {
          id: targetId,
          botId: activeBotId,
          projectId: viewMode === "bot" ? null : draftProjectId,
          title: draftTitle !== "New Chat" ? draftTitle : text.slice(0, 48),
          updatedLabel: "now",
          updatedAtLabel: "Updated just now",
          running: true,
          ...(liveTabId ? { previewTabIds: [liveTabId] } : {}),
          entries: [{ id: userEntryId, kind: "user", text }],
        }
        setThreads((prev) => [created, ...prev])
        if (viewMode === "bot") {
          setActiveThreadId(targetId)
        } else {
          selectThread(targetId)
        }
      } else {
        setThreads((prev) =>
          prev.map((t) =>
            t.id === targetId
              ? {
                  ...t,
                  running: true,
                  ...(liveTabId ? { previewTabIds: [...(t.previewTabIds ?? []), liveTabId] } : {}),
                  entries: [...t.entries, { id: userEntryId, kind: "user", text }],
                }
              : t,
          ),
        )
      }

      window.clearTimeout(streamTimerRef.current)
      streamTimerRef.current = window.setTimeout(() => {
        if (liveTabId) {
          setAgentTabs((prev) => prev.map((tab) => (tab.id === liveTabId ? { ...tab, status: "ready" } : tab)))
          setRailPreference((prev) => (prev === "auto" ? "open" : prev))
        }
        setThreads((prev) =>
          prev.map((t) =>
            t.id === targetId
              ? {
                  ...t,
                  running: false,
                  entries: [
                    ...t.entries,
                    {
                      id: `a-${Date.now().toString(36)}`,
                      kind: "assistant",
                      at: Date.now(),
                      text: `Completed inspection with **${modelInfo.name}** (${effort} effort, ${runtime} runtime). All token contrast and layout checks passed cleanly.`,
                    },
                  ],
                }
              : t,
          ),
        )
      }, 900)
    },
    [
      activeThreadId,
      activeBot.provider,
      activeBotId,
      viewMode,
      draftProjectId,
      draftTitle,
      model,
      effort,
      runtime,
      selectThread,
    ],
  )

  const handleStopStream = React.useCallback(() => {
    window.clearTimeout(streamTimerRef.current)
    if (!activeThreadId) return
    setThreads((prev) => prev.map((t) => (t.id === activeThreadId ? { ...t, running: false } : t)))
  }, [activeThreadId])

  const handleUndoEdits = React.useCallback(
    (entryId: string) => {
      if (!activeThreadId) return
      setThreads((prev) =>
        prev.map((t) =>
          t.id === activeThreadId
            ? {
                ...t,
                entries: t.entries.map((e) => (e.id === entryId && e.kind === "edits" ? { ...e, undone: true } : e)),
              }
            : t,
        ),
      )
    },
    [activeThreadId],
  )

  const handleForkThread = React.useCallback(
    (entryId: string, summary: string) => {
      const id = `thread-fork-${Date.now().toString(36)}`
      const cleanSummary = summary.replace(/[*`_#]+/g, "").trim()
      const sourceEntries = activeThread?.entries ?? []
      const cutIdx = sourceEntries.findIndex((e) => e.id === entryId)
      const slice = cutIdx >= 0 ? sourceEntries.slice(0, cutIdx + 1) : sourceEntries
      const clonedEntries = slice.map((entry, idx) => {
        if (entry.kind === "subagents") {
          return { ...entry, id: `${id}-e-${idx}`, tasks: entry.tasks.map((task) => ({ ...task })) }
        }
        if (entry.kind === "edits") {
          return { ...entry, id: `${id}-e-${idx}`, files: entry.files.map((file) => ({ ...file })) }
        }
        return { ...entry, id: `${id}-e-${idx}` }
      })
      const forked: WorkspaceThread = {
        id,
        botId: activeBotId,
        projectId: viewMode === "bot" ? null : (activeThread?.projectId ?? draftProjectId),
        parentId: activeThread ? (activeThread.parentId ?? activeThread.id) : undefined,
        title: `Follow-up: ${cleanSummary.slice(0, 32)}`,
        updatedLabel: "now",
        updatedAtLabel: "Updated just now",
        ...(activeThread?.previewTabIds ? { previewTabIds: [...activeThread.previewTabIds] } : {}),
        ...(activeThread?.outputs ? { outputs: activeThread.outputs.map((o) => ({ ...o })) } : {}),
        ...(activeThread?.sources ? { sources: activeThread.sources.map((s) => ({ ...s })) } : {}),
        entries: clonedEntries,
      }
      setThreads((prev) => [forked, ...prev])
      selectThread(id)
    },
    [activeBotId, activeThread, draftProjectId, selectThread, viewMode],
  )

  const openSettings = React.useCallback(
    (section?: SettingsSectionId) => {
      if (section) setSettingsSection(section)
      setSettingsOpen(true)
      setNavDrawerOpen(false)
      if (!mobile) {
        outerGroupRef.current?.expand("sidebar")
      }
    },
    [mobile],
  )

  // Keyboard shortcuts: Cmd+K palette, Cmd+, settings, Cmd+N new chat, Cmd+B sidebar, Cmd+J dock, Esc exits settings
  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && settingsOpen && !paletteOpen && !expandedTab && reviewFiles === null) {
        e.preventDefault()
        setSettingsOpen(false)
        return
      }
      if (!(e.metaKey || e.ctrlKey) || e.altKey) return
      const key = e.key.toLowerCase()
      if (key === "k") {
        e.preventDefault()
        setPaletteOpen((v) => !v)
      } else if (key === ",") {
        e.preventDefault()
        if (settingsOpen) setSettingsOpen(false)
        else openSettings()
      } else if (key === "n") {
        e.preventDefault()
        setSettingsOpen(false)
        startNewChat(activeProjectId)
      } else if (key === "b") {
        e.preventDefault()
        if (mobile) setNavDrawerOpen((v) => !v)
        else if (sidebarOpen) outerGroupRef.current?.collapse("sidebar")
        else outerGroupRef.current?.expand("sidebar")
      } else if (key === "j") {
        e.preventDefault()
        if (mobile) setDockSheetOpen((v) => !v)
        else if (dockOpen) setDockOpen(false)
        else handleOpenDock(dockTab)
      } else if (e.ctrlKey && !e.metaKey && key === "d") {
        e.preventDefault()
        handleSplit(e.shiftKey ? "vertical" : "horizontal")
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [
    mobile,
    sidebarOpen,
    dockOpen,
    dockTab,
    activeProjectId,
    settingsOpen,
    paletteOpen,
    expandedTab,
    reviewFiles,
    openSettings,
    startNewChat,
    handleOpenDock,
    handleSplit,
  ])

  const paletteItems = React.useMemo<CommandPaletteItem[]>(
    () => [
      {
        id: "new-project-chat",
        label: "New Project Chat",
        group: "Actions",
        shortcut: ["⌘", "N"],
        icon: PlusIcon,
        onSelect: () => {
          setSettingsOpen(false)
          startNewChat(activeProjectId ?? projects[0]?.id ?? null)
        },
      },
      {
        id: "new-standalone-chat",
        label: "New Standalone Chat",
        group: "Actions",
        icon: BotIcon,
        onSelect: () => {
          setSettingsOpen(false)
          startNewChat(null)
        },
      },
      {
        id: "open-settings",
        label: settingsOpen ? "Back to workspace" : "Open Settings",
        group: "Panels",
        shortcut: ["⌘", ","],
        icon: SettingsIcon,
        onSelect: () => {
          if (settingsOpen) setSettingsOpen(false)
          else openSettings()
        },
      },
      {
        id: "toggle-previews",
        label: summaryOpen ? "Hide summary & previews" : "Show summary & previews",
        group: "Panels",
        icon: PanelRightIcon,
        onSelect: handleToggleSummary,
      },
      {
        id: "open-terminal",
        label: "Open Terminal Dock",
        group: "Panels",
        shortcut: ["⌘", "J"],
        icon: TerminalSquareIcon,
        onSelect: () => {
          setSettingsOpen(false)
          handleOpenDock("terminal")
        },
      },
      {
        id: "open-files",
        label: "Open Workspace Files",
        group: "Panels",
        icon: FolderIcon,
        onSelect: () => {
          setSettingsOpen(false)
          handleOpenDock("explorer")
        },
      },
      {
        id: "toggle-theme",
        label: "Toggle dark mode",
        group: "Appearance",
        icon: MoonIcon,
        onSelect: () => toggleTheme(),
      },
      ...threads
        .filter((t) => !t.archived)
        .map((t) => ({
        id: `thread:${t.id}`,
        label: t.title,
        group: t.projectId ? "Projects" : "Chats",
        icon: BotIcon,
        onSelect: () => {
          setSettingsOpen(false)
          selectThread(t.id)
        },
      })),
    ],
    [
      threads,
      projects,
      activeProjectId,
      summaryOpen,
      settingsOpen,
      openSettings,
      startNewChat,
      handleToggleSummary,
      handleOpenDock,
      toggleTheme,
      selectThread,
    ],
  )

  const sidebarNode = settingsOpen ? (
    <SettingsSidebar
      activeSection={settingsSection}
      onSelectSection={(sec) => {
        setSettingsSection(sec)
        if (mobile) setNavDrawerOpen(false)
      }}
      onBack={() => setSettingsOpen(false)}
      onHideSidebar={mobile ? undefined : () => outerGroupRef.current?.collapse("sidebar")}
    />
  ) : (
    <WorkspaceSidebar
      hosts={HOSTS}
      activeHost={activeHost}
      onSelectHost={setHostId}
      bots={bots}
      activeBotId={activeBotId}
      viewMode={viewMode}
      onSelectBot={handleSelectBot}
      onTogglePinBot={handleTogglePinBot}
      onRenameBot={(botId) => {
        handleSelectBot(botId)
        setEditingTitle(true)
      }}
      projects={projects}
      expandedProjects={expandedProjects}
      activeProjectId={activeProjectId}
      onToggleProject={handleToggleProject}
      onSetAllProjectsExpanded={handleSetAllProjectsExpanded}
      onAddProject={handleAddProject}
      onOpenProjectFiles={() => handleOpenDock("explorer")}
      threads={threads}
      activeThreadId={activeThreadId}
      showArchived={showArchived}
      archivedCount={archivedCount}
      onToggleShowArchived={() => setShowArchived((v) => !v)}
      onSelectThread={(id) => selectThread(id)}
      onRenameThread={(threadId) => {
        selectThread(threadId)
        setEditingTitle(true)
      }}
      onTogglePinThread={handleTogglePinThread}
      onArchiveThread={handleArchiveThread}
      onSplitRight={(target) => handleSplit("horizontal", target)}
      onSplitDown={(target) => handleSplit("vertical", target)}
      onReplaceWithNew={(target) => handleReplaceWithNew(target)}
      onCopyEntity={handleCopyEntity}
      onNewChat={startNewChat}
      onOpenSettings={() => openSettings()}
      onHideSidebar={mobile ? undefined : () => outerGroupRef.current?.collapse("sidebar")}
      onOpenPalette={() => setPaletteOpen(true)}
      onToggleTheme={() => toggleTheme()}
    />
  )

  const dockNode = (compact = false) => (
    <WorkspaceDock
      tab={dockTab}
      onTabChange={setDockTab}
      tabs={dockTabs}
      onTabsChange={setDockTabs}
      onCollapse={() => {
        if (compact) {
          setDockSheetOpen(false)
        } else {
          setDockOpen(false)
        }
      }}
      terminals={terminals}
      onRunCommand={(tabId, command) => {
        if (command === "clear") {
          setTerminals((prev) => prev.map((t) => (t.id === tabId ? { ...t, output: "" } : t)))
          return
        }
        const reply = runDemoShell(command)
        setTerminals((prev) =>
          prev.map((t) => (t.id === tabId ? { ...t, output: `${t.output}$ ${command}\n${reply}` } : t)),
        )
      }}
      onAddTerminal={() => {
        const nextIdx = terminals.length + 1
        setTerminals((prev) => [
          ...prev,
          { id: `term-${Date.now().toString(36)}`, title: `Terminal ${nextIdx}`, output: DEMO_TERMINAL_OUTPUT },
        ])
      }}
      onCloseTerminal={(tabId) => {
        setTerminals((prev) => (prev.length > 1 ? prev.filter((t) => t.id !== tabId) : prev))
      }}
      onClearTerminal={(tabId) => {
        setTerminals((prev) => prev.map((t) => (t.id === tabId ? { ...t, output: "" } : t)))
      }}
      files={DEMO_FILES}
      fileContents={DEMO_FILE_CONTENTS}
      selectedFile={selectedFile}
      onSelectFile={setSelectedFile}
      browserUrl={browserUrl}
      agentTabs={agentTabs}
      onExpandAgentTab={setExpandedTab}
      compact={compact}
    />
  )

  const stageNode = (
    <ChatStage
      sidebarOpen={sidebarOpen}
      onShowSidebar={() => outerGroupRef.current?.expand("sidebar")}
      onOpenMobileNav={mobile ? () => setNavDrawerOpen(true) : undefined}
      viewMode={viewMode}
      activeBot={activeBot}
      activeProject={activeProject}
      thread={activeThread}
      draftTitle={draftTitle}
      editingTitle={editingTitle}
      onEditingTitleChange={setEditingTitle}
      onRenameBot={handleRenameBot}
      onRenameThread={handleRenameThread}
      onRenameDraft={setDraftTitle}
      onTogglePinBot={handleTogglePinBot}
      onTogglePinThread={handleTogglePinThread}
      onArchiveThread={handleArchiveThread}
      onChangeProjectBranch={handleChangeProjectBranch}
      onSplitRight={() => handleSplit("horizontal")}
      onSplitDown={() => handleSplit("vertical")}
      onReplaceWithNew={() => handleReplaceWithNew()}
      skills={skills}
      mcps={mcps}
      onToggleSkill={handleToggleSkill}
      onToggleMcp={handleToggleMcp}
      onOpenPluginsSettings={() => openSettings("plugins")}
      agentTabs={threadPreviewTabs}
      focusedTabId={focusedTabId}
      outputs={activeOutputs}
      subagents={activeSubagents}
      sources={activeSources}
      summaryOpen={summaryOpen}
      summaryRailVisible={summaryRailVisible}
      dockOpen={dockOpen}
      onToggleSummary={handleToggleSummary}
      onToggleDock={() => {
        if (mobile) setDockSheetOpen((v) => !v)
        else setDockOpen((v) => !v)
      }}
      onOpenDock={handleOpenDock}
      onFocusTab={revealTab}
      onExpandTab={(tab) => setExpandedTab(tab)}
      onCloseTab={handleCloseTab}
      onExpandSnapshot={(snap) =>
        setExpandedTab({
          id: snap.id,
          title: snap.title,
          url: snap.url,
          kind: snap.kind,
          provider: activeBot.provider,
          modelLabel: MODELS.find((m) => m.id === model)?.name ?? "GPT-5.4",
          status: "ready",
        })
      }
      onCreateOutput={handleCreateOutput}
      onRemoveOutput={handleRemoveOutput}
      onOpenOutput={handleOpenOutput}
      onAddSource={handleAddSource}
      onOpenSource={handleOpenSource}
      onUndoEdits={handleUndoEdits}
      onReviewEdits={(files) => setReviewFiles(files)}
      onRevealFile={handleRevealFile}
      onForkThread={handleForkThread}
      runtime={runtime}
      onRuntimeChange={setRuntime}
      accessMode={accessMode}
      onAccessModeChange={setAccessMode}
      model={model}
      onModelChange={setModel}
      effort={effort}
      onEffortChange={setEffort}
      onSubmitPrompt={handleSubmitPrompt}
      onStop={handleStopStream}
      composerRef={composerRef}
    />
  )

  const settingsStageNode = (
    <SettingsStage
      section={settingsSection}
      onSelectSection={setSettingsSection}
      onBack={() => setSettingsOpen(false)}
      sidebarOpen={sidebarOpen}
      onShowSidebar={() => outerGroupRef.current?.expand("sidebar")}
      onOpenMobileNav={mobile ? () => setNavDrawerOpen(true) : undefined}
      hosts={HOSTS}
      activeHost={activeHost}
      onSelectHost={setHostId}
      bots={bots}
      onTogglePinBot={handleTogglePinBot}
      projects={projects}
      onAddProject={handleAddProject}
      skills={skills}
      mcps={mcps}
      onToggleSkill={handleToggleSkill}
      onToggleMcp={handleToggleMcp}
      onImportSkill={handleImportSkill}
      onImportMcp={handleImportMcp}
      runtime={runtime}
      onRuntimeChange={setRuntime}
      accessMode={accessMode}
      onAccessModeChange={setAccessMode}
      model={model}
      onModelChange={setModel}
      effort={effort}
      onEffortChange={setEffort}
      theme={theme ?? "light"}
      onSelectTheme={(next) => setTheme(next)}
    />
  )

  const splitThread =
    splitPane?.kind === "thread" ? (threads.find((t) => t.id === splitPane.id) ?? null) : null
  const splitBot = bots.find((b) => b.id === (splitPane?.botId ?? activeBotId)) ?? activeBot
  const splitProject =
    splitPane?.kind === "thread" && splitThread?.projectId
      ? (projects.find((p) => p.id === splitThread.projectId) ?? null)
      : null

  const splitPaneNode = splitPane ? (
    <div
      data-slot="split-pane"
      data-split-direction={splitPane.direction}
      className="flex h-full min-h-0 flex-col bg-background"
    >
      <header className="flex h-11 shrink-0 items-center justify-between gap-2 border-b border-border px-3">
        <div className="flex min-w-0 items-center gap-1.5">
          {splitPane.kind === "bot" ? (
            <>
              <GeneratedAvatar seed={splitBot.avatarSeed} variant="ghost" size="xs" />
              <span className="truncate text-ui font-medium text-foreground">{splitBot.name}</span>
            </>
          ) : splitProject ? (
            <>
              <span className="hidden shrink-0 text-ui text-muted-foreground sm:inline">{splitProject.name} /</span>
              <span className="truncate text-ui font-medium text-foreground">
                {splitThread?.title ?? "New Chat"}
              </span>
            </>
          ) : (
            <span className="truncate text-ui font-medium text-foreground">
              {splitThread?.title ?? "New Chat"}
            </span>
          )}
        </div>
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label="Close split pane"
          data-slot="close-split-pane-btn"
          onClick={() => setSplitPane(null)}
          className="text-muted-foreground"
        >
          <XIcon />
        </Button>
      </header>
      <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto p-5">
        {splitThread ? (
          <>
            <p className="text-ui-xs text-muted-foreground">
              Split preview · {splitThread.entries.length} entries
            </p>
            {splitThread.entries.map((entry) =>
              entry.kind === "user" || entry.kind === "assistant" ? (
                <div
                  key={entry.id}
                  className={cn(
                    "rounded-xl px-3.5 py-2.5 text-ui",
                    entry.kind === "user"
                      ? "self-end bg-fill-hover text-foreground"
                      : "bg-card text-foreground shadow-border",
                  )}
                >
                  {entry.text}
                </div>
              ) : null,
            )}
          </>
        ) : (
          <div className="flex flex-1 flex-col items-center justify-center gap-2 text-center">
            <GeneratedAvatar seed={splitBot.avatarSeed} variant="ghost" size="md" />
            <p className="text-ui font-medium text-foreground">{splitBot.name}</p>
            <p className="text-ui-xs text-muted-foreground">{splitBot.role}</p>
          </div>
        )}
      </div>
    </div>
  ) : null

  return (
    <TooltipProvider>
      <h1 className="sr-only">{settingsOpen ? "Workspace Settings" : activeThread?.title ?? "Agent Workspace"}</h1>
      {mobile ? (
        <div className="flex h-dvh w-full flex-col overflow-hidden bg-shell text-foreground">
          <div className="min-h-0 flex-1 overflow-hidden">{settingsOpen ? settingsStageNode : stageNode}</div>
          <Drawer side="left" open={navDrawerOpen} onOpenChange={setNavDrawerOpen}>
            <DrawerContent showClose={false} className="w-76 p-0">
              <DrawerTitle className="sr-only">{settingsOpen ? "Settings navigation" : "Workspace navigation"}</DrawerTitle>
              {sidebarNode}
            </DrawerContent>
          </Drawer>
          <BottomSheet open={dockSheetOpen} onOpenChange={setDockSheetOpen} snapPoints={[0.62, 0.92]}>
            <BottomSheetContent className="max-w-none">
              <BottomSheetTitle className="sr-only">Workspace tools</BottomSheetTitle>
              <div className="min-h-0 flex-1">{dockNode(true)}</div>
            </BottomSheetContent>
          </BottomSheet>
        </div>
      ) : (
        <div className="flex h-dvh w-full overflow-hidden bg-shell text-foreground">
          <ResizablePanelGroup
            direction="horizontal"
            autoSaveId="agent-workspace-v3-shell"
            handleRef={outerGroupRef}
            className="min-w-0 flex-1"
          >
            <ResizablePanel
              id="sidebar"
              defaultSize="252px"
              minSize="220px"
              maxSize="340px"
              collapsible
              onCollapsedChange={(c) => setSidebarOpen(!c)}
            >
              {sidebarNode}
            </ResizablePanel>
            <ResizableHandle variant="hidden" />
            <ResizablePanel id="stage-shell" minSize={50}>
              <div className={cn("flex h-full min-h-0 overflow-hidden bg-background", sidebarOpen && "border-s border-border")}>
                {settingsOpen ? (
                  settingsStageNode
                ) : (
                  <ResizablePanelGroup
                    direction="horizontal"
                    autoSaveId="agent-workspace-v3-content"
                    handleRef={innerGroupRef}
                  >
                    <ResizablePanel id="chat-stage" minSize="380px">
                      {splitPane && splitPaneNode ? (
                        <ResizablePanelGroup direction={splitPane.direction} className="min-h-0 flex-1">
                          <ResizablePanel id="primary-stage" minSize={30}>
                            {stageNode}
                          </ResizablePanel>
                          <ResizableHandle />
                          <ResizablePanel id="split-stage" defaultSize={45} minSize={25}>
                            {splitPaneNode}
                          </ResizablePanel>
                        </ResizablePanelGroup>
                      ) : (
                        stageNode
                      )}
                    </ResizablePanel>
                    {dockOpen && <ResizableHandle />}
                    {dockOpen && (
                      <ResizablePanel
                        id="dock"
                        defaultSize={40}
                        minSize="300px"
                        collapsible
                        onCollapsedChange={(c) => {
                          if (c) setDockOpen(false)
                        }}
                      >
                        {dockNode(false)}
                      </ResizablePanel>
                    )}
                  </ResizablePanelGroup>
                )}
              </div>
            </ResizablePanel>
          </ResizablePanelGroup>
        </div>
      )}

      <CommandPalette
        items={paletteItems}
        open={paletteOpen}
        onOpenChange={setPaletteOpen}
        placeholder="Search chats, previews and panels…"
      />

      <PreviewExpandedDialog
        tab={expandedTab}
        onClose={() => setExpandedTab(null)}
        onOpenInDockBrowser={(tab) => {
          setBrowserUrl(tab.url)
          handleOpenDock("browser")
        }}
      />

      <Dialog open={reviewFiles !== null} onOpenChange={(open) => !open && setReviewFiles(null)}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>Review changes</DialogTitle>
            <DialogDescription>
              {reviewFiles?.length ?? 0} {reviewFiles?.length === 1 ? "file" : "files"} edited in this turn.
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col gap-3">
            {reviewFiles?.map((f) => (
              <FileDiff
                key={f.path}
                filename={f.path}
                oldFile={f.oldText}
                newFile={f.newText}
                diffStyleToggle
                defaultOpen
                maxHeight={380}
              />
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </TooltipProvider>
  )
}
