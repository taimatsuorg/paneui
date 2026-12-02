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
} from "@paneui/ui/icons"
import { cn } from "@paneui/ui/lib/utils"
import { CommandPalette, type CommandPaletteItem } from "@paneui/ui/blocks/command-palette/command-palette"
import { BottomSheet, BottomSheetContent, BottomSheetTitle } from "@paneui/ui/components/bottom-sheet"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@paneui/ui/components/dialog"
import { Drawer, DrawerContent, DrawerTitle } from "@paneui/ui/components/drawer"
import { FileDiff } from "@paneui/ui/components/file-diff"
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
import { SettingsSidebar, SettingsStage, type SettingsSectionId } from "./parts/workspace-settings"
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
  const [activeBotId, setActiveBotId] = React.useState(INITIAL_BOTS[0].id)
  const [projects, setProjects] = React.useState<WorkspaceProject[]>(INITIAL_PROJECTS)
  const [expandedProjects, setExpandedProjects] = React.useState<Record<string, boolean>>(() =>
    Object.fromEntries(INITIAL_PROJECTS.map((p) => [p.id, p.defaultExpanded])),
  )
  const [threads, setThreads] = React.useState<WorkspaceThread[]>(INITIAL_THREADS)
  const [activeThreadId, setActiveThreadId] = React.useState<string | null>(INITIAL_THREADS[0].id)
  const [draftProjectId, setDraftProjectId] = React.useState<string | null>(INITIAL_PROJECTS[0].id)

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
  const activeProjectId = activeThread ? activeThread.projectId : draftProjectId
  const activeProject = projects.find((p) => p.id === activeProjectId) ?? null
  const parentThread = activeThread?.parentId
    ? (threads.find((t) => t.id === activeThread.parentId) ?? null)
    : null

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
    setActiveThreadId(threadId)
    setRailPreference("auto")
    setThreads((prev) =>
      prev.map((t) => {
        if (t.id !== threadId) return t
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
      setActiveBotId(botId)
      const bot = bots.find((b) => b.id === botId)
      if (bot) setModel(bot.defaultModel)
      const match = threads.find((t) => t.botId === botId)
      if (match) selectThread(match.id)
      else {
        setActiveThreadId(null)
        setRailPreference("auto")
      }
    },
    [bots, threads, selectThread],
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

  const startNewChat = React.useCallback((projectId: string | null = null) => {
    setDraftProjectId(projectId)
    if (projectId) {
      setExpandedProjects((prev) => ({ ...prev, [projectId]: true }))
    }
    setActiveThreadId(null)
    setRailPreference("auto")
    setNavDrawerOpen(false)
    requestAnimationFrame(() => composerRef.current?.focus())
  }, [])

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
          projectId: draftProjectId,
          title: text.slice(0, 48),
          running: true,
          ...(liveTabId ? { previewTabIds: [liveTabId] } : {}),
          entries: [{ id: userEntryId, kind: "user", text }],
        }
        setThreads((prev) => [created, ...prev])
        selectThread(targetId)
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
    [activeThreadId, activeBot.provider, activeBotId, draftProjectId, model, effort, runtime, selectThread],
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
    (summary: string) => {
      const id = `thread-fork-${Date.now().toString(36)}`
      const forked: WorkspaceThread = {
        id,
        botId: activeBotId,
        projectId: activeThread?.projectId ?? draftProjectId,
        parentId: activeThread ? (activeThread.parentId ?? activeThread.id) : undefined,
        title: `Follow-up: ${summary.slice(0, 32)}`,
        entries: [
          {
            id: `asst-fork-${Date.now().toString(36)}`,
            kind: "assistant",
            at: Date.now(),
            text: `Branched from: ${summary.slice(0, 140)}`,
          },
        ],
      }
      setThreads((prev) => [forked, ...prev])
      selectThread(id)
    },
    [activeBotId, activeThread, draftProjectId, selectThread],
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
      ...threads.map((t) => ({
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
      onSelectBot={handleSelectBot}
      onTogglePinBot={handleTogglePinBot}
      projects={projects}
      expandedProjects={expandedProjects}
      activeProjectId={activeProjectId}
      onToggleProject={handleToggleProject}
      onSetAllProjectsExpanded={handleSetAllProjectsExpanded}
      onAddProject={handleAddProject}
      onOpenProjectFiles={() => handleOpenDock("explorer")}
      threads={threads}
      activeThreadId={activeThreadId}
      onSelectThread={(id) => selectThread(id)}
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
      activeBot={activeBot}
      activeProject={activeProject}
      parentThread={parentThread}
      thread={activeThread}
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
                      {stageNode}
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
