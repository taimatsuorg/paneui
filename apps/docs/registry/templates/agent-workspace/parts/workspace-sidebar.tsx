"use client"

import * as React from "react"

import {
  CheckIcon,
  ChevronDownIcon,
  ClockIcon,
  EditIcon,
  FolderIcon,
  InboxIcon,
  MoonIcon,
  MoreHorizontalIcon,
  MoreVerticalIcon,
  PinFilledIcon,
  PinIcon,
  PlusIcon,
  SearchIcon,
  SettingsIcon,
  SidebarIcon,
  SlidersIcon,
} from "@paneui/ui/icons"
import { cn } from "@paneui/ui/lib/utils"
import {
  ProjectSidebar,
  ProjectSidebarGroup,
  ProjectSidebarItem,
} from "@paneui/ui/blocks/project-sidebar/project-sidebar"
import {
  AppShellSidebarContent,
  AppShellSidebarFooter,
  AppShellSidebarGroup,
  AppShellSidebarGroupLabel,
  AppShellSidebarHeader,
  AppShellSidebarTile,
  AppShellSidebarTiles,
} from "@paneui/ui/components/app-shell"
import { ActionSwapBlurIcon } from "@paneui/ui/components/action-swap-blur"
import { Button } from "@paneui/ui/components/button"
import { EmptyState } from "@paneui/ui/components/empty-state"
import { GeneratedAvatar } from "@paneui/ui/components/generated-avatar"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@paneui/ui/components/hover-card"
import { Loader } from "@paneui/ui/components/loader"
import {
  Menu,
  MenuContent,
  MenuGroup,
  MenuItem,
  MenuLabel,
  MenuSeparator,
  MenuShortcut,
  MenuTrigger,
} from "@paneui/ui/components/menu"
import { ScrollArea } from "@paneui/ui/components/scroll-area"
import { Tooltip, TooltipContent, TooltipKbd, TooltipTrigger } from "@paneui/ui/components/tooltip"

import { WorkspaceEntityMenu } from "./entity-menu"
import type { CustomBot, HostProfile, WorkspaceProject, WorkspaceThread } from "./workspace-store"

const HOVER_GROUPS = {
  projects: "opacity-0 group-hover/projects:opacity-100 group-focus-within/projects:opacity-100 group-has-[[data-popup-open]]/projects:opacity-100",
  proj: "opacity-0 group-hover/proj:opacity-100 group-focus-within/proj:opacity-100 group-has-[[data-popup-open]]/proj:opacity-100",
  chats: "opacity-0 group-hover/chats:opacity-100 group-focus-within/chats:opacity-100 group-has-[[data-popup-open]]/chats:opacity-100",
  bot: "opacity-0 group-hover/bot:opacity-100 group-focus-within/bot:opacity-100 group-has-[[data-popup-open]]/bot:opacity-100",
} as const

/** Hover-revealed 24px icon action inside section or row headers. */
function HeaderHoverAction({
  hoverGroup,
  activeTone = false,
  className,
  ...props
}: React.ComponentProps<"button"> & {
  hoverGroup?: keyof typeof HOVER_GROUPS
  activeTone?: boolean
}) {
  return (
    <button
      type="button"
      className={cn(
        "relative inline-flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-[opacity,background-color,color] duration-150 outline-none after:absolute after:-inset-1 hover:bg-fill-hover hover:text-foreground focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-ring data-[popup-open]:bg-fill-active data-[popup-open]:text-foreground data-[popup-open]:opacity-100 pointer-coarse:after:-inset-2.5",
        activeTone && "text-primary-text",
        hoverGroup && HOVER_GROUPS[hoverGroup],
        className,
      )}
      {...props}
    />
  )
}

function PinGlyphSwap({ pinned }: { pinned: boolean }) {
  return (
    <ActionSwapBlurIcon value={pinned ? "pinned" : "unpinned"}>
      {pinned ? <PinFilledIcon /> : <PinIcon />}
    </ActionSwapBlurIcon>
  )
}

function ThreadHoverPreview({
  title,
  projectName,
  updatedAtLabel,
}: {
  title: string
  projectName?: string
  updatedAtLabel?: string
}) {
  return (
    <div data-slot="thread-hover-preview" className="flex flex-col gap-1.5">
      <div className="text-ui font-medium text-pretty text-foreground">{title}</div>
      {projectName && (
        <div className="flex items-center gap-1.5 text-ui-xs text-muted-foreground">
          <FolderIcon className="size-3.5 shrink-0" />
          <span className="truncate">{projectName}</span>
        </div>
      )}
      <div className="flex items-center gap-1.5 text-ui-xs text-muted-foreground">
        <ClockIcon className="size-3.5 shrink-0" />
        <span>{updatedAtLabel ?? "Updated just now"}</span>
      </div>
    </div>
  )
}

function ThreadRowActions({
  thread,
  onRename,
  onTogglePin,
  onArchive,
  onSplitRight,
  onSplitDown,
  onReplaceWithNew,
  onCopyTitle,
  onCopyLink,
  onCopySummary,
}: {
  thread: WorkspaceThread
  onRename: () => void
  onTogglePin: () => void
  onArchive: () => void
  onSplitRight: () => void
  onSplitDown: () => void
  onReplaceWithNew: () => void
  onCopyTitle: () => void
  onCopyLink: () => void
  onCopySummary: () => void
}) {
  const stop = (fn: () => void) => (e: React.MouseEvent) => {
    e.stopPropagation()
    fn()
  }

  return (
    <>
      <Tooltip>
        <TooltipTrigger
          render={
            <HeaderHoverAction
              data-slot="thread-archive-btn"
              aria-label={thread.archived ? `Unarchive ${thread.title}` : `Archive ${thread.title}`}
              onClick={stop(onArchive)}
            />
          }
        >
          <InboxIcon className="size-3.5" />
        </TooltipTrigger>
        <TooltipContent side="top">{thread.archived ? "Unarchive" : "Archive"}</TooltipContent>
      </Tooltip>

      <Tooltip>
        <TooltipTrigger
          render={
            <HeaderHoverAction
              data-slot="thread-pin-btn"
              activeTone={!!thread.pinned}
              aria-label={thread.pinned ? `Unpin ${thread.title}` : `Pin ${thread.title}`}
              aria-pressed={!!thread.pinned}
              onClick={stop(onTogglePin)}
            />
          }
        >
          <PinGlyphSwap pinned={!!thread.pinned} />
        </TooltipTrigger>
        <TooltipContent side="top">{thread.pinned ? "Unpin" : "Pin"}</TooltipContent>
      </Tooltip>

      <WorkspaceEntityMenu
        kind="thread"
        pinned={!!thread.pinned}
        align="end"
        onRename={onRename}
        onTogglePin={onTogglePin}
        onArchive={onArchive}
        onSplitRight={onSplitRight}
        onSplitDown={onSplitDown}
        onReplaceWithNew={onReplaceWithNew}
        onCopyTitle={onCopyTitle}
        onCopyLink={onCopyLink}
        onCopySummary={onCopySummary}
        trigger={
          <HeaderHoverAction
            data-slot="thread-more-btn"
            aria-label={`Actions for ${thread.title}`}
            onClick={(e) => e.stopPropagation()}
            className="rounded-full"
          >
            <MoreVerticalIcon className="size-3.5" />
          </HeaderHoverAction>
        }
      />
    </>
  )
}

function ThreadRow({
  thread,
  active,
  isSubChat,
  isLastSubChat,
  actions,
  preview,
  onSelect,
}: {
  thread: WorkspaceThread
  active: boolean
  isSubChat?: boolean
  isLastSubChat?: boolean
  actions?: React.ReactNode
  preview?: React.ReactNode
  onSelect: () => void
}) {
  const rowCardRef = React.useRef<HTMLDivElement>(null)
  const rowButton = (
    <button
      type="button"
      aria-current={active ? "page" : undefined}
      onClick={onSelect}
      className={cn(
        "flex min-h-7.5 min-w-0 flex-1 cursor-pointer items-center gap-1.5 rounded-lg pe-2 text-start text-ui outline-none focus-visible:ring-2 focus-visible:ring-ring",
        isSubChat ? "ps-2" : thread.projectId ? "ps-7" : "ps-2.5",
        active ? "font-medium text-foreground" : "text-foreground/85 group-hover/thread:text-foreground",
      )}
    >
      {thread.running ? (
        <Loader variant="ring" size="sm" label="Running" className="size-3.5 shrink-0 text-success-text" />
      ) : isSubChat ? (
        <span className="inline-flex size-3.5 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary-text">
          <CheckIcon className="size-2.5" />
        </span>
      ) : null}
      <span className="min-w-0 flex-1 truncate">{thread.title}</span>
      {thread.pinned && !thread.running && (
        <PinFilledIcon
          aria-label="Pinned"
          className={cn(
            "size-3 shrink-0 text-primary-text",
            actions && "group-hover/thread:hidden group-focus-within/thread:hidden group-has-[[data-popup-open]]/thread:hidden",
          )}
        />
      )}
      {thread.unread && !thread.running && (
        <span
          aria-label="Unread"
          className={cn(
            "size-2 shrink-0 rounded-full bg-info",
            actions && "group-hover/thread:hidden group-focus-within/thread:hidden group-has-[[data-popup-open]]/thread:hidden",
          )}
        />
      )}
      {thread.updatedLabel && (
        <span
          className={cn(
            "shrink-0 font-mono text-ui-2xs text-muted-foreground tabular-nums",
            actions && "group-hover/thread:hidden group-focus-within/thread:hidden group-has-[[data-popup-open]]/thread:hidden",
          )}
        >
          {thread.updatedLabel}
        </span>
      )}
    </button>
  )

  return (
    <div className={cn("relative", isSubChat && "ps-3.5")}>
      {isSubChat && (
        <>
          <span
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute start-0 top-0 w-px bg-border",
              isLastSubChat ? "h-2.25" : "bottom-0",
            )}
          />
          <svg
            aria-hidden="true"
            width="12"
            height="7"
            viewBox="0 0 12 7"
            fill="none"
            className="pointer-events-none absolute start-0 top-2.25 text-border rtl:-scale-x-100"
          >
            <path d="M0.5 0a6 6 0 0 0 6 6H12" stroke="currentColor" />
          </svg>
        </>
      )}

      <div
        ref={rowCardRef}
        data-slot={isSubChat ? "sidebar-subchat" : "sidebar-chat"}
        data-thread-id={thread.id}
        data-active={active || undefined}
        className={cn(
          "group/thread flex min-h-7.5 w-full items-center gap-1 rounded-lg transition-[background-color,box-shadow,color] duration-150",
          active ? "bg-card shadow-raised" : "hover:bg-fill-hover has-[[data-popup-open]]:bg-fill-hover",
        )}
      >
        {preview ? (
          <HoverCard>
            <HoverCardTrigger variant="plain" delay={320} closeDelay={80} render={rowButton} />
            <HoverCardContent side="right" sideOffset={14} align="start" anchor={rowCardRef} className="w-60 pointer-events-none">
              {preview}
            </HoverCardContent>
          </HoverCard>
        ) : (
          rowButton
        )}
        {actions && (
          <div
            data-slot="sidebar-chat-actions"
            className="hidden shrink-0 items-center gap-0.5 pe-1 group-hover/thread:flex group-focus-within/thread:flex group-has-[[data-popup-open]]/thread:flex"
          >
            {actions}
          </div>
        )}
      </div>
    </div>
  )
}

export function WorkspaceSidebar({
  hosts,
  activeHost,
  onSelectHost,
  bots,
  activeBotId,
  viewMode,
  onSelectBot,
  onTogglePinBot,
  onRenameBot,
  projects,
  expandedProjects,
  activeProjectId,
  onToggleProject,
  onSetAllProjectsExpanded,
  onAddProject,
  onOpenProjectFiles,
  threads,
  activeThreadId,
  showArchived,
  archivedCount,
  onToggleShowArchived,
  onSelectThread,
  onRenameThread,
  onTogglePinThread,
  onArchiveThread,
  onSplitRight,
  onSplitDown,
  onReplaceWithNew,
  onCopyEntity,
  onNewChat,
  onOpenSettings,
  onHideSidebar,
  onOpenPalette,
  onToggleTheme,
}: {
  hosts: HostProfile[]
  activeHost: HostProfile
  onSelectHost: (id: string) => void
  bots: CustomBot[]
  activeBotId: string
  viewMode: "bot" | "thread"
  onSelectBot: (botId: string) => void
  onTogglePinBot: (botId: string) => void
  onRenameBot: (botId: string) => void
  projects: WorkspaceProject[]
  expandedProjects: Record<string, boolean>
  activeProjectId: string | null
  onToggleProject: (projectId: string) => void
  onSetAllProjectsExpanded: (expanded: boolean) => void
  onAddProject: () => void
  onOpenProjectFiles: (projectId: string) => void
  threads: WorkspaceThread[]
  activeThreadId: string | null
  showArchived: boolean
  archivedCount: number
  onToggleShowArchived: () => void
  onSelectThread: (threadId: string) => void
  onRenameThread: (threadId: string) => void
  onTogglePinThread: (threadId: string) => void
  onArchiveThread: (threadId: string) => void
  onSplitRight: (target: { kind: "bot" | "thread"; id: string }) => void
  onSplitDown: (target: { kind: "bot" | "thread"; id: string }) => void
  onReplaceWithNew: (target: { kind: "bot" | "thread"; id: string }) => void
  onCopyEntity: (target: { kind: "bot" | "thread"; id: string }, mode: "title" | "link" | "summary") => void
  onNewChat: (projectId: string | null) => void
  onOpenSettings: () => void
  onHideSidebar?: () => void
  onOpenPalette: () => void
  onToggleTheme: () => void
}) {
  const [showAllBots, setShowAllBots] = React.useState(false)
  const [projectsOpen, setProjectsOpen] = React.useState(true)
  const [chatsOpen, setChatsOpen] = React.useState(true)
  const [showSubChats, setShowSubChats] = React.useState(true)
  const [collapsedParents, setCollapsedParents] = React.useState<Record<string, boolean>>({})

  const pinnedBots = React.useMemo(() => bots.filter((b) => b.pinned).slice(0, 6), [bots])
  const listedBots = React.useMemo(
    () => (showAllBots ? bots : bots.slice(0, 4)),
    [bots, showAllBots],
  )

  const visibleThreads = React.useMemo(() => {
    const filtered = showArchived ? threads : threads.filter((t) => !t.archived)
    return [...filtered].sort((a, b) => Number(!!b.pinned) - Number(!!a.pinned))
  }, [threads, showArchived])

  const projectNames = React.useMemo(
    () => new Map(projects.map((p) => [p.id, p.name])),
    [projects],
  )

  const childrenByParent = React.useMemo(() => {
    const map = new Map<string, WorkspaceThread[]>()
    for (const thread of visibleThreads) {
      if (!thread.parentId) continue
      const list = map.get(thread.parentId) ?? []
      list.push(thread)
      map.set(thread.parentId, list)
    }
    return map
  }, [visibleThreads])

  const standaloneParents = React.useMemo(
    () => visibleThreads.filter((t) => t.projectId === null && !t.parentId),
    [visibleThreads],
  )

  const threadActionsFor = (thread: WorkspaceThread) => (
    <ThreadRowActions
      thread={thread}
      onRename={() => onRenameThread(thread.id)}
      onTogglePin={() => onTogglePinThread(thread.id)}
      onArchive={() => onArchiveThread(thread.id)}
      onSplitRight={() => onSplitRight({ kind: "thread", id: thread.id })}
      onSplitDown={() => onSplitDown({ kind: "thread", id: thread.id })}
      onReplaceWithNew={() => onReplaceWithNew({ kind: "thread", id: thread.id })}
      onCopyTitle={() => onCopyEntity({ kind: "thread", id: thread.id }, "title")}
      onCopyLink={() => onCopyEntity({ kind: "thread", id: thread.id }, "link")}
      onCopySummary={() => onCopyEntity({ kind: "thread", id: thread.id }, "summary")}
    />
  )

  const renderProjectThreadTree = (parent: WorkspaceThread, isLast: boolean) => {
    const children = showSubChats ? (childrenByParent.get(parent.id) ?? []) : []
    const subExpanded = !collapsedParents[parent.id]
    const parentProjectName = parent.projectId ? projectNames.get(parent.projectId) : undefined
    return (
      <ProjectSidebarItem
        key={parent.id}
        itemId={parent.id}
        title={parent.title}
        timestamp={parent.updatedLabel}
        active={viewMode === "thread" && parent.id === activeThreadId}
        pinned={parent.pinned}
        running={parent.running}
        unread={parent.unread}
        isLast={isLast}
        subCount={children.length}
        subOpen={subExpanded}
        onToggleSub={() =>
          setCollapsedParents((prev) => ({ ...prev, [parent.id]: !prev[parent.id] }))
        }
        onSelect={() => onSelectThread(parent.id)}
        actions={threadActionsFor(parent)}
        preview={
          <ThreadHoverPreview
            title={parent.title}
            projectName={parentProjectName}
            updatedAtLabel={parent.updatedAtLabel}
          />
        }
      >
        {children.map((child, childIdx) => {
          const childProjectName = child.projectId ? projectNames.get(child.projectId) : undefined
          return (
            <ProjectSidebarItem
              key={child.id}
              itemId={child.id}
              title={child.title}
              timestamp={child.updatedLabel}
              active={viewMode === "thread" && child.id === activeThreadId}
              pinned={child.pinned}
              running={child.running}
              unread={child.unread}
              isSubItem
              isLast={childIdx === children.length - 1}
              leading={
                !child.running ? (
                  <span className="inline-flex size-3.5 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary-text">
                    <CheckIcon className="size-2.5" />
                  </span>
                ) : undefined
              }
              onSelect={() => onSelectThread(child.id)}
              actions={threadActionsFor(child)}
              preview={
                <ThreadHoverPreview
                  title={child.title}
                  projectName={childProjectName}
                  updatedAtLabel={child.updatedAtLabel}
                />
              }
            />
          )
        })}
      </ProjectSidebarItem>
    )
  }

  const renderThreadTree = (parent: WorkspaceThread) => {
    const children = showSubChats ? (childrenByParent.get(parent.id) ?? []) : []
    const subExpanded = !collapsedParents[parent.id]
    const toggleSubs = () =>
      setCollapsedParents((prev) => ({ ...prev, [parent.id]: !prev[parent.id] }))
    return (
      <div key={parent.id} className="flex flex-col gap-0.5">
        <ThreadRow
          thread={parent}
          active={viewMode === "thread" && parent.id === activeThreadId}
          onSelect={() => onSelectThread(parent.id)}
          actions={threadActionsFor(parent)}
          preview={
            <ThreadHoverPreview
              title={parent.title}
              updatedAtLabel={parent.updatedAtLabel}
            />
          }
        />
        {children.length > 0 && (
          <div className="flex flex-col gap-0.5">
            <button
              type="button"
              aria-expanded={subExpanded}
              aria-label={`Toggle ${children.length} sub-sessions`}
              onClick={toggleSubs}
              className={cn(
                "inline-flex w-fit cursor-pointer items-center gap-1 rounded-md py-0.5 pe-2 text-ui-xs text-muted-foreground transition-colors duration-150 outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring",
                parent.projectId ? "ps-7" : "ps-2.5",
              )}
            >
              <ChevronDownIcon
                className={cn(
                  "size-3 shrink-0 transition-transform duration-150",
                  !subExpanded && "-rotate-90 rtl:rotate-90",
                )}
              />
              <span className="tabular-nums">{children.length} sub-sessions</span>
            </button>
            {subExpanded && (
              <div
                data-slot="sub-chats"
                className={cn("flex flex-col gap-0.5", parent.projectId ? "ms-8.5" : "ms-4")}
              >
                {children.map((child, idx) => (
                  <ThreadRow
                    key={child.id}
                    thread={child}
                    active={viewMode === "thread" && child.id === activeThreadId}
                    isSubChat
                    isLastSubChat={idx === children.length - 1}
                    onSelect={() => onSelectThread(child.id)}
                    actions={threadActionsFor(child)}
                    preview={
                      <ThreadHoverPreview
                        title={child.title}
                        updatedAtLabel={child.updatedAtLabel}
                      />
                    }
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="flex h-full min-h-0 flex-col bg-shell select-none">
      {/* Top host bar */}
      <AppShellSidebarHeader data-slot="sidebar-top-bar">
        <div className="flex flex-col">
        <div className="flex h-11 shrink-0 items-center justify-between gap-2 border-b border-transparent px-3">
          <Menu>
            <MenuTrigger
              render={
                <Button
                  variant="ghost"
                  size="sm"
                  className="-ms-1.5 min-w-0"
                  aria-label={`Host ${activeHost.name}`}
                />
              }
            >
              <span className="inline-flex min-w-0 items-center gap-2">
                <GeneratedAvatar seed={activeHost.id} size="xs" />
                <span className="truncate font-heading text-ui-lg font-semibold text-foreground">
                  {activeHost.name}
                </span>
                <ChevronDownIcon className="size-3.5 shrink-0 text-muted-foreground" />
              </span>
            </MenuTrigger>
            <MenuContent className="w-60" align="start">
              <MenuGroup>
                <MenuLabel>Hosts</MenuLabel>
                {hosts.map((host) => (
                  <MenuItem key={host.id} onClick={() => onSelectHost(host.id)}>
                    <GeneratedAvatar seed={host.id} size="xs" />
                    <div className="min-w-0 flex-1">
                      <div className="truncate font-medium">{host.name}</div>
                      <div className="truncate text-ui-xs text-muted-foreground">{host.role}</div>
                    </div>
                    {host.id === activeHost.id && <CheckIcon className="text-foreground" />}
                  </MenuItem>
                ))}
              </MenuGroup>
              <MenuSeparator />
              <MenuGroup>
                <MenuLabel>Preferences</MenuLabel>
                <MenuItem onClick={onOpenPalette}>
                  <SearchIcon />
                  Command palette
                  <MenuShortcut>⌘K</MenuShortcut>
                </MenuItem>
                <MenuItem onClick={onToggleTheme}>
                  <MoonIcon />
                  Toggle dark mode
                </MenuItem>
              </MenuGroup>
            </MenuContent>
          </Menu>

          {onHideSidebar && (
            <Tooltip>
              <TooltipTrigger
                render={
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    aria-label="Hide sidebar"
                    onClick={onHideSidebar}
                    className="text-muted-foreground"
                  />
                }
              >
                <SidebarIcon />
              </TooltipTrigger>
              <TooltipContent side="bottom">
                Hide sidebar
                <TooltipKbd>⌘B</TooltipKbd>
              </TooltipContent>
            </Tooltip>
          )}
        </div>

        {/* Pinned custom bots 3x2 grid using AppShellSidebarTiles, or dashed empty state */}
        <div className="px-3 pt-1 pb-3">
          {pinnedBots.length === 0 ? (
            <EmptyState variant="outline" size="xs" data-slot="pinned-bots-empty">
              Pin bots here for quick access
            </EmptyState>
          ) : (
            <AppShellSidebarTiles columns={3} aria-label="Pinned bots">
              {pinnedBots.map((bot) => (
                <AppShellSidebarTile
                  key={bot.id}
                  data-bot-id={bot.id}
                  label={bot.name}
                  description={bot.role}
                  icon={<GeneratedAvatar seed={bot.avatarSeed} variant="ghost" size="sm" />}
                  active={viewMode === "bot" && bot.id === activeBotId}
                  onClick={() => onSelectBot(bot.id)}
                />
              ))}
            </AppShellSidebarTiles>
          )}
        </div>
        </div>
      </AppShellSidebarHeader>

      {/* Scrollable nav sections: Bots, Projects, Chats */}
      <ScrollArea className="min-h-0 flex-1" viewportClassName="px-3 pb-4">
        <AppShellSidebarContent scrollable={false}>
          <div className="flex flex-col gap-4">
          {/* Bots list */}
          <AppShellSidebarGroup aria-label="Bots">
            <AppShellSidebarGroupLabel
              action={
                <button
                  type="button"
                  onClick={() => setShowAllBots((v) => !v)}
                  className="cursor-pointer rounded-md px-1 py-0.5 text-ui-xs text-muted-foreground transition-colors duration-150 outline-none hover:bg-fill-hover hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {showAllBots ? "Less" : "All"}
                </button>
              }
            >
              Bots
            </AppShellSidebarGroupLabel>
            {listedBots.map((bot) => {
              const active = viewMode === "bot" && bot.id === activeBotId
              return (
                <div
                  key={bot.id}
                  data-slot="sidebar-bot"
                  data-bot-id={bot.id}
                  className={cn(
                    "group/bot flex h-8 items-center gap-0.5 rounded-lg ps-2 pe-1 transition-colors duration-150",
                    active ? "bg-fill-active text-foreground" : "text-foreground/85 hover:bg-fill-hover hover:text-foreground has-[[data-popup-open]]:bg-fill-hover",
                  )}
                >
                  <button
                    type="button"
                    onClick={() => onSelectBot(bot.id)}
                    className="flex min-w-0 flex-1 cursor-pointer items-center gap-2.5 text-start text-ui font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <GeneratedAvatar seed={bot.avatarSeed} variant="ghost" size="xs" />
                    <span className="min-w-0 flex-1 truncate">{bot.name}</span>
                  </button>
                  <HeaderHoverAction
                    data-slot="bot-pin-btn"
                    activeTone={bot.pinned}
                    hoverGroup={bot.pinned ? undefined : "bot"}
                    aria-label={bot.pinned ? `Unpin ${bot.name}` : `Pin ${bot.name}`}
                    aria-pressed={bot.pinned}
                    onClick={() => onTogglePinBot(bot.id)}
                  >
                    <PinGlyphSwap pinned={bot.pinned} />
                  </HeaderHoverAction>
                  <WorkspaceEntityMenu
                    kind="bot"
                    pinned={bot.pinned}
                    align="end"
                    onRename={() => onRenameBot(bot.id)}
                    onTogglePin={() => onTogglePinBot(bot.id)}
                    onSplitRight={() => onSplitRight({ kind: "bot", id: bot.id })}
                    onSplitDown={() => onSplitDown({ kind: "bot", id: bot.id })}
                    onReplaceWithNew={() => onReplaceWithNew({ kind: "bot", id: bot.id })}
                    onCopyTitle={() => onCopyEntity({ kind: "bot", id: bot.id }, "title")}
                    onCopyLink={() => onCopyEntity({ kind: "bot", id: bot.id }, "link")}
                    trigger={
                      <HeaderHoverAction
                        hoverGroup="bot"
                        data-slot="bot-more-btn"
                        aria-label={`Actions for ${bot.name}`}
                        className="rounded-full"
                      >
                        <MoreVerticalIcon className="size-3.5" />
                      </HeaderHoverAction>
                    }
                  />
                </div>
              )
            })}
          </AppShellSidebarGroup>

          {/* Projects with folder states + hover-only header actions */}
          <AppShellSidebarGroup aria-label="Projects">
            <div
              data-slot="projects-header"
              className="group/projects flex h-7 items-center justify-between gap-1 rounded-lg px-2"
            >
              <button
                type="button"
                aria-expanded={projectsOpen}
                onClick={() => setProjectsOpen((v) => !v)}
                className="flex min-w-0 cursor-pointer items-center gap-1 rounded-md py-0.5 text-ui-xs font-medium text-muted-foreground transition-colors duration-150 outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span>Projects</span>
                <ChevronDownIcon
                  data-slot="projects-collapse-icon"
                  className={cn(
                    "size-3.5 shrink-0 text-muted-foreground opacity-0 transition-[opacity,transform] duration-150 group-hover/projects:opacity-100 group-focus-within/projects:opacity-100",
                    !projectsOpen && "-rotate-90 rtl:rotate-90",
                  )}
                />
              </button>

              <div className="flex shrink-0 items-center gap-0.5">
                <Menu>
                  <Tooltip>
                    <TooltipTrigger
                      render={
                        <MenuTrigger
                          render={
                            <HeaderHoverAction
                              hoverGroup="projects"
                              aria-label="Project settings"
                              data-slot="projects-settings-btn"
                            />
                          }
                        />
                      }
                    >
                      <SlidersIcon className="size-3.5" />
                    </TooltipTrigger>
                    <TooltipContent side="bottom">Project settings</TooltipContent>
                  </Tooltip>
                  <MenuContent align="end" className="w-48">
                    <MenuGroup>
                      <MenuLabel>Projects</MenuLabel>
                      <MenuItem onClick={() => setShowSubChats((v) => !v)}>
                        <span>Show sub-chats</span>
                        {showSubChats && <CheckIcon className="ms-auto text-foreground" />}
                      </MenuItem>
                      {(archivedCount > 0 || showArchived) && (
                        <MenuItem onClick={onToggleShowArchived}>
                          <span className="tabular-nums">Show archived ({archivedCount})</span>
                          {showArchived && <CheckIcon className="ms-auto text-foreground" />}
                        </MenuItem>
                      )}
                      <MenuItem onClick={() => onSetAllProjectsExpanded(true)}>Expand all folders</MenuItem>
                      <MenuItem onClick={() => onSetAllProjectsExpanded(false)}>Collapse all folders</MenuItem>
                      <MenuItem onClick={onAddProject}>Add demo project</MenuItem>
                    </MenuGroup>
                  </MenuContent>
                </Menu>

                <Tooltip>
                  <TooltipTrigger
                    render={
                      <HeaderHoverAction
                        hoverGroup="projects"
                        aria-label="New project chat"
                        data-slot="projects-new-chat-btn"
                        onClick={() => onNewChat(activeProjectId ?? projects[0]?.id ?? null)}
                      />
                    }
                  >
                    <PlusIcon className="size-3.5" />
                  </TooltipTrigger>
                  <TooltipContent side="bottom">
                    New chat
                    <TooltipKbd>⌘N</TooltipKbd>
                  </TooltipContent>
                </Tooltip>
              </div>
            </div>

            {projectsOpen && (
              <ProjectSidebar>
                {projects.map((project) => {
                  const expanded = !!expandedProjects[project.id]
                  const projectParents = visibleThreads.filter(
                    (t) => t.projectId === project.id && !t.parentId,
                  )
                  const hasActiveSession =
                    viewMode === "thread" &&
                    visibleThreads.some((t) => t.projectId === project.id && t.id === activeThreadId)
                  return (
                    <ProjectSidebarGroup
                      key={project.id}
                      projectId={project.id}
                      title={project.name}
                      open={expanded}
                      onOpenChange={() => onToggleProject(project.id)}
                      active={hasActiveSession}
                      actions={
                        <>
                          <Menu>
                            <MenuTrigger
                              render={
                                <HeaderHoverAction
                                  hoverGroup="proj"
                                  aria-label={`${project.name} options`}
                                />
                              }
                            >
                              <MoreHorizontalIcon className="size-3.5" />
                            </MenuTrigger>
                            <MenuContent align="end" className="w-44">
                              <MenuGroup>
                                <MenuLabel>{project.name}</MenuLabel>
                                <MenuItem onClick={() => onNewChat(project.id)}>New chat</MenuItem>
                                <MenuItem onClick={() => onOpenProjectFiles(project.id)}>Open in Files</MenuItem>
                                <MenuItem onClick={() => onToggleProject(project.id)}>
                                  {expanded ? "Collapse folder" : "Expand folder"}
                                </MenuItem>
                              </MenuGroup>
                            </MenuContent>
                          </Menu>

                          <HeaderHoverAction
                            hoverGroup="proj"
                            aria-label={`New chat in ${project.name}`}
                            onClick={() => onNewChat(project.id)}
                          >
                            <EditIcon className="size-3.5" />
                          </HeaderHoverAction>
                        </>
                      }
                    >
                      {projectParents.map((parent, idx) =>
                        renderProjectThreadTree(parent, idx === projectParents.length - 1),
                      )}
                    </ProjectSidebarGroup>
                  )
                })}
              </ProjectSidebar>
            )}
          </AppShellSidebarGroup>

          {/* Standalone Chats outside any project */}
          <AppShellSidebarGroup aria-label="Chats">
            <div
              data-slot="chats-header"
              className="group/chats flex h-7 items-center justify-between gap-1 rounded-lg px-2"
            >
              <button
                type="button"
                aria-expanded={chatsOpen}
                onClick={() => setChatsOpen((v) => !v)}
                className="flex min-w-0 cursor-pointer items-center gap-1 rounded-md py-0.5 text-ui-xs font-medium text-muted-foreground transition-colors duration-150 outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span>Chats</span>
                <ChevronDownIcon
                  data-slot="chats-collapse-icon"
                  className={cn(
                    "size-3.5 shrink-0 text-muted-foreground opacity-0 transition-[opacity,transform] duration-150 group-hover/chats:opacity-100 group-focus-within/chats:opacity-100",
                    !chatsOpen && "-rotate-90 rtl:rotate-90",
                  )}
                />
              </button>

              <Tooltip>
                <TooltipTrigger
                  render={
                    <HeaderHoverAction
                      hoverGroup="chats"
                      aria-label="New standalone chat"
                      data-slot="standalone-new-chat-btn"
                      onClick={() => onNewChat(null)}
                    />
                  }
                >
                  <EditIcon className="size-3.5" />
                </TooltipTrigger>
                <TooltipContent side="bottom">New standalone chat</TooltipContent>
              </Tooltip>
            </div>

            {chatsOpen && (
              <div className="flex flex-col gap-0.5">
                {standaloneParents.length === 0 ? (
                  <p className="px-2 py-1.5 text-ui-xs text-pretty text-muted-foreground">No standalone chats yet.</p>
                ) : (
                  standaloneParents.map(renderThreadTree)
                )}
              </div>
            )}
          </AppShellSidebarGroup>
          </div>
        </AppShellSidebarContent>
      </ScrollArea>

      {/* Pinned bottom-left settings button */}
      <AppShellSidebarFooter>
        <div className="flex h-9 items-center px-3">
        <Tooltip>
          <TooltipTrigger
            render={
              <Button
                variant="ghost"
                size="sm"
                data-slot="sidebar-settings-btn"
                aria-label="Open settings"
                onClick={onOpenSettings}
                className="-ms-1.5 self-start text-muted-foreground"
              />
            }
          >
            <SettingsIcon data-icon="inline-start" />
            <span className="leading-none">Settings</span>
          </TooltipTrigger>
          <TooltipContent side="top" align="start">
            Settings
            <TooltipKbd>⌘,</TooltipKbd>
          </TooltipContent>
        </Tooltip>
        </div>
      </AppShellSidebarFooter>
    </div>
  )
}
