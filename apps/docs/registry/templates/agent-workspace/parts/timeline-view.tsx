"use client"

import * as React from "react"

import {
  BotIcon,
  CheckIcon,
  ChevronDownIcon,
  CopyIcon,
  EditIcon,
  FlagIcon,
  GitBranchIcon,
  KeyIcon,
  MoreHorizontalIcon,
  PanelRightIcon,
  TerminalSquareIcon,
} from "@paneui/ui/icons"
import { cn } from "@paneui/ui/lib/utils"
import { ActionSwapBlurIcon } from "@paneui/ui/components/action-swap-blur"
import { Badge } from "@paneui/ui/components/badge"
import { Button } from "@paneui/ui/components/button"
import { EditedFilesCard } from "@paneui/ui/components/edited-files-card"
import { Loader } from "@paneui/ui/components/loader"
import { Menu, MenuContent, MenuGroup, MenuItem, MenuLabel, MenuTrigger } from "@paneui/ui/components/menu"
import { MessageAction, MessageActions } from "@paneui/ui/components/message"
import { ResponseMarkdown } from "@paneui/ui/components/streaming-response"

import { TimelineSnapshotCard } from "./floating-previews"
import { ProviderIcon } from "./provider-icon"
import type { EditedFile, PreviewKind, TimelineEntry, WorkspaceThread } from "./workspace-store"

const clockFormatter = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
  timeZone: "UTC",
})

const formatClock = (ms: number) => clockFormatter.format(ms)

function StepIcon({ kind }: { kind: "key" | "flag" | "panel" | "terminal" }) {
  if (kind === "key") return <KeyIcon className="size-3.5 shrink-0 text-muted-foreground" />
  if (kind === "flag") return <FlagIcon className="size-3.5 shrink-0 text-muted-foreground" />
  if (kind === "panel") return <PanelRightIcon className="size-3.5 shrink-0 text-muted-foreground" />
  return <TerminalSquareIcon className="size-3.5 shrink-0 text-muted-foreground" />
}

function SubagentGroup({
  entry,
  focusedTabId,
  onSelectSubagentTab,
}: {
  entry: Extract<TimelineEntry, { kind: "subagents" }>
  focusedTabId: string | null
  onSelectSubagentTab: (tabId: string) => void
}) {
  const [expanded, setExpanded] = React.useState(true)
  return (
    <div data-slot="subagent-tree" className="flex flex-col gap-1.5">
      <button
        type="button"
        aria-expanded={expanded}
        onClick={() => setExpanded((v) => !v)}
        className="inline-flex w-fit cursor-pointer items-center gap-1.5 rounded-md py-0.5 text-ui text-muted-foreground transition-colors duration-150 outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
      >
        <GitBranchIcon className="size-3.5 shrink-0" />
        <span>{entry.heading}</span>
        <ChevronDownIcon
          className={cn("size-3.5 transition-transform duration-150", !expanded && "-rotate-90 rtl:rotate-90")}
        />
      </button>

      {expanded && (
        <div className="relative ms-1.5 flex flex-col gap-1 border-s border-border ps-4">
          {entry.tasks.map((task) => {
            const focused = !!task.previewTabId && task.previewTabId === focusedTabId
            return (
              <div key={task.id} className="relative flex items-center gap-2">
                <span aria-hidden className="absolute -start-4 top-1/2 h-px w-3 bg-border" />
                <button
                  type="button"
                  onClick={() => task.previewTabId && onSelectSubagentTab(task.previewTabId)}
                  className={cn(
                    "flex min-w-0 flex-1 cursor-pointer items-center justify-between gap-3 rounded-lg px-2 py-1 text-start text-ui transition-colors duration-150 outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    focused ? "bg-fill-active text-foreground" : "hover:bg-fill-hover",
                  )}
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <BotIcon className="size-3.5 shrink-0 text-muted-foreground" />
                    <span className="shrink-0 text-muted-foreground">Spawned</span>
                    <ProviderIcon provider={task.provider} className="size-3.5 shrink-0" />
                    <span className="truncate font-medium text-foreground">{task.title}</span>
                  </span>

                  <Badge variant="chip" size="sm" className="shrink-0">
                    <span className="inline-flex items-center gap-1.5">
                      <ProviderIcon provider={task.provider} className="size-3" />
                      <span>{task.model}</span>
                      {task.status === "running" && (
                        <Loader variant="ring" size="sm" label="Running" className="size-2.5 text-muted-foreground" />
                      )}
                    </span>
                  </Badge>
                </button>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

function AssistantBlock({ entry, onFork }: { entry: Extract<TimelineEntry, { kind: "assistant" }>; onFork: () => void }) {
  const [copied, setCopied] = React.useState(false)
  return (
    <div className="group/msg flex flex-col gap-1.5">
      <div className="text-ui-lg leading-relaxed text-pretty text-foreground">
        <ResponseMarkdown text={entry.text} />
      </div>
      <MessageActions visible className="-ms-1.5 mt-0">
        <MessageAction
          label={copied ? "Copied" : "Copy"}
          onClick={() => {
            void navigator.clipboard?.writeText(entry.text)
            setCopied(true)
            window.setTimeout(() => setCopied(false), 1400)
          }}
        >
          <ActionSwapBlurIcon value={copied ? "copied" : "copy"} className="size-3.5">
            {copied ? <CheckIcon /> : <CopyIcon />}
          </ActionSwapBlurIcon>
        </MessageAction>
        <MessageAction label="Duplicate thread" onClick={onFork}>
          <GitBranchIcon />
        </MessageAction>
        <time className="ms-1.5 text-ui-xs text-muted-foreground tabular-nums">{formatClock(entry.at)}</time>
      </MessageActions>
    </div>
  )
}

export function TimelineView({
  thread,
  focusedTabId,
  onSelectSubagentTab,
  onExpandSnapshot,
  onUndoEdits,
  onReviewEdits,
  onRevealFile,
  onForkThread,
  onTogglePreviews,
  onOpenTerminal,
}: {
  thread: WorkspaceThread
  focusedTabId: string | null
  onSelectSubagentTab: (tabId: string) => void
  onExpandSnapshot: (snap: { id: string; title: string; url: string; kind: PreviewKind }) => void
  onUndoEdits: (entryId: string) => void
  onReviewEdits: (files: EditedFile[]) => void
  onRevealFile: (path: string) => void
  onForkThread: (summaryText: string) => void
  onTogglePreviews: () => void
  onOpenTerminal: () => void
}) {
  return (
    <div className="flex flex-col gap-3.5">
      {/* Thread title row */}
      <div className="flex items-center gap-2 pb-1">
        <EditIcon className="size-4 shrink-0 text-muted-foreground" />
        <h2 className="min-w-0 truncate font-heading text-ui-lg font-semibold icon-bold text-foreground">{thread.title}</h2>
        <Menu>
          <MenuTrigger
            render={
              <Button variant="ghost" size="icon-xs" aria-label="Thread options" className="text-muted-foreground" />
            }
          >
            <MoreHorizontalIcon />
          </MenuTrigger>
          <MenuContent align="start" className="w-48">
            <MenuGroup>
              <MenuLabel>Thread</MenuLabel>
              <MenuItem onClick={onTogglePreviews}>
                <PanelRightIcon />
                Toggle summary & previews
              </MenuItem>
              <MenuItem onClick={onOpenTerminal}>
                <TerminalSquareIcon />
                Open Terminal
              </MenuItem>
              <MenuItem onClick={() => onForkThread(thread.title)}>
                <GitBranchIcon />
                Duplicate thread
              </MenuItem>
            </MenuGroup>
          </MenuContent>
        </Menu>
      </div>

      {/* Entries */}
      <div className="flex flex-col gap-3">
        {thread.entries.map((entry) => {
          switch (entry.kind) {
            case "user":
              return (
                <div key={entry.id} className="flex justify-end">
                  <div className="max-w-4/5 rounded-2xl bg-secondary px-3.5 py-2 text-ui-lg leading-relaxed text-pretty whitespace-pre-wrap text-foreground">
                    {entry.text}
                  </div>
                </div>
              )
            case "snapshot":
              return (
                <TimelineSnapshotCard
                  key={entry.id}
                  title={entry.title}
                  url={entry.url}
                  kind={entry.previewKind}
                  onExpand={() =>
                    onExpandSnapshot({ id: entry.tabId, title: entry.title, url: entry.url, kind: entry.previewKind })
                  }
                />
              )
            case "step":
              return (
                <div key={entry.id} className="flex items-center gap-2 text-ui text-muted-foreground">
                  <StepIcon kind={entry.icon} />
                  <span>
                    {entry.text}
                    {entry.accentText && <span className="font-medium text-primary-text">{entry.accentText}</span>}
                  </span>
                </div>
              )
            case "assistant":
              return (
                <AssistantBlock key={entry.id} entry={entry} onFork={() => onForkThread(entry.text)} />
              )
            case "subagents":
              return (
                <SubagentGroup
                  key={entry.id}
                  entry={entry}
                  focusedTabId={focusedTabId}
                  onSelectSubagentTab={onSelectSubagentTab}
                />
              )
            case "edits":
              return (
                <EditedFilesCard
                  key={entry.id}
                  defaultOpen={false}
                  files={entry.files}
                  title={entry.undone ? `Reverted ${entry.files.length} files` : undefined}
                  onUndo={entry.undone ? undefined : () => onUndoEdits(entry.id)}
                  onReview={() => onReviewEdits(entry.files)}
                  onRevealFile={onRevealFile}
                />
              )
            default:
              return null
          }
        })}
      </div>
    </div>
  )
}
