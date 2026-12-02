"use client"

import * as React from "react"

import {
  CheckIcon,
  ChevronDownIcon,
  EditIcon,
  MoonIcon,
  MoreHorizontalIcon,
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
import { Button } from "@paneui/ui/components/button"
import { GeneratedAvatar } from "@paneui/ui/components/generated-avatar"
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

import type { CustomBot, HostProfile, WorkspaceProject, WorkspaceThread } from "./workspace-store"

/** Raised icon tile inside the pinned custom bots grid. */
function PinnedBotButton({
  active,
  botId,
  className,
  ...props
}: React.ComponentProps<"button"> & { active: boolean; botId: string }) {
  return (
    <button
      type="button"
      data-slot="pinned-bot"
      data-bot-id={botId}
      className={cn(
        "flex h-11 cursor-pointer items-center justify-center rounded-xl transition-[background-color,box-shadow] duration-150 outline-none focus-visible:ring-2 focus-visible:ring-ring",
        active
          ? "bg-card shadow-raised ring-2 ring-primary/35"
          : "bg-card/85 shadow-raised hover:bg-card hover:shadow-raised-hover active:bg-fill-active",
        className,
      )}
      {...props}
    />
  )
}

const HOVER_GROUPS = {
  projects: "opacity-0 group-hover/projects:opacity-100 group-focus-within/projects:opacity-100",
  proj: "opacity-0 group-hover/proj:opacity-100 group-focus-within/proj:opacity-100",
  chats: "opacity-0 group-hover/chats:opacity-100 group-focus-within/chats:opacity-100",
  bot: "opacity-0 group-hover/bot:opacity-100 group-focus-within/bot:opacity-100",
} as const

/** Hover-revealed 24px icon action inside section or row headers. */
function HeaderHoverAction({
  hoverGroup,
  className,
  ...props
}: React.ComponentProps<"button"> & { hoverGroup?: keyof typeof HOVER_GROUPS }) {
  return (
    <button
      type="button"
      className={cn(
        "inline-flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-[opacity,background-color,color] duration-150 outline-none hover:bg-fill-hover hover:text-foreground focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-ring data-[popup-open]:opacity-100",
        hoverGroup && HOVER_GROUPS[hoverGroup],
        className,
      )}
      {...props}
    />
  )
}

function ThreadRow({
  thread,
  active,
  isSubChat,
  isLastSubChat,
  onSelect,
}: {
  thread: WorkspaceThread
  active: boolean
  isSubChat?: boolean
  isLastSubChat?: boolean
  onSelect: () => void
}) {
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
        data-slot={isSubChat ? "sidebar-subchat" : "sidebar-chat"}
        data-thread-id={thread.id}
        data-active={active || undefined}
        className={cn(
          "group/thread flex min-h-7.5 w-full items-center gap-1.5 rounded-lg transition-[background-color,box-shadow,color] duration-150",
          active ? "bg-card shadow-raised" : "hover:bg-fill-hover",
        )}
      >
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
          {thread.unread && !thread.running && (
            <span aria-label="Unread" className="size-2 shrink-0 rounded-full bg-info" />
          )}
          {thread.updatedLabel && (
            <span className="shrink-0 font-mono text-ui-2xs text-muted-foreground tabular-nums">
              {thread.updatedLabel}
            </span>
          )}
        </button>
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
  onSelectBot,
  onTogglePinBot,
  projects,
  expandedProjects,
  activeProjectId,
  onToggleProject,
  onSetAllProjectsExpanded,
  onAddProject,
  onOpenProjectFiles,
  threads,
  activeThreadId,
  onSelectThread,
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
  onSelectBot: (botId: string) => void
  onTogglePinBot: (botId: string) => void
  projects: WorkspaceProject[]
  expandedProjects: Record<string, boolean>
  activeProjectId: string | null
  onToggleProject: (projectId: string) => void
  onSetAllProjectsExpanded: (expanded: boolean) => void
  onAddProject: () => void
  onOpenProjectFiles: (projectId: string) => void
  threads: WorkspaceThread[]
  activeThreadId: string | null
  onSelectThread: (threadId: string) => void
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
  const listedBots = React.useMemo(() => {
    if (showAllBots) return bots
    const unpinned = bots.filter((b) => !b.pinned)
    return unpinned.length > 0 ? unpinned : bots.slice(0, 3)
  }, [bots, showAllBots])

  const childrenByParent = React.useMemo(() => {
    const map = new Map<string, WorkspaceThread[]>()
    for (const thread of threads) {
      if (!thread.parentId) continue
      const list = map.get(thread.parentId) ?? []
      list.push(thread)
      map.set(thread.parentId, list)
    }
    return map
  }, [threads])

  const standaloneParents = React.useMemo(
    () => threads.filter((t) => t.projectId === null && !t.parentId),
    [threads],
  )

  const renderProjectThreadTree = (parent: WorkspaceThread, isLast: boolean) => {
    const children = showSubChats ? (childrenByParent.get(parent.id) ?? []) : []
    const subExpanded = !collapsedParents[parent.id]
    return (
      <ProjectSidebarItem
        key={parent.id}
        itemId={parent.id}
        title={parent.title}
        timestamp={parent.updatedLabel}
        active={parent.id === activeThreadId}
        running={parent.running}
        unread={parent.unread}
        isLast={isLast}
        subCount={children.length}
        subOpen={subExpanded}
        onToggleSub={() =>
          setCollapsedParents((prev) => ({ ...prev, [parent.id]: !prev[parent.id] }))
        }
        onSelect={() => onSelectThread(parent.id)}
      >
        {children.map((child, childIdx) => (
          <ProjectSidebarItem
            key={child.id}
            itemId={child.id}
            title={child.title}
            timestamp={child.updatedLabel}
            active={child.id === activeThreadId}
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
          />
        ))}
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
          active={parent.id === activeThreadId}
          onSelect={() => onSelectThread(parent.id)}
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
                    active={child.id === activeThreadId}
                    isSubChat
                    isLastSubChat={idx === children.length - 1}
                    onSelect={() => onSelectThread(child.id)}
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
      <div
        data-slot="sidebar-top-bar"
        className="flex h-11 shrink-0 items-center justify-between gap-2 border-b border-transparent px-3"
      >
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
              <span className="truncate font-heading text-ui-lg leading-none font-semibold text-foreground">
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

      {/* Pinned custom bots 3x2 grid */}
      <div className="grid grid-cols-3 gap-2 px-3 pt-1 pb-3" aria-label="Pinned bots" role="group">
        {pinnedBots.map((bot) => {
          const active = bot.id === activeBotId
          return (
            <Tooltip key={bot.id}>
              <TooltipTrigger
                render={
                  <PinnedBotButton
                    active={active}
                    botId={bot.id}
                    aria-label={`${bot.name} — ${bot.role}`}
                    aria-pressed={active}
                    onClick={() => onSelectBot(bot.id)}
                  />
                }
              >
                <GeneratedAvatar seed={bot.avatarSeed} size="sm" />
              </TooltipTrigger>
              <TooltipContent side="bottom">
                <span className="font-medium">{bot.name}</span>
                <span className="text-muted-foreground"> · {bot.role}</span>
              </TooltipContent>
            </Tooltip>
          )
        })}
      </div>

      {/* Scrollable nav sections: Bots, Projects, Chats */}
      <ScrollArea className="min-h-0 flex-1" viewportClassName="px-3 pb-4">
        <div className="flex flex-col gap-4">
          {/* Bots list */}
          <section aria-label="Bots" className="flex flex-col gap-0.5">
            <div className="flex h-7 items-center justify-between px-2">
              <span className="text-ui-xs font-medium text-muted-foreground">Bots</span>
              <button
                type="button"
                onClick={() => setShowAllBots((v) => !v)}
                className="cursor-pointer rounded-md px-1 py-0.5 text-ui-xs text-muted-foreground transition-colors duration-150 outline-none hover:bg-fill-hover hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
              >
                {showAllBots ? "Less" : "All"}
              </button>
            </div>
            {listedBots.map((bot) => {
              const active = bot.id === activeBotId
              return (
                <div
                  key={bot.id}
                  data-slot="sidebar-bot"
                  className={cn(
                    "group/bot flex h-8 items-center gap-1 rounded-lg ps-2 pe-1 transition-colors duration-150",
                    active ? "bg-fill-active text-foreground" : "text-foreground/85 hover:bg-fill-hover hover:text-foreground",
                  )}
                >
                  <button
                    type="button"
                    onClick={() => onSelectBot(bot.id)}
                    className="flex min-w-0 flex-1 cursor-pointer items-center gap-2.5 text-start text-ui font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <GeneratedAvatar seed={bot.avatarSeed} size="xs" />
                    <span className="min-w-0 flex-1 truncate">{bot.name}</span>
                  </button>
                  <HeaderHoverAction
                    aria-label={bot.pinned ? `Unpin ${bot.name}` : `Pin ${bot.name}`}
                    aria-pressed={bot.pinned}
                    onClick={() => onTogglePinBot(bot.id)}
                    className={cn(
                      bot.pinned
                        ? "text-primary-text opacity-100"
                        : "opacity-0 group-hover/bot:opacity-100 group-focus-within/bot:opacity-100",
                    )}
                  >
                    {bot.pinned ? <PinFilledIcon className="size-3" /> : <PinIcon className="size-3" />}
                  </HeaderHoverAction>
                </div>
              )
            })}
          </section>

          {/* Projects with folder states + hover-only header actions */}
          <section aria-label="Projects" className="flex flex-col gap-0.5">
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
                  const projectParents = threads.filter((t) => t.projectId === project.id && !t.parentId)
                  const hasActiveSession = threads.some(
                    (t) => t.projectId === project.id && t.id === activeThreadId,
                  )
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
          </section>

          {/* Standalone Chats outside any project */}
          <section aria-label="Chats" className="flex flex-col gap-0.5">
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
          </section>
        </div>
      </ScrollArea>

      {/* Pinned bottom-left settings button */}
      <div className="flex h-11 shrink-0 items-center justify-start border-t border-border/60 px-3">
        <Tooltip>
          <TooltipTrigger
            render={
              <Button
                variant="ghost"
                size="sm"
                data-slot="sidebar-settings-btn"
                aria-label="Open settings"
                onClick={onOpenSettings}
                className="-ms-1.5 text-muted-foreground"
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
    </div>
  )
}
