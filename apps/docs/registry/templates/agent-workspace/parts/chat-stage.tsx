"use client"

import * as React from "react"

import {
  CheckIcon,
  ChevronDownIcon,
  CopyIcon,
  FolderIcon,
  LinkIcon,
  ListIcon,
  MonitorIcon,
  PanelRightIcon,
  ShieldIcon,
  SidebarIcon,
  UploadIcon,
} from "@paneui/ui/icons"
import { cn } from "@paneui/ui/lib/utils"
import { AgentComposer } from "@paneui/ui/blocks/agent-composer/agent-composer"
import { Button } from "@paneui/ui/components/button"
import { GeneratedAvatar } from "@paneui/ui/components/generated-avatar"
import { Menu, MenuContent, MenuGroup, MenuItem, MenuLabel, MenuTrigger } from "@paneui/ui/components/menu"
import { MessageScroller } from "@paneui/ui/components/message-scroller"
import { ModePicker, ThinkingModelPicker } from "@paneui/ui/components/model-picker"
import { Tooltip, TooltipContent, TooltipKbd, TooltipTrigger } from "@paneui/ui/components/tooltip"

import { FloatingPreviews, WorkspaceSummaryCard } from "./floating-previews"
import { ProviderIcon } from "./provider-icon"
import { TimelineView } from "./timeline-view"
import {
  ACCESS_MODES,
  DEMO_FILES,
  EFFORT_LEVELS,
  MODELS,
  RUNTIMES,
  SLASH_COMMANDS,
  type AccessMode,
  type AgentPreviewTab,
  type CustomBot,
  type EditedFile,
  type PreviewKind,
  type RuntimeMode,
  type SubagentTask,
  type WorkspaceOutput,
  type WorkspaceProject,
  type WorkspaceSource,
  type WorkspaceThread,
} from "./workspace-store"

function ChromeIconButton({
  dataSlot,
  label,
  shortcut,
  disabled,
  pressed,
  onClick,
  children,
}: {
  dataSlot?: string
  label: string
  shortcut?: string
  disabled?: boolean
  pressed?: boolean
  onClick?: () => void
  children: React.ReactNode
}) {
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label={label}
            aria-pressed={pressed}
            disabled={disabled}
            onClick={onClick}
            className={cn(pressed ? "text-foreground" : "text-muted-foreground")}
            {...(dataSlot ? { "data-slot": dataSlot } : {})}
          />
        }
      >
        {children}
      </TooltipTrigger>
      <TooltipContent side="bottom">
        {label}
        {shortcut && <TooltipKbd>{shortcut}</TooltipKbd>}
      </TooltipContent>
    </Tooltip>
  )
}

export function ChatStage({
  sidebarOpen,
  onShowSidebar,
  onOpenMobileNav,
  activeBot,
  activeProject,
  parentThread,
  thread,
  agentTabs,
  focusedTabId,
  outputs,
  subagents,
  sources,
  summaryOpen,
  summaryRailVisible,
  dockOpen,
  onToggleSummary,
  onToggleDock,
  onOpenDock,
  onFocusTab,
  onExpandTab,
  onCloseTab,
  onExpandSnapshot,
  onCreateOutput,
  onRemoveOutput,
  onOpenOutput,
  onAddSource,
  onOpenSource,
  onUndoEdits,
  onReviewEdits,
  onRevealFile,
  onForkThread,
  runtime,
  onRuntimeChange,
  accessMode,
  onAccessModeChange,
  model,
  onModelChange,
  effort,
  onEffortChange,
  onSubmitPrompt,
  onStop,
  composerRef,
}: {
  sidebarOpen: boolean
  onShowSidebar: () => void
  onOpenMobileNav?: () => void
  activeBot: CustomBot
  activeProject: WorkspaceProject | null
  parentThread: WorkspaceThread | null
  thread: WorkspaceThread | null
  agentTabs: AgentPreviewTab[]
  focusedTabId: string | null
  outputs: WorkspaceOutput[]
  subagents: SubagentTask[]
  sources: WorkspaceSource[]
  summaryOpen: boolean
  summaryRailVisible: boolean
  dockOpen: boolean
  onToggleSummary: () => void
  onToggleDock: () => void
  onOpenDock: (tab: "terminal" | "explorer") => void
  onFocusTab: (tabId: string) => void
  onExpandTab: (tab: AgentPreviewTab) => void
  onCloseTab: (tabId: string) => void
  onExpandSnapshot: (snap: { id: string; title: string; url: string; kind: PreviewKind }) => void
  onCreateOutput: () => void
  onRemoveOutput: (outputId: string) => void
  onOpenOutput: (output: WorkspaceOutput) => void
  onAddSource: () => void
  onOpenSource: (source: WorkspaceSource) => void
  onUndoEdits: (entryId: string) => void
  onReviewEdits: (files: EditedFile[]) => void
  onRevealFile: (path: string) => void
  onForkThread: (summary: string) => void
  runtime: RuntimeMode
  onRuntimeChange: (mode: RuntimeMode) => void
  accessMode: AccessMode
  onAccessModeChange: (mode: AccessMode) => void
  model: string
  onModelChange: (modelId: string) => void
  effort: string
  onEffortChange: (effort: string) => void
  onSubmitPrompt: (text: string) => void
  onStop: () => void
  composerRef: React.RefObject<HTMLTextAreaElement | null>
}) {
  const [draft, setDraft] = React.useState("")
  const [shareCopied, setShareCopied] = React.useState(false)
  const shareTimerRef = React.useRef<number | undefined>(undefined)
  React.useEffect(() => () => window.clearTimeout(shareTimerRef.current), [])

  const copyShareText = React.useCallback((text: string) => {
    void navigator.clipboard?.writeText(text)?.catch(() => {})
    setShareCopied(true)
    window.clearTimeout(shareTimerRef.current)
    shareTimerRef.current = window.setTimeout(() => setShareCopied(false), 1600)
  }, [])

  const runtimeLabel = RUNTIMES.find((r) => r.id === runtime)?.label ?? "Local"
  const summaryToggleActive = onOpenMobileNav ? summaryOpen : summaryRailVisible

  const modelOptions = React.useMemo(
    () =>
      MODELS.map((m) => ({
        id: m.id,
        name: m.name,
        provider: m.provider,
        icon: <ProviderIcon provider={m.modelProvider} />,
      })),
    [],
  )

  return (
    <div className="flex h-full min-h-0 min-w-0 flex-col bg-background">
      {/* Top chrome bar */}
      <header
        data-slot="stage-top-bar"
        className="flex h-11 shrink-0 items-center gap-1 border-b border-border px-2.5"
      >
        {onOpenMobileNav ? (
          <ChromeIconButton label="Open sidebar" shortcut="⌘B" onClick={onOpenMobileNav}>
            <SidebarIcon />
          </ChromeIconButton>
        ) : !sidebarOpen ? (
          <ChromeIconButton label="Show sidebar" shortcut="⌘B" onClick={onShowSidebar}>
            <SidebarIcon />
          </ChromeIconButton>
        ) : null}

        {/* Center breadcrumb */}
        <div className="flex min-w-0 flex-1 items-center gap-2 px-2">
          {activeProject ? (
            <>
              <FolderIcon className="hidden size-3.5 shrink-0 text-muted-foreground sm:block" />
              <span className="hidden shrink-0 items-center text-ui leading-none text-muted-foreground sm:inline-flex">
                {activeProject.name}
              </span>
              <span className="hidden shrink-0 items-center text-ui leading-none text-muted-foreground sm:inline-flex">
                /
              </span>
            </>
          ) : null}
          <GeneratedAvatar seed={activeBot.avatarSeed} size="xs" />
          {parentThread && (
            <span className="hidden max-w-40 shrink-0 items-center truncate text-ui leading-none text-muted-foreground md:inline-flex">
              {parentThread.title} /
            </span>
          )}
          <span className="truncate text-ui leading-none font-medium text-foreground">
            {thread ? thread.title : "New Chat"}
          </span>
          {!activeProject && (
            <span className="hidden shrink-0 items-center text-ui leading-none text-muted-foreground md:inline-flex">
              · Chats
            </span>
          )}
        </div>

        {/* Share, Summary toggle, and right-drawer toggle */}
        <div className="flex shrink-0 items-center gap-1">
          <Menu>
            <MenuTrigger
              render={
                <Button
                  variant="ghost"
                  size="sm"
                  aria-label="Share thread"
                  data-slot="share-thread-btn"
                  className="text-muted-foreground"
                />
              }
            >
              <UploadIcon data-icon="inline-start" />
              <span className="leading-none">{shareCopied ? "Copied" : "Share"}</span>
            </MenuTrigger>
            <MenuContent align="end" className="w-56">
              <MenuGroup>
                <MenuLabel>Share session</MenuLabel>
                <MenuItem
                  onClick={() => {
                    const url =
                      typeof window !== "undefined"
                        ? `${window.location.origin}/templates/agent-workspace/?thread=${encodeURIComponent(thread?.id ?? "new")}`
                        : ""
                    copyShareText(url)
                  }}
                >
                  <LinkIcon />
                  <span>Copy share link</span>
                </MenuItem>
                <MenuItem
                  onClick={() => {
                    const lines = [
                      `# ${thread?.title ?? "New Chat"}`,
                      "",
                      `- Outputs: ${outputs.length > 0 ? outputs.map((o) => o.title).join(", ") : "None"}`,
                      `- Subagents: ${subagents.length}`,
                      `- Sources: ${sources.length > 0 ? sources.map((s) => s.label).join(", ") : "None"}`,
                    ]
                    copyShareText(lines.join("\n"))
                  }}
                >
                  <CopyIcon />
                  <span>Copy summary markdown</span>
                </MenuItem>
              </MenuGroup>
            </MenuContent>
          </Menu>

          <ChromeIconButton
            dataSlot="summary-toggle-btn"
            label={summaryToggleActive ? "Hide summary and previews" : "Show summary and previews"}
            pressed={summaryToggleActive}
            onClick={onToggleSummary}
          >
            <ListIcon />
          </ChromeIconButton>

          {(!dockOpen || onOpenMobileNav) && (
            <ChromeIconButton label="Open right sidebar" shortcut="⌘J" pressed={dockOpen} onClick={onToggleDock}>
              <PanelRightIcon />
            </ChromeIconButton>
          )}
        </div>
      </header>

      {/* Center reading stage + anchored summary & floating previews rail */}
      <div
        data-slot="chat-stage-body"
        data-rail-open={summaryRailVisible ? "true" : "false"}
        className="relative flex min-h-0 flex-1 flex-col"
      >
        <MessageScroller
          key={thread?.id ?? "draft"}
          className="min-h-0 flex-1"
          viewportClassName="scrollbar-thin"
          contentClassName={cn(
            "mx-auto flex min-h-full w-full max-w-2xl flex-col px-5 pt-4 pb-8 transition-[padding] duration-200 motion-reduce:transition-none",
            summaryRailVisible && "lg:mx-0 lg:max-w-none lg:ps-8 lg:pe-88",
          )}
          jumpButton="icon"
          jumpLabel="Scroll to bottom"
        >
          {onOpenMobileNav && summaryOpen && (
            <div className="pb-4">
              <WorkspaceSummaryCard
                outputs={outputs}
                subagents={subagents}
                sources={sources}
                onCreateOutput={onCreateOutput}
                onRemoveOutput={onRemoveOutput}
                onOpenOutput={onOpenOutput}
                onSelectSubagentTab={onFocusTab}
                onAddSource={onAddSource}
                onOpenSource={onOpenSource}
              />
            </div>
          )}

          {thread ? (
            <TimelineView
              thread={thread}
              focusedTabId={focusedTabId}
              onSelectSubagentTab={onFocusTab}
              onExpandSnapshot={onExpandSnapshot}
              onUndoEdits={onUndoEdits}
              onReviewEdits={onReviewEdits}
              onRevealFile={onRevealFile}
              onForkThread={onForkThread}
              onTogglePreviews={onToggleSummary}
              onOpenTerminal={() => onOpenDock("terminal")}
            />
          ) : (
            <div className="flex flex-1 flex-col items-center justify-center gap-3 py-12 text-center">
              <GeneratedAvatar seed={activeBot.avatarSeed} size="lg" />
              <h2 className="font-heading text-2xl font-semibold tracking-tight text-balance text-foreground">
                What should {activeBot.name} work on?
              </h2>
              <p className="max-w-md text-ui text-pretty text-muted-foreground">
                {activeProject
                  ? `Working in ${activeProject.name} (${activeProject.path}). Mention files with @ or run /audit and /diff.`
                  : "Standalone chat outside any project. Mention files with @ or run /audit, /preview, and /test."}
              </p>
            </div>
          )}
        </MessageScroller>

        {/* Bottom composer aligned with chat stream */}
        <div
          className={cn(
            "shrink-0 px-5 pb-3 transition-[padding] duration-200 motion-reduce:transition-none",
            summaryRailVisible && "lg:ps-8 lg:pe-88",
          )}
        >
          <div
            data-slot="composer-container"
            className={cn("w-full", summaryRailVisible ? "mx-0" : "mx-auto max-w-2xl")}
          >
            <AgentComposer
              ref={composerRef}
              value={draft}
              onValueChange={setDraft}
              busy={!!thread?.running}
              placeholder="Reply, @ for context"
              mentions={DEMO_FILES.map((value) => ({ value }))}
              commands={SLASH_COMMANDS}
              onAttach={() => {
                setDraft((prev) => `${prev ? `${prev} ` : ""}@src/tokens/surface-roles.ts `)
                composerRef.current?.focus()
              }}
              onSubmit={(text) => {
                setDraft("")
                onSubmitPrompt(text)
              }}
              onStop={onStop}
              toolbarStart={
                <div className="flex items-center gap-0.5">
                  <Menu>
                    <MenuTrigger
                      render={
                        <Button variant="ghost" size="xs" className="text-muted-foreground" aria-label={`Runtime ${runtimeLabel}`} />
                      }
                    >
                      <MonitorIcon data-icon="inline-start" className="size-3.5" />
                      <span>{runtimeLabel}</span>
                      <ChevronDownIcon data-icon="inline-end" className="size-3 opacity-64" />
                    </MenuTrigger>
                    <MenuContent side="top" align="start" className="w-52">
                      <MenuGroup>
                        <MenuLabel>Runtime</MenuLabel>
                        {RUNTIMES.map((r) => (
                          <MenuItem key={r.id} onClick={() => onRuntimeChange(r.id)}>
                            <div className="min-w-0 flex-1">
                              <div className="font-medium">{r.label}</div>
                              <div className="text-ui-xs text-muted-foreground">{r.description}</div>
                            </div>
                            {r.id === runtime && <CheckIcon className="text-foreground" />}
                          </MenuItem>
                        ))}
                      </MenuGroup>
                    </MenuContent>
                  </Menu>

                  <ModePicker
                    label="Access"
                    value={accessMode}
                    onValueChange={(v) => onAccessModeChange(v as AccessMode)}
                    modes={ACCESS_MODES.map((m) => ({
                      id: m.id,
                      name: m.name,
                      description: m.description,
                      icon: <ShieldIcon />,
                      tone: m.id === "auto" ? "warning" : "default",
                    }))}
                  />
                </div>
              }
              toolbarEnd={
                <ThinkingModelPicker
                  value={model}
                  onValueChange={onModelChange}
                  models={modelOptions}
                  levels={EFFORT_LEVELS}
                  effort={effort}
                  onEffortChange={onEffortChange}
                  align="end"
                />
              }
            />
          </div>
        </div>

        {/* Summary card + floating agent web preview cards */}
        {summaryRailVisible && (
          <FloatingPreviews
            outputs={outputs}
            subagents={subagents}
            sources={sources}
            onCreateOutput={onCreateOutput}
            onRemoveOutput={onRemoveOutput}
            onOpenOutput={onOpenOutput}
            onAddSource={onAddSource}
            onOpenSource={onOpenSource}
            tabs={agentTabs}
            focusedTabId={focusedTabId}
            onFocusTab={onFocusTab}
            onExpandTab={onExpandTab}
            onCloseTab={onCloseTab}
          />
        )}
      </div>
    </div>
  )
}
